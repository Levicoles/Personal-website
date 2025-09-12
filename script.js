(function () {
    const storageKey = 'theme';
    const classLight = 'white-mode';
    const toggle = () => {
        const isLight = document.body.classList.toggle(classLight);
        localStorage.setItem(storageKey, isLight ? 'light' : 'dark');
        updateToggle(isLight);
    };

    const updateToggle = (isLight) => {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        btn.setAttribute('aria-pressed', String(isLight));
        btn.textContent = isLight ? 'Dark mode' : 'Light mode';
        btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        btn.classList.add('mdi');
        btn.classList.toggle('mdi-weather-night', isLight);
        btn.classList.toggle('mdi-white-balance-sunny', !isLight);
    };

    const preferredIsLight = () => {
        const stored = localStorage.getItem(storageKey);
        if (stored === 'light') return true;
        if (stored === 'dark') return false;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    };

    document.addEventListener('DOMContentLoaded', function () {
        const isLight = preferredIsLight();
        document.body.classList.toggle(classLight, isLight);
        updateToggle(isLight);
        const btn = document.getElementById('theme-toggle');
        if (btn) btn.addEventListener('click', toggle);
    });

    if (window.matchMedia) {
        const mql = window.matchMedia('(prefers-color-scheme: light)');
        mql.addEventListener?.('change', (e) => {
            const stored = localStorage.getItem(storageKey);
            if (stored) return;
            const isLight = e.matches;
            document.body.classList.toggle(classLight, isLight);
            updateToggle(isLight);
        });
    }
})();

(function () {
    const EDITABLE_SELECTORS = [
        '#editable-description',
        '.about-content',
        '#hobbies .container',
        '#skills .container'
    ];

    const STORAGE_KEYS = {
        '#editable-description': 'content_description',
        '.about-content': 'content_about',
        '#hobbies .container': 'content_hobbies',
        '#skills .container': 'content_skills'
    };

    function setEditableAll(enable) {
        EDITABLE_SELECTORS.forEach((sel) => {
            const el = document.querySelector(sel);
            if (!el) return;
            el.setAttribute('contenteditable', enable ? 'true' : 'false');
            el.classList.toggle('is-editing', !!enable);
        });
        if (enable) {
            const first = document.querySelector(EDITABLE_SELECTORS[0]);
            first && first.focus();
        }
    }

    function saveAll() {
        EDITABLE_SELECTORS.forEach((sel) => {
            const el = document.querySelector(sel);
            if (!el) return;
            localStorage.setItem(STORAGE_KEYS[sel], el.innerHTML);
        });
    }

    function loadAll() {
        EDITABLE_SELECTORS.forEach((sel) => {
            const el = document.querySelector(sel);
            if (!el) return;
            const saved = localStorage.getItem(STORAGE_KEYS[sel]);
            if (saved) el.innerHTML = saved;
        });
    }

    function wireGlobalEditButton() {
        const btn = document.getElementById('edit-toggle');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const isEditing = btn.getAttribute('aria-pressed') === 'true';
            if (!isEditing) {
                setEditableAll(true);
                btn.setAttribute('aria-pressed', 'true');
                btn.textContent = 'Save page';
            } else {
                saveAll();
                setEditableAll(false);
                btn.setAttribute('aria-pressed', 'false');
                btn.textContent = 'Edit page';
            }
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        loadAll();
        wireGlobalEditButton();
    });
})();


