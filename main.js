(function() {
    "use strict";

    const body = document.body;
    const toggleBtn = document.getElementById('themeToggle');
    const themeLabel = document.getElementById('themeLabel');
    const statusMsg = document.getElementById('statusMessage');

    const STORAGE_KEY = 'site-theme-preference';
    const THEMES = {
        LIGHT: 'light',
        DARK: 'dark'
    };

    function setTheme(theme) {
        body.classList.remove('light-theme', 'dark-theme');

        if (theme === THEMES.DARK) {
            body.classList.add('dark-theme');
            themeLabel.textContent = 'Тёмная';
            statusMsg.textContent = '🌙 Тёмная (бордовый + серый)';
        } else {
            body.classList.add('light-theme');
            themeLabel.textContent = 'Светлая';
            statusMsg.textContent = '☀️ Светлая (серый + бордовый)';
        }

        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (_) {}
    }

    function getPreferredTheme() {
        let saved;
        try {
            saved = localStorage.getItem(STORAGE_KEY);
        } catch (_) {}

        if (saved === THEMES.LIGHT || saved === THEMES.DARK) {
            return saved;
        }

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return THEMES.DARK;
        }
        return THEMES.LIGHT;
    }

    function toggleTheme() {
        const isDark = body.classList.contains('dark-theme');
        const next = isDark ? THEMES.LIGHT : THEMES.DARK;
        setTheme(next);

        statusMsg.textContent = isDark ? '☀️ Переключено на светлую' : '🌙 Переключено на тёмную';
        setTimeout(() => {
            const current = body.classList.contains('dark-theme') ? 'Тёмная' : 'Светлая';
            statusMsg.textContent = current === 'Тёмная'
                ? '🌙 Тёмная (бордовый + серый)'
                : '☀️ Светлая (серый + бордовый)';
        }, 1400);
    }

    function init() {
        const initial = getPreferredTheme();
        setTheme(initial);

        toggleBtn.addEventListener('click', toggleTheme);

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemChange = (e) => {
            let saved;
            try {
                saved = localStorage.getItem(STORAGE_KEY);
            } catch (_) {}
            if (saved !== THEMES.LIGHT && saved !== THEMES.DARK) {
                const newTheme = e.matches ? THEMES.DARK : THEMES.LIGHT;
                setTheme(newTheme);
            }
        };

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', handleSystemChange);
        } else if (mediaQuery.addListener) {
            mediaQuery.addListener(handleSystemChange);
        }

        const current = body.classList.contains('dark-theme') ? 'Тёмная' : 'Светлая';
        statusMsg.textContent = current === 'Тёмная'
            ? '🌙 Тёмная (бордовый + серый)'
            : '☀️ Светлая (серый + бордовый)';
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();