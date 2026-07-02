/* ============================================================
   DARKMODE.JS – HIREHUB DARK MODE FUNCTIONALITY
   ============================================================ */

'use strict';

(function () {
    // DOM element references
    const toggleBtn = document.getElementById('darkModeToggle');
    const htmlElement = document.documentElement;

    // Key for localStorage
    const STORAGE_KEY = 'hirehub-theme';

    // ---------- DETECT SYSTEM PREFERENCE ----------
    function getSystemPreference() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    // ---------- GET STORED THEME ----------
    function getStoredTheme() {
        return localStorage.getItem(STORAGE_KEY);
    }

    // ---------- SET THEME ----------
    function setTheme(theme) {
        // Validate theme value
        const validTheme = (theme === 'dark' || theme === 'light') ? theme : 'light';

        // Apply theme to HTML element
        if (validTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'dark');
        } else {
            htmlElement.removeAttribute('data-theme');
        }

        // Store preference
        localStorage.setItem(STORAGE_KEY, validTheme);

        // Update toggle button icon
        updateToggleIcon(validTheme);

        // Dispatch custom event for other modules
        const event = new CustomEvent('themeChanged', {
            detail: { theme: validTheme }
        });
        document.dispatchEvent(event);

        return validTheme;
    }

    // ---------- GET CURRENT THEME ----------
    function getCurrentTheme() {
        return htmlElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    // ---------- TOGGLE THEME ----------
    function toggleTheme() {
        const current = getCurrentTheme();
        const next = current === 'dark' ? 'light' : 'dark';
        return setTheme(next);
    }

    // ---------- UPDATE TOGGLE BUTTON ICON ----------
    function updateToggleIcon(theme) {
        if (!toggleBtn) return;

        const icon = toggleBtn.querySelector('i');
        if (!icon) return;

        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
            toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            icon.className = 'fas fa-moon';
            toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // ---------- INITIALIZE DARK MODE ----------
    function initDarkMode() {
        // Determine initial theme: stored > system preference > light
        let initialTheme = getStoredTheme();

        if (!initialTheme) {
            // No stored preference, use system preference
            initialTheme = getSystemPreference();
        }

        // Apply the theme
        setTheme(initialTheme);

        // Set up toggle button event listener
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function (e) {
                e.preventDefault();
                toggleTheme();
            });
        }

        // Listen for system preference changes (if user hasn't manually set a preference)
        const darkModeMedia = window.matchMedia('(prefers-color-scheme: dark)');
        darkModeMedia.addEventListener('change', function (e) {
            // Only change automatically if user hasn't explicitly chosen a theme
            // (i.e., no stored preference, or stored preference matches system)
            const stored = getStoredTheme();
            if (!stored) {
                const newTheme = e.matches ? 'dark' : 'light';
                setTheme(newTheme);
            } else {
                // If user has a stored preference, we respect it and don't auto-switch
                // But we could optionally update the toggle icon to reflect system
                // Not needed since we respect user choice.
            }
        });

        console.log('Dark mode initialized with theme:', getCurrentTheme());
    }

    // ---------- EXPOSE PUBLIC API ----------
    // Make functions globally accessible for other scripts
    window.darkMode = {
        getCurrentTheme: getCurrentTheme,
        setTheme: setTheme,
        toggleTheme: toggleTheme,
        getSystemPreference: getSystemPreference
    };

    // ---------- INIT ON DOM READY ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDarkMode);
    } else {
        // DOM already loaded
        initDarkMode();
    }

})();