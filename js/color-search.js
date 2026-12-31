// js/color-search.js - Manages Smart Keyword Input UI and Autocomplete interactions

const ColorSearchEngine = {
    init() {
        this.inputEl = document.getElementById('ai-input');
        if (!this.inputEl) return;

        this.createAutocompleteContainer();
        this.bindEvents();
    },

    createAutocompleteContainer() {
        this.dropdown = document.createElement('div');
        this.dropdown.id = 'autocomplete-dropdown';
        this.dropdown.className = 'autocomplete-dropdown';
        this.dropdown.style.display = 'none';

        this.inputEl.parentElement.style.position = 'relative';
        this.inputEl.parentElement.appendChild(this.dropdown);
    },

    bindEvents() {
        this.inputEl.addEventListener('input', (e) => this.handleInput(e.target.value));

        document.addEventListener('click', (e) => {
            if (e.target !== this.inputEl && e.target !== this.dropdown) {
                this.dropdown.style.display = 'none';
            }
        });

        const form = document.getElementById('ai-form');
        if (form) {
            form.addEventListener('submit', () => {
                this.dropdown.style.display = 'none';
                this.updateThemeDetectorUI(this.inputEl.value);
            });
        }
    },

    handleInput(value) {
        value = value.toLowerCase().trim();
        this.dropdown.innerHTML = '';

        if (!value || !window.ColorMapper) {
            this.dropdown.style.display = 'none';
            return;
        }

        const keywords = [
            ...Object.keys(window.ColorMapper.themes),
            ...Object.keys(window.ColorMapper.colorFamilies),
            ...Object.keys(window.ColorMapper.synonyms)
        ];

        const uniqueKeywords = [...new Set(keywords)];
        const matches = uniqueKeywords.filter(k => k.includes(value)).slice(0, 5);

        if (matches.length > 0) {
            matches.forEach(match => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item';
                item.textContent = window.ThemeGenerator ? window.ThemeGenerator.toTitleCase(match) : match;

                item.addEventListener('click', () => {
                    this.inputEl.value = match;
                    this.dropdown.style.display = 'none';
                    document.getElementById('ai-form').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                });

                this.dropdown.appendChild(item);
            });
            this.dropdown.style.display = 'block';
        } else {
            this.dropdown.style.display = 'none';
        }
    },

    updateThemeDetectorUI(inputVal) {
        const container = document.getElementById('detected-theme-container');
        if (!container) return;

        const trimmed = (inputVal || '').trim();
        if (!trimmed) {
            container.style.display = 'none';
            return;
        }

        const isHex = /^#?([0-9A-F]{3}){1,2}$/i.test(trimmed);
        if (isHex) {
            const cleanHex = window.Accessibility ? '#' + window.Accessibility.normalizeHex(trimmed) : trimmed.toUpperCase();
            container.innerHTML = `<span class="theme-badge theme-badge-success"><i class="fa-solid fa-palette"></i> Base Color Harmony:</span> ${cleanHex}`;
            container.style.display = 'block';
            return;
        }

        if (!window.ThemeGenerator) return;
        const result = window.ThemeGenerator.generateTheme(trimmed);

        if (result && !result.isFallback) {
            const properName = window.ThemeGenerator.toTitleCase(result.themeName);
            container.innerHTML = `<span class="theme-badge theme-badge-success"><i class="fa-solid fa-wand-magic-sparkles"></i> Theme Detected:</span> ${properName}`;
            container.style.display = 'block';
        } else if (result && result.isFallback) {
            container.innerHTML = `<span class="theme-badge theme-badge-warn"><i class="fa-solid fa-circle-info"></i> No exact match:</span> Generated a fresh palette.`;
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ColorSearchEngine.init();
});
