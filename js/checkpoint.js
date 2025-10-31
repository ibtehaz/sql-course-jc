// Reading Comprehension Checkpoint System
export class CheckpointManager {
    constructor(lesson, onComplete) {
        this.lesson = lesson;
        this.onComplete = onComplete;
        this.currentQuestionIndex = 0;
        this.attempts = {};
        this.storageKey = `checkpoint_completed_sql_${lesson.id}`;
    }

    render(container) {
        if (!this.lesson.checkpoints || this.lesson.checkpoints.length === 0) {
            // No checkpoints, show exercise immediately
            this.onComplete();
            return;
        }

        // Check if checkpoints already completed for this lesson
        const isCompleted = this.isCheckpointCompleted();
        console.log(`[Checkpoint] Lesson ${this.lesson.id} - Completed: ${isCompleted}, Key: ${this.storageKey}`);
        
        if (isCompleted) {
            // Already completed, show review option
            console.log(`[Checkpoint] Showing review banner for lesson ${this.lesson.id}`);
            this.showReviewOption(container);
            this.onComplete();
            return;
        }

        // Create checkpoint section
        const checkpointSection = document.createElement('div');
        checkpointSection.className = 'checkpoint-section';
        checkpointSection.innerHTML = `
            <div class="checkpoint-header">
                <h3><span class="material-symbols-outlined" style="vertical-align: middle; margin-right: 8px;">quiz</span>Reading Check</h3>
                <p>Answer these questions about what you just read to unlock the exercise:</p>
                <div class="checkpoint-progress">
                    Question <span id="checkpoint-current">1</span> of <span id="checkpoint-total">${this.lesson.checkpoints.length}</span>
                </div>
            </div>
            <div id="checkpoint-question-container"></div>
        `;
        
        container.appendChild(checkpointSection);
        this.renderQuestion();
    }

    renderQuestion() {
        const questionIndex = this.currentQuestionIndex;
        const checkpoint = this.lesson.checkpoints[questionIndex];
        const container = document.getElementById('checkpoint-question-container');
        
        // Only multiple-choice checkpoints are used in SQL lessons
        this.renderMultipleChoice(container, checkpoint, questionIndex);
    }

    renderMultipleChoice(container, checkpoint, questionIndex) {
        const html = `
            <div class="checkpoint-question">
                <p class="checkpoint-question-text">${checkpoint.question}</p>
                <div class="checkpoint-options">
                    ${checkpoint.options.map((option, index) => `
                        <label class="checkpoint-option">
                            <input type="radio" name="checkpoint-${questionIndex}" value="${index}">
                            <span>${option}</span>
                        </label>
                    `).join('')}
                </div>
                <button class="checkpoint-submit-btn" id="checkpoint-submit">Check Answer</button>
                <div class="checkpoint-feedback" id="checkpoint-feedback"></div>
            </div>
        `;
        
        container.innerHTML = html;
        
        document.getElementById('checkpoint-submit').addEventListener('click', () => {
            const selected = document.querySelector(`input[name="checkpoint-${questionIndex}"]:checked`);
            if (!selected) {
                this.showFeedback('Please select an answer', 'warning');
                return;
            }
            
            const answerIndex = parseInt(selected.value);
            this.checkAnswer(answerIndex === checkpoint.correctIndex, checkpoint.explanation);
        });
    }

    checkAnswer(isCorrect, explanation) {
        const questionKey = `lesson_${this.lesson.id}_q${this.currentQuestionIndex}`;
        
        if (!this.attempts[questionKey]) {
            this.attempts[questionKey] = 0;
        }
        this.attempts[questionKey]++;

        if (isCorrect) {
            this.showFeedback(`✓ Correct! ${explanation}`, 'success');
            
            // Show "Next Question" button instead of auto-advancing
            this.showNextButton();
        } else {
            this.showFeedback(`✗ Not quite. ${explanation} Try again!`, 'error');
        }
    }

