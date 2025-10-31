// Panel Resizer - Makes panels draggable/resizable with flex-basis
(function() {
    const leftPanel = document.getElementById('left-panel');
    const middlePanel = document.getElementById('middle-panel');
    const rightPanel = document.getElementById('right-panel');
    const resizer1 = document.getElementById('resizer-1');
    const resizer2 = document.getElementById('resizer-2');
    const mainContent = document.querySelector('.main-content');

    if (!leftPanel || !middlePanel || !rightPanel || !resizer1 || !resizer2 || !mainContent) {
        return; // Exit if elements don't exist
    }

    let isResizing1 = false;
    let isResizing2 = false;

    function getContainerWidth() {
        return mainContent.getBoundingClientRect().width;
    }

    function getPercentWidth(el) {
        return (el.getBoundingClientRect().width / getContainerWidth()) * 100;
    }

    function clamp(n, min, max) {
        return Math.max(min, Math.min(max, n));
    }

    function refreshEditor() {
        // Silently skip - editor refresh happens automatically via CodeMirror
        // The Proxy security wrapper blocks direct editor access (intentional)
    }

    function onMoveResizer1(clientX) {
        const containerLeft = mainContent.getBoundingClientRect().left;
        const mouseX = clientX - containerLeft;
        const newLeftPct = clamp((mouseX / getContainerWidth()) * 100, 15, 50);
        leftPanel.style.flexBasis = newLeftPct + '%';
        refreshEditor();
    }

    function onMoveResizer2(clientX) {
        const containerLeft = mainContent.getBoundingClientRect().left;
        const mouseX = clientX - containerLeft;
        const leftPct = getPercentWidth(leftPanel);
        const newMiddlePct = clamp(((mouseX / getContainerWidth()) * 100) - leftPct, 20, 65);
        middlePanel.style.flexBasis = newMiddlePct + '%';
        refreshEditor();
    }

    // Mouse handlers
    resizer1.addEventListener('mousedown', () => {
        isResizing1 = true;
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
    });
    resizer2.addEventListener('mousedown', () => {
        isResizing2 = true;
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isResizing1 && !isResizing2) return;
        if (isResizing1) onMoveResizer1(e.clientX);
        if (isResizing2) onMoveResizer2(e.clientX);
    });

    document.addEventListener('mouseup', () => {
        if (!isResizing1 && !isResizing2) return;
        isResizing1 = false;
        isResizing2 = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        refreshEditor();
    });

    // Touch handlers for mobile/tablet support
    resizer1.addEventListener('touchstart', (e) => {
        isResizing1 = true;
        document.body.style.userSelect = 'none';
    }, { passive: true });

    resizer2.addEventListener('touchstart', (e) => {
        isResizing2 = true;
        document.body.style.userSelect = 'none';
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (!isResizing1 && !isResizing2) return;
        const touch = e.touches[0];
        if (!touch) return;
        if (isResizing1) onMoveResizer1(touch.clientX);
        if (isResizing2) onMoveResizer2(touch.clientX);
    }, { passive: true });

    document.addEventListener('touchend', () => {
        isResizing1 = false;
        isResizing2 = false;
        document.body.style.userSelect = '';
        refreshEditor();
    });
})();

