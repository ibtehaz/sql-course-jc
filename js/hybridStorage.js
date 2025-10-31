// Hybrid Storage Manager: localStorage + SCORM API
// Provides seamless integration between local storage and SCORM for progress persistence

export class HybridStorageManager {
    constructor(securityManager, courseType, totalLessons) {
        this.security = securityManager;
        this.courseType = courseType; // 'stats' or 'sql'
        this.totalLessons = totalLessons;
        this.scorm = null;
        this.initSCORM();
    }

    initSCORM() {
        // Try to initialize SCORM if available
        if (window.SCORMPackage) {
            try {
                this.scorm = new window.SCORMPackage();
                console.log('SCORM initialized for hybrid storage');
            } catch (e) {
                console.log('SCORM initialization failed, using localStorage only:', e);
            }
        } else {
            console.log('SCORM not available, using localStorage only');
        }
    }

    // Load completed lessons from both sources and merge
    loadCompleted() {
        const localData = this.loadFromLocalStorage();
        const scormData = this.loadFromSCORM();
        
        // Merge: union of both (student gets credit from either source)
        const merged = new Set([...localData, ...scormData]);
        const result = Array.from(merged);
        
        console.log('Loaded progress - localStorage:', localData.length, 'SCORM:', scormData.length, 'Merged:', result.length);
        return result;
    }

    // Save completed lessons to both sources
    saveCompleted(completedArray) {
        // Save to localStorage (fast, immediate)
        this.saveToLocalStorage(completedArray);
        
        // Save to SCORM (persistent, survives updates)
        this.saveToSCORM(completedArray);
    }

    loadFromLocalStorage() {
        try {
            return this.security.loadSecure('completed') || [];
        } catch (e) {
            console.error('Failed to load from localStorage:', e);
            return [];
        }
    }

    saveToLocalStorage(completedArray) {
        try {
            this.security.saveSecure('completed', completedArray);
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }

    loadFromSCORM() {
        if (!this.scorm || !this.scorm.initialized) {
            return [];
        }

        try {
            const progress = this.scorm.lessonProgress || {};
            const completed = [];
            
            // Convert SCORM lesson progress to array of completed IDs
            for (let i = 1; i <= this.totalLessons; i++) {
                if (progress[`lesson${i}`] === true) {
                    completed.push(i);
                }
            }
            
            return completed;
        } catch (e) {
            console.error('Failed to load from SCORM:', e);
            return [];
        }
    }

    saveToSCORM(completedArray) {
        if (!this.scorm || !this.scorm.initialized) {
            return; // Silently skip if SCORM not available
        }

        try {
            // Mark each completed lesson in SCORM
            completedArray.forEach(lessonId => {
                this.scorm.markLessonComplete(lessonId);
            });
        } catch (e) {
            console.error('Failed to save to SCORM:', e);
        }
    }

    // Mark a single lesson as complete (convenience method)
    markLessonComplete(lessonId, currentCompletedArray) {
        // Add to array if not already there
        if (!currentCompletedArray.includes(lessonId)) {
            currentCompletedArray.push(lessonId);
        }
        
        // Save updated array to both sources
        this.saveCompleted(currentCompletedArray);
    }
}
