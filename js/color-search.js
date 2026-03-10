// js/color-search.js - Manages the Smart Keyword Input UI and Autocomplete interactions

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
        this.dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--card-bg);
            border: 1px solid var(--border-color);
            border-top: none;
            border-bottom-left-radius: var(--radius-md);
            border-bottom-right-radius: var(--radius-md);
            box-shadow: var(--shadow-md);
            max-height: 200px;
            overflow-y: auto;
            z-index: 100;
            display: none;
        `;
        
        // Ensure parent is position relative
        this.inputEl.parentElement.style.position = 'relative';
        this.inputEl.parentElement.appendChild(this.dropdown);
    },

    bindEvents() {
        this.inputEl.addEventListener('input', (e) => this.handleInput(e.target.value));
        
        // Hide dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target !== this.inputEl && e.target !== this.dropdown) {
                this.dropdown.style.display = 'none';
            }
        });

        // Listen for form submissions to inject UI notification
        const form = document.getElementById('ai-form');
        if (form) {
            form.addEventListener('submit', (e) => {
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

        // Deduplicate and filter
        const uniqueKeywords = [...new Set(keywords)];
        const matches = uniqueKeywords.filter(k => k.includes(value)).slice(0, 5); // top 5

        if (matches.length > 0) {
            matches.forEach(match => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item';
                item.style.cssText = `
                    padding: 12px 16px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 500;
                    border-bottom: 1px solid var(--border-color);
                    transition: background 0.1s;
                `;
                item.textContent = window.ThemeGenerator ? window.ThemeGenerator.toTitleCase(match) : match;
                
                item.addEventListener('mouseover', () => item.style.backgroundColor = 'var(--bg-color)');
                item.addEventListener('mouseout', () => item.style.backgroundColor = '');
                
                item.addEventListener('click', () => {
                    this.inputEl.value = match;
                    this.dropdown.style.display = 'none';
                    // Trigger the form submission directly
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
        if (!window.ThemeGenerator) return;
        
        const result = window.ThemeGenerator.generateTheme(inputVal);
        const container = document.getElementById('detected-theme-container');
        
        if (!container) return;

        if (result && !result.isFallback) {
            let properName = window.ThemeGenerator.toTitleCase(result.themeName);
            container.innerHTML = `<span style="color: var(--primary); font-weight:600;"><i class="fa-solid fa-wand-magic-sparkles"></i> Theme Detected:</span> ${properName}`;
            container.style.display = 'block';
        } else if (result && result.isFallback) {
            container.innerHTML = `<span style="color: #EF4444; font-weight:600;"><i class="fa-solid fa-triangle-exclamation"></i> Unknown Concept:</span> Showing random palette.`;
            container.style.display = 'block';
        } else {
             container.style.display = 'none';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ColorSearchEngine.init();
});
