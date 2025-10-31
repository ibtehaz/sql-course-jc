import { UI } from './ui.js';
import { SecurityManager, ProtectedReference } from './security.js';
import { HybridStorageManager } from './hybridStorage.js';

export class LessonEngine {
    #security;
    #completed;
    #storage;

    constructor(lessons, dbService) {
        this.lessons = lessons;
        this.db = dbService;
        this.current = 1;
        this.total = lessons.length;
        this.editor = null;
        
        // Initialize security manager
        this.#security = new SecurityManager('sql');
        
        // Initialize hybrid storage (localStorage + SCORM)
        this.#storage = new HybridStorageManager(this.#security, 'sql', this.total);
        
        // Load completed lessons from both localStorage and SCORM
        const loadedCompleted = this.#storage.loadCompleted();
        this.#completed = new ProtectedReference(new Set(loadedCompleted));
        
        // Validate integrity
        if (!this.#security.validateProgressIntegrity(loadedCompleted, this.current, this.total)) {
            console.warn('Progress integrity check failed - resetting to safe state');
            this.#completed.clear();
        }
        
        console.log('Loaded completed lessons:', this.#completed.toArray());
    }

    attachEditor(textareaId) {
        this.editor = CodeMirror.fromTextArea(document.getElementById(textareaId), {
            mode: 'sql', theme: 'monokai', lineNumbers: true, lineWrapping: true,
            indentUnit: 2, tabSize: 2, autoCloseBrackets: true, matchBrackets: true,
            extraKeys: { 
                'Ctrl-Enter': () => this.run(), 
                'F5': () => this.run(),
                'Ctrl-V': () => {
                    UI.showToast('Copy/paste is disabled. Please type the code yourself!', 'error');
                    return false;
                },
                'Cmd-V': () => {
                    UI.showToast('Copy/paste is disabled. Please type the code yourself!', 'error');
                    return false;
                }
            }
        });
        
        // Prevent paste via right-click context menu and ALL paste methods
        this.editor.on('paste', (cm, e) => {
            e.preventDefault();
            UI.showToast('Copy/paste is disabled. Please type the code yourself!', 'error');
        });
        
        // Additional paste blocking at DOM level
        const editorWrapper = this.editor.getWrapperElement();
        editorWrapper.addEventListener('paste', (e) => {
            e.preventDefault();
            e.stopPropagation();
            UI.showToast('Copy/paste is disabled. Please type the code yourself!', 'error');
        }, true);
        
        // Prevent drag and drop into editor
        const editorElement = this.editor.getWrapperElement();
        ['drop', 'dragover', 'dragenter'].forEach(eventType => {
            editorElement.addEventListener(eventType, (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (eventType === 'drop') {
                    UI.showToast('Drag and drop is disabled. Please type the code yourself!', 'error');
                }
                return false;
            }, true);
        });
        
        // Track previous content to detect paste-like behavior
        let previousContent = '';
        let lastChangeTime = Date.now();
        
        // Persist drafts per-lesson (save on every change)
        this.editor.on('change', (cm, changeObj) => {
            const currentContent = cm.getValue();
            const currentTime = Date.now();
            const timeDiff = currentTime - lastChangeTime;
            const contentDiff = Math.abs(currentContent.length - previousContent.length);
            
            // Detect suspicious large content additions (likely paste)
            // If more than 50 characters added in less than 100ms, it's likely a paste
            if (contentDiff > 50 && timeDiff < 100 && changeObj.origin !== 'setValue') {
                cm.setValue(previousContent);
                UI.showToast('Paste detected and blocked! Please type the code yourself.', 'error');
                return;
            }
            
            previousContent = currentContent;
            lastChangeTime = currentTime;
            this.#saveDraft();
        });
        
        // Protect navigation buttons from tampering
        this.#protectButtons();
    }

    #saveCompleted() {
        try { 
            // Save to both localStorage and SCORM via hybrid storage
            this.#storage.saveCompleted(this.#completed.toArray());
        } catch (e) {
            console.error('Failed to save progress:', e);
        }
    }
    
