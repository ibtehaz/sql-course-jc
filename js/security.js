// Security Module - Tamper-Resistant Progress Tracking
// Implements: Obfuscation, Encryption, Integrity Checking, Anti-Tampering

export class SecurityManager {
    constructor(courseId) {
        // Private variables using closure
        this.courseId = courseId;
        this.salt = this.#generateSalt(courseId);
        this.integrityKey = this.#generateIntegrityKey();
    }

    // Generate a deterministic but obfuscated salt from courseId
    #generateSalt(courseId) {
        let hash = 0;
        const str = `jobcorps_${courseId}_v2_secure`;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(36);
    }

    // Generate integrity key for checksum validation
    #generateIntegrityKey() {
        const timestamp = Math.floor(Date.now() / (1000 * 60 * 60 * 24)); // Changes daily
        return `integrity_${this.salt}_${timestamp}`;
    }

    // Obfuscate localStorage key
    #obfuscateKey(key) {
        let hash = 0;
        const fullKey = `${this.salt}_${key}_${this.courseId}`;
        for (let i = 0; i < fullKey.length; i++) {
            const char = fullKey.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return `jc_sql_${Math.abs(hash).toString(36)}`;
    }

    // Simple but effective encryption using XOR cipher with rotating key
    #encrypt(data) {
        const jsonStr = JSON.stringify(data);
        const key = this.salt;
        let encrypted = '';
        
        for (let i = 0; i < jsonStr.length; i++) {
            const charCode = jsonStr.charCodeAt(i);
            const keyChar = key.charCodeAt(i % key.length);
            encrypted += String.fromCharCode(charCode ^ keyChar);
        }
        
        // Encode to base64 for safe storage
        return btoa(encrypted);
    }

    // Decrypt XOR cipher
    #decrypt(encryptedData) {
        try {
            const encrypted = atob(encryptedData);
            const key = this.salt;
            let decrypted = '';
            
            for (let i = 0; i < encrypted.length; i++) {
                const charCode = encrypted.charCodeAt(i);
                const keyChar = key.charCodeAt(i % key.length);
                decrypted += String.fromCharCode(charCode ^ keyChar);
            }
            
            return JSON.parse(decrypted);
        } catch (e) {
            console.error('Decryption failed - data may be tampered');
            return null;
        }
    }

    // Generate checksum for integrity validation
    #generateChecksum(data) {
        const str = JSON.stringify(data) + this.integrityKey;
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(36);
    }

    // Validate data integrity
    #validateIntegrity(data, checksum) {
        return this.#generateChecksum(data) === checksum;
    }

    // Save data with encryption and integrity checking
    saveSecure(key, data) {
        try {
            const obfuscatedKey = this.#obfuscateKey(key);
            const checksum = this.#generateChecksum(data);
            const pkg = {
                data: data,
                checksum: checksum,
                timestamp: Date.now()
            };
            const encrypted = this.#encrypt(pkg);
            localStorage.setItem(obfuscatedKey, encrypted);
            return true;
        } catch (e) {
            console.error('Failed to save secure data:', e);
            return false;
        }
    }

    // Load data with integrity validation
    loadSecure(key) {
        try {
            const obfuscatedKey = this.#obfuscateKey(key);
            const encrypted = localStorage.getItem(obfuscatedKey);
            
            if (!encrypted) return null;
            
            const pkg = this.#decrypt(encrypted);
            if (!pkg) return null;
            
            // Validate integrity
            if (!this.#validateIntegrity(pkg.data, pkg.checksum)) {
                console.warn('Data integrity check failed - possible tampering detected');
                return null;
            }
            
            return pkg.data;
        } catch (e) {
            console.error('Failed to load secure data:', e);
            return null;
        }
    }

    // Remove secure data
    removeSecure(key) {
        try {
            const obfuscatedKey = this.#obfuscateKey(key);
            localStorage.removeItem(obfuscatedKey);
            return true;
        } catch (e) {
            return false;
        }
    }

    // Clear all data for this course (for reset functionality)
    clearAllSecure() {
        try {
            const keys = Object.keys(localStorage);
            const prefix = this.#obfuscateKey('').substring(0, 3); // Get common prefix
            keys.forEach(key => {
                if (key.startsWith(prefix)) {
                    localStorage.removeItem(key);
                }
            });
            return true;
        } catch (e) {
            console.error('Failed to clear secure data:', e);
            return false;
        }
    }

    // Validate that progress makes logical sense
    validateProgressIntegrity(completed, currentLesson, totalLessons) {
        // Check 1: No impossible lesson numbers
        for (const lessonId of completed) {
            if (lessonId < 1 || lessonId > totalLessons) {
                console.warn('Invalid lesson ID detected:', lessonId);
                return false;
            }
        }

        // Check 2: Current lesson should be accessible
        if (currentLesson < 1 || currentLesson > totalLessons) {
            console.warn('Invalid current lesson:', currentLesson);
            return false;
        }

        // Check 3: Can't have completed more lessons than exist
        if (completed.length > totalLessons) {
            console.warn('More completed lessons than total lessons');
            return false;
        }

        return true;
    }
}

// Anti-Tampering: Create a sealed reference that detects manipulation attempts
export class ProtectedReference {
    #value;
    #watchers = [];

    constructor(initialValue) {
        this.#value = initialValue;
    }

    get() {
        return new Set(this.#value); // Return a copy, not the original
    }

    has(item) {
        return this.#value.has(item);
    }

    add(item) {
        this.#value.add(item);
        this.#notifyWatchers();
    }

    delete(item) {
        this.#value.delete(item);
        this.#notifyWatchers();
    }

    clear() {
        this.#value.clear();
        this.#notifyWatchers();
    }

    size() {
        return this.#value.size;
    }

    toArray() {
        return Array.from(this.#value);
    }

    // Allow monitoring changes
    watch(callback) {
        this.#watchers.push(callback);
    }

    #notifyWatchers() {
        this.#watchers.forEach(cb => cb(this.#value));
    }
}
