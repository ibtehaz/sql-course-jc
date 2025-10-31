// SCORM 1.2 API Implementation for Blackboard Integration
class SCORMPackage {
    constructor() {
        this.api = null;
        this.initialized = false;
        this.lessonStatus = 'not attempted';  // SCORM 1.2 uses single lesson_status
        this.score = 0;
        this.totalScore = 100;
        this.lessonProgress = {};
        this.init();
    }

    init() {
        // Find the SCORM API
        this.findAPI();
        
        // Set up lesson progress tracking
        this.setupProgressTracking();
        
        // Initialize SCORM communication
        this.initializeSCORM();
    }

    findAPI() {
        // Look for SCORM API in parent window hierarchy (Blackboard Ultra compatible)
        let findAttempts = 0;
        const maxAttempts = 10;
        
        const findAPI = () => {
            if (findAttempts > maxAttempts) {
                console.log('SCORM API not found - running in standalone mode');
                return;
            }
            
            findAttempts++;
            
            // Check multiple possible API locations for Blackboard Ultra
            const possibleAPIs = [
                window.parent?.API,
                window.parent?.parent?.API,
                window.top?.API,
                window.parent?.frames?.API,
                window.parent?.document?.defaultView?.API
            ];
            
            for (const api of possibleAPIs) {
                if (api && typeof api.LMSInitialize === 'function') {
                    this.api = api;
                    console.log('SCORM API found');
                    return;
                }
            }
            
            if (!this.api && findAttempts <= maxAttempts) {
                setTimeout(findAPI, 200);
            }
        };
        
        findAPI();
    }

    setupProgressTracking() {
        // Track lesson completion for all 22 lessons
        this.lessonProgress = {};
        for (let i = 1; i <= 22; i++) {
            this.lessonProgress[`lesson${i}`] = false;
        }
        
        // Calculate overall progress
        this.calculateProgress();
    }

    calculateProgress() {
        const completedLessons = Object.values(this.lessonProgress).filter(Boolean).length;
        const totalLessons = Object.keys(this.lessonProgress).length;
        this.score = Math.round((completedLessons / totalLessons) * this.totalScore);
        
        // SCORM 1.2 lesson_status values: passed, completed, failed, incomplete, browsed, not attempted
        if (this.score >= 80) {
            this.lessonStatus = 'passed';
        } else if (this.score > 0) {
            this.lessonStatus = 'incomplete';
        } else {
            this.lessonStatus = 'not attempted';
        }
    }

    initializeSCORM() {
        if (!this.api) {
            console.log('SCORM API not available - running in standalone mode');
            return;
        }

        try {
            // Initialize SCORM
            const result = this.api.LMSInitialize('');
            if (result === 'true') {
                this.initialized = true;
                console.log('SCORM initialized successfully');
                
                // Get existing data
                this.loadSCORMData();
            } else {
                console.log('SCORM initialization failed');
            }
        } catch (error) {
            console.error('SCORM initialization error:', error);
        }
    }

    loadSCORMData() {
        if (!this.initialized) return;

        try {
            // SCORM 1.2: Load lesson_status
            const lessonStatus = this.api.LMSGetValue('cmi.core.lesson_status');
            this.checkSCORMError('LMSGetValue cmi.core.lesson_status');
            if (lessonStatus && lessonStatus !== '') {
                this.lessonStatus = lessonStatus;
            }

            // Load score
            const score = this.api.LMSGetValue('cmi.core.score.raw');
            this.checkSCORMError('LMSGetValue cmi.core.score.raw');
            if (score && score !== '') {
                this.score = parseFloat(score);
            }

            // Load lesson progress from suspend_data
            const studentData = this.api.LMSGetValue('cmi.suspend_data');
            this.checkSCORMError('LMSGetValue cmi.suspend_data');
            if (studentData && studentData !== '') {
                try {
                    this.lessonProgress = JSON.parse(studentData);
                } catch (e) {
                    console.log('Could not parse suspend_data:', e);
                }
            }

            console.log('SCORM data loaded:', {
                lessonStatus: this.lessonStatus,
                score: this.score,
                progress: this.lessonProgress
            });

        } catch (error) {
            console.error('Error loading SCORM data:', error);
        }
    }

