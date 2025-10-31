// Lessons Dropdown Manager
export class DropdownManager {
    constructor(lessons, engine) {
        this.lessons = lessons;
        this.engine = engine;
        this.dropdownBtn = document.querySelector('.lessons-dropdown-btn');
        this.dropdownMenu = document.getElementById('lessons-dropdown-menu');
        this.currentLessonTitle = document.getElementById('current-lesson-title');
        
        this.init();
    }
    
    init() {
        // Populate dropdown
        this.renderDropdown();
        
        // Toggle dropdown on button click
        this.dropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.dropdownMenu.classList.toggle('show');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.lessons-dropdown')) {
                this.dropdownMenu.classList.remove('show');
            }
        });
        
        // Update current lesson title when lesson changes
        this.updateCurrentTitle();
    }
    
    renderDropdown() {
        const items = this.lessons.map((lesson, index) => {
            const isCompleted = this.engine.isLessonCompleted(lesson.id);
            const isActive = this.engine.current === lesson.id;
            // Allow access to completed lessons or lessons up to current
            const isLocked = !isCompleted && lesson.id > this.engine.current;
            
            const classes = ['dropdown-lesson-item'];
            if (isActive) classes.push('active');
            if (isCompleted) classes.push('completed');
            if (isLocked) classes.push('locked');
            
            return `
                <div class="${classes.join(' ')}" data-lesson-id="${lesson.id}" ${isLocked ? '' : 'onclick="window.loadLesson(' + lesson.id + ')"'}>
                    <span class="dropdown-lesson-number">${lesson.id}.</span>
                    <span class="dropdown-lesson-title">${lesson.title}</span>
                    ${isCompleted ? '<span class="material-symbols-outlined dropdown-lesson-check">check_circle</span>' : ''}
                </div>
            `;
        }).join('');
        
        this.dropdownMenu.innerHTML = items;
    }
    
    updateCurrentTitle() {
        const currentLesson = this.lessons.find(l => l.id === this.engine.current);
        if (currentLesson && this.currentLessonTitle) {
            this.currentLessonTitle.textContent = `${currentLesson.id}. ${currentLesson.title}`;
        }
    }
    
    update() {
        this.renderDropdown();
        this.updateCurrentTitle();
    }
}

// Global function to load lesson from dropdown
// Note: This will be overridden in app.js after engine is created
window.loadLesson = function(lessonId) {
    console.warn('loadLesson called before engine initialized');
};

