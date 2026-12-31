// palette.js - Color generation and palette state management

const PaletteState = {
    colors: [
        { hex: '#FED415', locked: false },
        { hex: '#FDA014', locked: false },
        { hex: '#E14535', locked: false },
        { hex: '#5FC756', locked: false },
        { hex: '#272831', locked: false }
    ],

    init() {
        const loadedFromUrl = window.HistoryManager ? window.HistoryManager.init() : false;

        if (!loadedFromUrl) {
            this.renderPalette();
            this.dispatchUpdate(true);
        }

        this.bindEvents();
    },

    bindEvents() {
        const generateBtn = document.getElementById('generate-btn');
        const btnUndo = document.getElementById('btn-undo');
        const btnRedo = document.getElementById('btn-redo');
        const aiForm = document.getElementById('ai-form');
        const aiInput = document.getElementById('ai-input');
        const modeSelect = document.getElementById('mode-select');

        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generatePalette());
        }

        if (btnUndo && window.HistoryManager) {
            btnUndo.addEventListener('click', () => window.HistoryManager.undo());
        }
        if (btnRedo && window.HistoryManager) {
            btnRedo.addEventListener('click', () => window.HistoryManager.redo());
        }

        if (aiForm) {
            aiForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const inputVal = aiInput ? aiInput.value.trim() : '';
                const mode = modeSelect ? modeSelect.value : 'random';
                this.generateSmart(inputVal, mode);
            });
        }

        // Global keyboard shortcuts: Space to generate, Escape to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay').forEach(modal => {
                    modal.style.display = 'none';
                });
                return;
            }

            if (e.code === 'Space') {
                const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
                const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || document.activeElement?.isContentEditable;
                const anyModalOpen = Array.from(document.querySelectorAll('.modal-overlay')).some(
                    m => m.style.display === 'flex'
                );
                if (!isTyping && !anyModalOpen) {
                    e.preventDefault();
                    this.generatePalette();
                }
            }
        });
    },

    showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    },

    copyToClipboard(text, successMessage) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(() => {
                if (successMessage) this.showToast(successMessage);
            }).catch(() => {
                this.fallbackCopy(text, successMessage);
            });
        }
        this.fallbackCopy(text, successMessage);
        return Promise.resolve();
    },

    fallbackCopy(text, successMessage) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            if (successMessage) this.showToast(successMessage);
        } catch (err) {
            this.showToast('Unable to copy to clipboard.');
        }
        document.body.removeChild(textarea);
    },

    generateRandomHex() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    },

    generatePalette() {
        this.colors.forEach((colorObj, index) => {
            if (!colorObj.locked) {
                this.colors[index].hex = this.generateRandomHex();
            }
        });
        this.renderPalette();
        this.dispatchUpdate(true);
    },

    generateSmart(input, mode) {
        if (!window.HarmonyEngine) return this.generatePalette();

        let newColors = [];
        const isHex = /^#?([0-9A-F]{3}){1,2}$/i.test(input);

        // 1. Hex input
        if (isHex) {
            let clean = input.replace('#', '');
            if (clean.length === 3) {
                clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
            }
            const fullHex = '#' + clean.toUpperCase();
            const harmonyMode = mode !== 'random' ? mode : 'analogous';
            newColors = window.HarmonyEngine.generateFromBase(fullHex, harmonyMode);
        }
        // 2. Theme / keyword input
        else if (input && window.ThemeGenerator) {
            const themeResult = window.ThemeGenerator.generateTheme(input, mode);
            if (themeResult && !themeResult.isFallback && themeResult.palette.length > 0) {
                newColors = themeResult.palette;
            }
        }
        // 3. No input, specific harmony mode selected
        else if (!input && mode !== 'random') {
            const baseHex = this.colors.find(c => !c.locked)?.hex || this.generateRandomHex();
            newColors = window.HarmonyEngine.generateFromBase(baseHex, mode);
        } else {
            return this.generatePalette();
        }

        // Apply generated colors array to unlocked slots
        let generatedIndex = 0;
        this.colors.forEach((colorObj) => {
            if (!colorObj.locked && newColors[generatedIndex]) {
                colorObj.hex = newColors[generatedIndex];
                generatedIndex++;
            } else if (!colorObj.locked && !newColors[generatedIndex]) {
                colorObj.hex = this.generateRandomHex();
            }
        });

        this.renderPalette();
        this.dispatchUpdate(true);
    },

    toggleLock(index) {
        this.colors[index].locked = !this.colors[index].locked;
        this.renderPalette();
    },

    dispatchUpdate(pushHistory = true) {
        const activeColors = this.colors.map(c => c.hex);
        window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: activeColors } }));

        if (pushHistory && window.HistoryManager) {
            window.HistoryManager.pushState(activeColors);
        }
    },

    copyColor(hex, element) {
        this.copyToClipboard(hex, `${hex} copied to clipboard!`).then(() => {
            if (element) {
                element.classList.add('copy-pulse');
                setTimeout(() => element.classList.remove('copy-pulse'), 500);
            }
        });
    },

    renderPalette() {
        const container = document.getElementById('palette-container');
        if (!container) return;

        container.innerHTML = '';

        this.colors.forEach((colorObj, index) => {
            const contrastText = window.Accessibility ? window.Accessibility.getContrastTextColor(colorObj.hex) : '#1F2937';
            const ratio = window.Accessibility ? window.Accessibility.getContrastRatio(colorObj.hex, contrastText).toFixed(2) : '0.00';
            const isPass = parseFloat(ratio) >= 4.5;
            const statusIcon = isPass
                ? '<i class="fa-solid fa-circle-check" aria-hidden="true"></i>'
                : '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>';

            const colorName = window.ColorNameEngine ? window.ColorNameEngine.getClosestColorName(colorObj.hex) : '';

            const card = document.createElement('div');
            card.className = 'color-block fade-in-up';
            card.style.animationDelay = `${index * 0.08}s`;
            card.style.backgroundColor = colorObj.hex;
            card.style.cursor = 'pointer';
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `${colorName} ${colorObj.hex}. Click to view color details.`);
            card.title = 'Click to view detailed color information';

            card.innerHTML = `
                <div class="contrast-text" style="color: ${contrastText}" title="WCAG contrast ratio against ${contrastText === '#FFFFFF' ? 'white' : 'dark'} text">
                    ${ratio}:1 ${statusIcon}
                </div>
                <div class="color-info" style="color: ${contrastText}; background: rgba(${contrastText === '#FFFFFF' ? '0,0,0' : '255,255,255'}, 0.35);">
                    <div>
                        <div class="color-name-label">${colorName}</div>
                        <span class="hex-value">${colorObj.hex}</span>
                    </div>
                    <div class="color-actions">
                        <button type="button" class="action-icon copy-btn" title="Copy HEX" aria-label="Copy ${colorObj.hex}">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                        <button type="button" class="action-icon lock-btn ${colorObj.locked ? 'locked lock-animate' : ''}" title="${colorObj.locked ? 'Unlock Color' : 'Lock Color'}" aria-label="${colorObj.locked ? 'Unlock' : 'Lock'} ${colorObj.hex}">
                            ${colorObj.locked
                                ? '<i class="fa-solid fa-lock"></i>'
                                : '<i class="fa-solid fa-lock-open"></i>'}
                        </button>
                    </div>
                </div>
            `;

            const lockBtn = card.querySelector('.lock-btn');
            lockBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleLock(index);
            });

            const copyBtn = card.querySelector('.copy-btn');
            copyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.copyColor(colorObj.hex, card);
            });

            card.addEventListener('click', () => {
                window.dispatchEvent(new CustomEvent('openColorInfo', { detail: { hex: colorObj.hex } }));
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    window.dispatchEvent(new CustomEvent('openColorInfo', { detail: { hex: colorObj.hex } }));
                }
            });

            container.appendChild(card);
        });
    }
};

window.PaletteState = PaletteState;

document.addEventListener('DOMContentLoaded', () => {
    PaletteState.init();
});
