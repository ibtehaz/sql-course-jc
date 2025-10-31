// UI helpers for rendering lessons and results
import { CheckpointManager } from './checkpoint.js';

export class UI {
    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    static renderLesson(container, lesson, expectedQuery) {
        container.innerHTML = lesson.contentHtml;
        
        // Create instructions section (initially hidden if checkpoints exist)
        const instructions = document.createElement('div');
        instructions.className = 'instructions';
        instructions.id = 'lesson-instructions';
        instructions.innerHTML = `
            <h3>Instructions</h3>
            <p><strong>Checkpoint ${lesson.id} Enabled</strong></p>
            <p>${lesson.instructions}</p>
            <div class="code-example"><pre><code>${this.escapeHtml(expectedQuery)}</code></pre></div>
        `;
        
        // If lesson has checkpoints, hide instructions initially
        if (lesson.checkpoints && lesson.checkpoints.length > 0) {
            instructions.style.display = 'none';
            
            // Render checkpoints first
            const checkpoint = new CheckpointManager(lesson, () => {
                // Show instructions after checkpoints complete
                instructions.style.display = 'block';
                instructions.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
            checkpoint.render(container);
        }
        
        container.appendChild(instructions);

        const nav = document.createElement('div');
        nav.className = 'lesson-navigator';
        nav.innerHTML = '<h3>Lessons</h3><ul class="lesson-nav-list"></ul>';
        container.appendChild(nav);
    }

    static renderLessonNav(lessons, completedSet, currentId) {
        const list = document.querySelector('.lesson-nav-list');
        if (!list) return;
        list.innerHTML = '';
        lessons.forEach(l => {
            const li = document.createElement('li');
            li.className = 'lesson-nav-item';
            li.dataset.id = String(l.id);
            const isCurrent = l.id === currentId;
            const isCompleted = completedSet.has(l.id);
            const isUnlocked = isCompleted || l.id <= currentId;
            li.classList.toggle('active', isCurrent);
            li.classList.toggle('completed', isCompleted);
            li.classList.toggle('locked', !isUnlocked);
            li.innerHTML = `${isCompleted ? '✅' : isCurrent ? '➡️' : '•'} <span>${l.id}. ${l.title}</span>`;
            list.appendChild(li);
        });
    }

    static setProgress(text) {
        const el = document.querySelector('.progress-indicator');
        if (el) el.textContent = text;
    }

    static showLoading() {
        document.getElementById('results-content').innerHTML = '<div class="loading"></div><p>Executing query...</p>';
    }

    static showError(message) {
        document.getElementById('results-content').innerHTML = `<p class="error-message">${message}</p>`;
    }

    static showMessage(message) {
        document.getElementById('results-content').innerHTML = `<p class="success-message">${message}</p>`;
    }

    static appendSuccess(message) {
        const container = document.getElementById('results-content');
        const note = document.createElement('p');
        note.className = 'success-message';
        note.innerHTML = `<span class="material-symbols-outlined success-icon">check_circle</span>${message}`;
        // Insert at the top so it never collides with the bottom bar
        if (container.firstChild) {
            container.insertBefore(note, container.firstChild);
        } else {
            container.appendChild(note);
        }
    }

    static appendError(message) {
        const container = document.getElementById('results-content');
        const note = document.createElement('p');
        note.className = 'error-message';
        note.textContent = message;
        container.appendChild(note);
    }

    static showToast(message, type = 'info') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // Style the toast
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff4444' : '#ff6b35'};
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            font-weight: 500;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
        `;

        // Add animation keyframes
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 3000);
    }

    static renderTable(columns, rows) {
        let html = '<table class="results-table"><thead><tr>';
        columns.forEach(c => { html += `<th>${c}</th>`; });
        html += '</tr></thead><tbody>';
        if (!rows || rows.length === 0) {
            html += `<tr><td colspan="${Math.max(columns.length,1)}" style="text-align:center;font-style:italic;">No rows returned</td></tr>`;
        } else {
            rows.forEach(r => {
                html += '<tr>' + r.map(v => `<td>${v !== null ? v : 'NULL'}</td>`).join('') + '</tr>';
            });
        }
        html += '</tbody></table>';
        document.getElementById('results-content').innerHTML = html;
    }

    static renderSqlJsResults(results) {
        if (!results || results.length === 0) {
            this.showMessage('Command executed successfully.');
            return;
        }
        const first = results[0];
        if (first && Array.isArray(first.columns)) {
            this.renderTable(first.columns, first.values || []);
        } else {
            const safe = document.createElement('pre');
            safe.textContent = JSON.stringify(results, null, 2);
            const container = document.getElementById('results-content');
            container.innerHTML = '';
            container.appendChild(safe);
        }
    }
}