    showNextButton() {
        // Disable submit button
        const submitBtn = document.getElementById('checkpoint-submit');
        if (submitBtn) {
            submitBtn.style.display = 'none';
        }

        // Disable all inputs
        const inputs = document.querySelectorAll('input[type="radio"], input[type="text"]');
        inputs.forEach(input => input.disabled = true);

        // Create next button
        const feedback = document.getElementById('checkpoint-feedback');
        const nextBtn = document.createElement('button');
        nextBtn.className = 'checkpoint-next-btn';
        nextBtn.id = 'checkpoint-next-btn';
        
        if (this.currentQuestionIndex >= this.lesson.checkpoints.length - 1) {
            nextBtn.textContent = 'Continue to Exercise →';
        } else {
            nextBtn.textContent = `Next Question (${this.currentQuestionIndex + 2}/${this.lesson.checkpoints.length}) →`;
        }
        
        feedback.appendChild(nextBtn);

        nextBtn.addEventListener('click', () => {
            this.currentQuestionIndex++;
            
            if (this.currentQuestionIndex >= this.lesson.checkpoints.length) {
                // All questions complete!
                this.showCompletion();
            } else {
                // Next question
                document.getElementById('checkpoint-current').textContent = this.currentQuestionIndex + 1;
                this.renderQuestion();
            }
        });
    }

    showFeedback(message, type) {
        const feedback = document.getElementById('checkpoint-feedback');
        feedback.className = `checkpoint-feedback checkpoint-feedback-${type}`;
        feedback.textContent = message;
        feedback.style.display = 'block';
    }

    showCompletion() {
        // Mark checkpoint as completed in localStorage
        this.markCheckpointCompleted();
        
        const container = document.getElementById('checkpoint-question-container');
        container.innerHTML = `
            <div class="checkpoint-complete">
                <div class="checkpoint-complete-icon"><span class="material-symbols-outlined" style="font-size: 64px; color: #28a745;">celebration</span></div>
                <h3>Great job! You've completed the reading check.</h3>
                <p>You're ready to try the coding exercise!</p>
                <button class="checkpoint-continue-btn" id="checkpoint-continue">Continue to Exercise →</button>
            </div>
        `;
        
        document.getElementById('checkpoint-continue').addEventListener('click', () => {
            // Remove checkpoint section
            const checkpointSection = document.querySelector('.checkpoint-section');
            if (checkpointSection) {
                checkpointSection.remove();
            }
            
            // Show the exercise
            this.onComplete();
        });
    }

    showReviewOption(container) {
        const reviewSection = document.createElement('div');
        reviewSection.className = 'checkpoint-review-section';
        reviewSection.innerHTML = `
            <div class="checkpoint-review-banner">
                <span class="material-symbols-outlined checkpoint-review-icon">check_circle</span>
                <span class="checkpoint-review-text">Reading Check Completed</span>
                <button class="checkpoint-review-btn" id="checkpoint-review-btn">Review Questions</button>
            </div>
        `;
        
        container.appendChild(reviewSection);
        
        document.getElementById('checkpoint-review-btn').addEventListener('click', () => {
            // Remove review banner
            reviewSection.remove();
            
            // Temporarily mark as not completed to show questions
            const wasCompleted = this.isCheckpointCompleted();
            if (wasCompleted) {
                localStorage.removeItem(this.storageKey);
            }
            
            // Reset to first question
            this.currentQuestionIndex = 0;
            this.attempts = {};
            
            // Render checkpoint section
            const checkpointSection = document.createElement('div');
            checkpointSection.className = 'checkpoint-section checkpoint-review-mode';
            checkpointSection.innerHTML = `
                <div class="checkpoint-header">
                    <h3><span class="material-symbols-outlined" style="vertical-align: middle; margin-right: 8px;">quiz</span>Reading Check (Review Mode)</h3>
                    <p>Reviewing checkpoint questions:</p>
                    <div class="checkpoint-progress">
                        Question <span id="checkpoint-current">1</span> of <span id="checkpoint-total">${this.lesson.checkpoints.length}</span>
                    </div>
                </div>
                <div id="checkpoint-question-container"></div>
            `;
            
            container.appendChild(checkpointSection);
            this.renderQuestion();
            
            // Restore completed status
            if (wasCompleted) {
                this.markCheckpointCompleted();
            }
        });
    }

    // Check if checkpoint has been completed before
    isCheckpointCompleted() {
        try {
            return localStorage.getItem(this.storageKey) === 'true';
        } catch (e) {
            return false;
        }
    }

    // Mark checkpoint as completed
    markCheckpointCompleted() {
        try {
            localStorage.setItem(this.storageKey, 'true');
            console.log(`[Checkpoint] Marked lesson ${this.lesson.id} as completed. Key: ${this.storageKey}`);
            console.log(`[Checkpoint] Verification - localStorage value: ${localStorage.getItem(this.storageKey)}`);
        } catch (e) {
            console.error('Failed to save checkpoint completion:', e);
        }
    }
}