    #loadCompleted() {
        try { 
            // Load from hybrid storage (merges localStorage + SCORM)
            return this.#storage.loadCompleted();
        } catch { 
            return []; 
        }
    }

    #draftKey(id = this.current) { return `draft_${id}`; }
    
    #saveDraft() { 
        try { 
            if (this.editor) {
                this.#security.saveSecure(this.#draftKey(), this.editor.getValue());
            }
        } catch (e) {
            console.error('Failed to save draft:', e);
        }
    }
    
    #loadDraft(id) { 
        try { 
            return this.#security.loadSecure(this.#draftKey(id)) || ''; 
        } catch { 
            return ''; 
        } 
    }

    #protectButtons() {
        // Create a mutation observer to prevent button manipulation via DevTools
        const nextBtn = document.getElementById('next-btn');
        if (!nextBtn) return;
        
        // Function to enforce correct button state
        const enforceButtonState = () => {
            const isCompleted = this.#completed.has(this.current);
            if (!isCompleted) {
                // Revert unauthorized changes immediately
                if (!nextBtn.disabled) {
                    nextBtn.disabled = true;
                }
                if (nextBtn.classList.contains('next-ready')) {
                    nextBtn.classList.remove('next-ready');
                }
            }
        };
        
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                // Only allow changes when lesson is actually completed
                if (mutation.type === 'attributes') {
                    enforceButtonState();
                }
            });
        });
        
        observer.observe(nextBtn, {
            attributes: true,
            attributeFilter: ['disabled', 'class']
        });
        
        // Also check periodically (every 100ms) to catch any bypass attempts
        this.buttonProtectionInterval = setInterval(() => {
            enforceButtonState();
        }, 100);
        
        // Store observer reference for cleanup if needed
        this.buttonObserver = observer;
    }

    load(lessonId, options = {}) {
        const lesson = this.lessons.find(l => l.id === lessonId);
        if (!lesson) return;
        // Save current draft before switching (but do NOT clobber on initial load of same lesson)
        if (!options.skipSave && this.editor && this.current !== lessonId) {
            this.#saveDraft();
        }
        this.current = lessonId;
        const container = document.querySelector('.lesson-content');
        UI.renderLesson(container, lesson, lesson.expectedQuery);
        UI.renderLessonNav(this.lessons, this.#completed.get(), this.current);
        UI.setProgress(`${this.current}/${this.total}`);
        
        // Update dropdown if available
        if (window.dropdownManager) {
            window.dropdownManager.update();
        }
        document.getElementById('results-content').innerHTML = '<p class="placeholder-text">Run a query to see results.</p>';
        const nextBtn = document.getElementById('next-btn');
        nextBtn.disabled = true;
        nextBtn.classList.remove('next-ready');
        // Restore draft if available, otherwise start empty
        const draft = this.#loadDraft(this.current);
        if (draft) {
            this.editor.setValue(draft);
        } else {
            // Start with empty editor - students should type the SQL themselves
            this.editor.setValue('');
        }

        // If this lesson was previously completed, unlock Next immediately
        if (this.#completed.has(this.current)) {
            nextBtn.disabled = false;
            nextBtn.classList.add('next-ready');
        }

        // Attach click handlers for nav (only once)
        if (!this.navHandlerAttached) {
            const list = document.querySelector('.lesson-nav-list');
            if (list) {
                list.onclick = (e) => {
                    const item = e.target.closest('.lesson-nav-item');
                    if (!item) return;
                    const id = parseInt(item.dataset.id, 10);
                    const isCompleted = this.#completed.has(id);
                    const completedArray = this.#completed.toArray();
                    const isUnlocked = isCompleted || id <= Math.max(...completedArray, this.current);
                    if (isUnlocked) {
                        this.load(id);
                    }
                };
                this.navHandlerAttached = true;
            }
        }
    }

    run() {
        const query = this.editor.getValue().trim();
        if (!query) {
            UI.showError('Please enter a SQL query.');
            return;
        }

        // Save draft on run as well
        this.#saveDraft();

        UI.showLoading();
        setTimeout(() => {
            try {
                const results = this.db.exec(query);
                UI.renderSqlJsResults(results);
                this.#checkCompletion(query, results);
            } catch (e) {
                UI.showError(`SQL Error: ${e.message}`);
                console.error('SQL error', e);
            }
        }, 10);
    }

    #normalize(s) { return s.replace(/\s+/g, ' ').trim().toLowerCase(); }

    #checkCompletion(query, results) {
        const lesson = this.lessons[this.current - 1];
        const got = this.#normalize(query);
        const want = this.#normalize(lesson.expectedQuery);
        
        let isComplete = false;
        let feedback = "";
        
        // Check if query structure is correct
        const keyWords = want.split(' ').filter(w => w.length > 2);
        const matches = keyWords.filter(word => got.includes(word));
        const hasStructure = matches.length >= Math.ceil(keyWords.length * 0.7);
        
        // Check if results are correct
        const hasCorrectResults = this.#checkResultsCorrectness(results, lesson);
        
        isComplete = hasStructure && hasCorrectResults;
        
        if (!hasStructure) {
            feedback = "Your query structure doesn't match the requirements. Check the instructions.";
        } else if (!hasCorrectResults) {
            feedback = "Your query runs but doesn't return the expected results. Check your logic.";
        }
        
        if (isComplete) {
            UI.appendSuccess("Perfect! You've solved this problem correctly.");
            const nextBtn = document.getElementById('next-btn');
            nextBtn.disabled = false;
            nextBtn.classList.add('next-ready');
            this.#completed.add(this.current);
            this.#saveCompleted();
            UI.renderLessonNav(this.lessons, this.#completed.get(), this.current);
        } else {
            UI.appendError(`❌ Not quite right. ${feedback}`);
        }
    }

    #checkResultsCorrectness(results, lesson) {
        // Normalize results into a simple text form and structured helpers
        const first = Array.isArray(results) && results.length > 0 ? results[0] : null;
        const columns = first && Array.isArray(first.columns) ? first.columns.map(c => String(c).toLowerCase()) : [];
        const rows = first && Array.isArray(first.values) ? first.values : [];
        const resultsText = JSON.stringify(results || '').toLowerCase();

        // Helper: check rows are sorted by a numeric column descending
        const isSortedDesc = (colName) => {
            const idx = columns.indexOf(colName.toLowerCase());
            if (idx === -1) return false;
            for (let i = 1; i < rows.length; i++) {
                if (Number(rows[i - 1][idx]) < Number(rows[i][idx])) return false;
            }
            return rows.length > 0;
        };

        switch (lesson.id) {
            case 1: // Explore browse with LIMIT 10
                return rows.length === 10;
            case 2: // SELECT name, email FROM users
                return columns.includes('name') && columns.includes('email') && columns.length === 2 && rows.length >= 1;
            case 3: // WHERE price > 100 on products
                {
                    const priceIdx = columns.indexOf('price');
                    return priceIdx !== -1 && rows.every(r => Number(r[priceIdx]) > 100) && rows.length > 0;
                }
            case 4: // Logical operators (AND, OR, BETWEEN)
                return columns.includes('name') && rows.length >= 1;
            case 5: // IN operator - SELECT name, email WHERE department IN ('Engineering', 'Marketing', 'Sales')
                {
                    // Expected: SELECT name, email with IN filter
                    const hasCorrectColumns = columns.includes('name') && columns.includes('email') && columns.length === 2;
                    if (!hasCorrectColumns || rows.length === 0) return false;
                    
                    // Should have filtered results - at least some users returned
                    return rows.length >= 1;
                }
            case 6: // NULL handling - WHERE email IS NULL
                {
                    const emailIdx = columns.indexOf('email');
                    return emailIdx !== -1 && rows.some(r => r[emailIdx] === null) && rows.length >= 1;
                }
            case 7: // ORDER BY salary DESC
                return isSortedDesc('salary') && rows.length >= 1;
            case 8: // LIMIT 5 top orders by total DESC
                return isSortedDesc('total') && rows.length === 5;
            case 9: // Aggregate functions - COUNT, SUM, AVG
                return rows.length >= 1 && columns.length >= 1;
            case 10: // Data Types
                return rows.length >= 1;
            case 11: // GROUP BY basics
                return columns.length >= 2 && rows.length >= 1;
            case 12: // HAVING clause
                return columns.length >= 2 && rows.length >= 1;
            case 13: // Aliases (AS)
                return columns.length >= 1 && rows.length >= 1;
            case 14: // INNER JOIN
                return columns.length >= 2 && rows.length >= 1;
            case 15: // LEFT JOIN
                return columns.length >= 2 && rows.length >= 1;
            case 16: // Multi-table JOINs (users + orders + page_visits)
                return columns.includes('total') && rows.length >= 1;
            default:
                // Fallback: make sure there is at least a result set with data
                return rows.length > 0 && columns.length > 0;
        }
    }

        // Cleanup method for button protection
    cleanup() {
        if (this.buttonProtectionInterval) {
            clearInterval(this.buttonProtectionInterval);
            this.buttonProtectionInterval = null;
        }
        if (this.buttonObserver) {
            this.buttonObserver.disconnect();
            this.buttonObserver = null;
        }
    }

    // Public API for accessing completed status (returns copy, not original)
    isLessonCompleted(lessonId) {
        return this.#completed.has(lessonId);
    }
    
    getCompletedCount() {
        return this.#completed.size();
    }
    
    prev() { if (this.current > 1) this.load(this.current - 1); }
    next() {
        if (this.current < this.total) {
            this.load(this.current + 1);
        } else {
            this.showCompletionModal();
        }
    }

    showCompletionModal() {
        const overlay = document.createElement('div');
        overlay.className = 'completion-modal-overlay';
        overlay.innerHTML = `
            <div class="completion-modal">
                <div class="completion-modal-content">
                    <div class="completion-icon">🎉</div>
                    <h2>Course Completed!</h2>
                    <p><strong>Congratulations!</strong> You've successfully completed the SQL course.</p>
                    
                    <div class="completion-stats">
                        <div class="completion-stat">
                            <span class="completion-stat-number">${this.total}</span>
                            <span class="completion-stat-label">Lessons Mastered</span>
                        </div>
                        <div class="completion-stat">
                            <span class="completion-stat-number">100%</span>
                            <span class="completion-stat-label">Complete</span>
                        </div>
                    </div>
                    
                    <p style="font-size: 16px; margin-top: 20px;">Your progress is saved in your browser. Please share a screenshot of this completion message with your instructor on Blackboard to receive credit.</p>
                    
                    <button class="completion-modal-btn" onclick="this.closest('.completion-modal-overlay').remove()">
                        Close
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    }
}


