import { DatabaseService } from './db.js';
import { getLessons } from './lessons.js';
import { LessonEngine } from './lessonEngine.js';
import { UI } from './ui.js';
import { DropdownManager } from './dropdown.js';

// Wait for DOM to be fully loaded
window.addEventListener('DOMContentLoaded', async () => {
  try {
    console.log('Starting SQL app initialization...');
    
    const dbService = new DatabaseService();
    await dbService.initialize();
    console.log('Database initialized');

    const lessons = getLessons();
    console.log('Loaded', lessons.length, 'lessons');
    
    const engine = new LessonEngine(lessons, dbService);
    console.log('Lesson engine created');

    engine.attachEditor('sql-editor');
    console.log('Editor attached');
    
    // Expose only safe methods via proxy - hide internal state
    window.engine = new Proxy(engine, {
      get(target, prop) {
        // Allow only safe public methods
        const allowed = ['run', 'load', 'prev', 'next', 'current', 'total', 'lessons', 'isLessonCompleted', 'getCompletedCount'];
        if (allowed.includes(prop)) {
          return target[prop];
        }
        // Block access to editor, completed, and other internal state
        console.warn(`Access to '${prop}' is restricted for security`);
        return undefined;
      },
      set(target, prop, value) {
        // Warn but allow the operation (needed for internal engine operations)
        console.warn(`Modification of engine.${prop} is restricted`);
        target[prop] = value;
        return true;
      }
    });
    
    // Initialize dropdown manager
    const dropdownManager = new DropdownManager(lessons, engine);
    window.dropdownManager = dropdownManager;
    console.log('Dropdown manager initialized');
    
    // Global function to load lesson (uses real engine via closure)
    window.loadLesson = function(lessonId) {
      engine.load(lessonId);
      document.getElementById('lessons-dropdown-menu').classList.remove('show');
      dropdownManager.update();
    };
    
    // Load lesson 1 without clobbering any existing draft
    engine.load(1, { skipSave: true });
    console.log('Lesson 1 loaded');

    // Wire buttons
    document.getElementById('run-btn').addEventListener('click', () => engine.run());
    document.getElementById('reset-btn').addEventListener('click', () => {
      // Reload current lesson to reset (uses secure storage internally)
      engine.load(engine.current, { skipSave: false });
      engine.editor.setValue('');
      document.getElementById('results-content').innerHTML = '<p class="placeholder-text">Run a query to see results.</p>';
    });
    document.getElementById('clear-progress-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all progress and drafts? This cannot be undone.')) {
        // Clear all localStorage - SQL-specific keys only
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
          // Clear SQL-specific keys: old format, new obfuscated format, and checkpoint completions
          if (key.startsWith('jobcorps_sql_') || key.startsWith('jc_sql_') || key.startsWith('checkpoint_completed_sql_')) {
            localStorage.removeItem(key);
          }
        });
        UI.showToast('Progress cleared! Reloading...', 'error');
        setTimeout(() => window.location.reload(), 1000);
      }
    });
    document.getElementById('back-btn').addEventListener('click', () => engine.prev());
    document.getElementById('next-btn').addEventListener('click', () => engine.next());

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        engine.run();
      }
    });
    
    // Global copy/paste/cut prevention for the page
    ['copy', 'paste', 'cut'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        e.preventDefault();
        const action = evt.charAt(0).toUpperCase() + evt.slice(1);
        UI.showToast(`${action} is disabled on this page.`, 'error');
      });
    });
    
    // Prevent drag selection from instruction code examples
    document.addEventListener('dragstart', (e) => {
      if (e.target.closest('.code-example, .instructions')) {
        e.preventDefault();
        UI.showToast('Drag and drop from instructions is disabled. Please type the code yourself!', 'error');
      }
    });
    
    console.log('SQL app initialized successfully!');
  } catch (e) {
    console.error('Failed to initialize SQL app:', e);
    alert('Error: ' + e.message);
    document.getElementById('results-content').innerHTML = `<p class="error-message">Initialization error: ${e.message}<br><br>Check browser console for details.</p>`;
  }
});