    saveSCORMData() {
        if (!this.initialized) return;

        try {
            // SCORM 1.2: Save lesson_status
            this.api.LMSSetValue('cmi.core.lesson_status', this.lessonStatus);
            this.checkSCORMError('LMSSetValue cmi.core.lesson_status');
            
            // Save score
            this.api.LMSSetValue('cmi.core.score.raw', this.score.toString());
            this.checkSCORMError('LMSSetValue cmi.core.score.raw');
            this.api.LMSSetValue('cmi.core.score.min', '0');
            this.api.LMSSetValue('cmi.core.score.max', this.totalScore.toString());
            
            // Save lesson progress to suspend_data
            this.api.LMSSetValue('cmi.suspend_data', JSON.stringify(this.lessonProgress));
            this.checkSCORMError('LMSSetValue cmi.suspend_data');
            
            // Commit the data
            const commitResult = this.api.LMSCommit('');
            if (commitResult !== 'true') {
                console.error('LMSCommit failed');
                this.checkSCORMError('LMSCommit');
            }
            
            console.log('SCORM data saved successfully');

        } catch (error) {
            console.error('Error saving SCORM data:', error);
        }
    }

    markLessonComplete(lessonNumber) {
        const lessonKey = `lesson${lessonNumber}`;
        this.lessonProgress[lessonKey] = true;
        
        // Recalculate progress
        this.calculateProgress();
        
        // Save to SCORM
        this.saveSCORMData();
        
        console.log(`Lesson ${lessonNumber} marked as complete`);
    }

    getProgress() {
        return {
            lessonStatus: this.lessonStatus,
            score: this.score,
            totalScore: this.totalScore,
            lessonProgress: this.lessonProgress,
            completedLessons: Object.values(this.lessonProgress).filter(Boolean).length,
            totalLessons: Object.keys(this.lessonProgress).length
        };
    }

    // Method to be called when course is completed
    completeCourse() {
        this.lessonStatus = 'passed';
        this.score = this.totalScore;
        
        this.saveSCORMData();
        
        // Show completion message
        this.showCompletionMessage();
    }

    showCompletionMessage() {
        const message = document.createElement('div');
        message.className = 'completion-message';
        message.innerHTML = `
            <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                        z-index: 1000; text-align: center; max-width: 400px;">
                <h2 style="color: #28a745; margin-bottom: 15px;">🎉 Course Completed!</h2>
                <p style="margin-bottom: 20px;">Congratulations! You've successfully completed the SQL course.</p>
                <p style="font-size: 14px; color: #666;">Please share a screenshot of this completion message with your instructor on Blackboard to receive credit for this assignment.</p>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: #007acc; color: white; border: none; padding: 10px 20px; 
                               border-radius: 5px; cursor: pointer; margin-top: 15px;">
                    Close
                </button>
            </div>
        `;
        document.body.appendChild(message);
    }

    // Check for SCORM errors after API calls
    checkSCORMError(action) {
        if (!this.api) return;
        const errorCode = this.api.LMSGetLastError();
        if (errorCode !== '0') {
            const errorDesc = this.api.LMSGetErrorString(errorCode);
            const diagnostic = this.api.LMSGetDiagnostic(errorCode);
            console.error(`SCORM Error after ${action}:`, {
                code: errorCode,
                description: errorDesc,
                diagnostic: diagnostic
            });
        }
    }

    // Method to handle SCORM termination
    terminate() {
        if (this.initialized) {
            try {
                // Save any pending data before terminating
                this.saveSCORMData();
                
                const result = this.api.LMSFinish('');
                if (result === 'true') {
                    console.log('SCORM session terminated successfully');
                } else {
                    console.error('LMSFinish failed');
                    this.checkSCORMError('LMSFinish');
                }
                this.initialized = false;
            } catch (error) {
                console.error('Error terminating SCORM session:', error);
            }
        }
    }
}

// Export for use in main application
window.SCORMPackage = SCORMPackage;
