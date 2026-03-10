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
        // Attempt to load from URL first
        const loadedFromUrl = window.HistoryManager ? window.HistoryManager.init() : false;
        
        if (!loadedFromUrl) {
            this.renderPalette();
            this.dispatchUpdate(false);
        }

        this.bindEvents();
    },

    bindEvents() {
        const btnUndo = document.getElementById('btn-undo');
        const btnRedo = document.getElementById('btn-redo');
        const aiForm = document.getElementById('ai-form');
        const aiInput = document.getElementById('ai-input');
        const modeSelect = document.getElementById('mode-select');

        if (btnUndo && window.HistoryManager) {
            btnUndo.addEventListener('click', () => window.HistoryManager.undo());
        }
        if (btnRedo && window.HistoryManager) {
            btnRedo.addEventListener('click', () => window.HistoryManager.redo());
        }

        if (aiForm) {
            aiForm.addEventListener('submit', (e) => {
                e.preventDefault(); // Prevent page reload
                const inputVal = aiInput ? aiInput.value.trim() : '';
                const mode = modeSelect ? modeSelect.value : 'random';
                this.generateSmart(inputVal, mode);
            });
        }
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
        let isHex = /^#?([0-9A-F]{3}){1,2}$/i.test(input);

        // 1. Theme Generator (V4)
        if (!isHex && input && window.ThemeGenerator) {
            const themeResult = window.ThemeGenerator.generateTheme(input);
            if (themeResult && !themeResult.isFallback && themeResult.palette.length > 0) {
                 newColors = themeResult.palette;
            } else {
                 // Fallback - Just generate a random palette
                 newColors = [];
            }
        } 
        // 2. Hex Harmony
        else if (isHex && mode !== 'random') {
            let fullHex = input.length === 4 ? '#' + input[1]+input[1]+input[2]+input[2]+input[3]+input[3] : input;
            if(!fullHex.startsWith('#')) fullHex = '#' + fullHex;
            newColors = window.HarmonyEngine.generateFromBase(fullHex.toUpperCase(), mode);
        } 
        // 3. Hex without mode (Fallback analogous)
        else if (isHex && mode === 'random') {
             let fullHex = input.length === 4 ? '#' + input[1]+input[1]+input[2]+input[2]+input[3]+input[3] : input;
             if(!fullHex.startsWith('#')) fullHex = '#' + fullHex;
             newColors = window.HarmonyEngine.generateFromBase(fullHex.toUpperCase(), 'analogous');
        } 
        // 4. No input, but harmony selected.
        else if (!input && mode !== 'random') {
            let baseHex = this.colors.find(c => !c.locked)?.hex || this.generateRandomHex();
            newColors = window.HarmonyEngine.generateFromBase(baseHex, mode);
        } else {
            return this.generatePalette(); // default behavior
        }

        // Apply generated colors array to unlocked slots
        let generatedIndex = 0;
        this.colors.forEach((colorObj, index) => {
            if (!colorObj.locked && newColors[generatedIndex]) {
                colorObj.hex = newColors[generatedIndex];
                generatedIndex++;
            } else if (!colorObj.locked && !newColors[generatedIndex]) {
                 colorObj.hex = this.generateRandomHex(); // fallback
            }
        });
        
        this.renderPalette();
        this.dispatchUpdate(true);
    },

    toggleLock(index) {
        this.colors[index].locked = !this.colors[index].locked;
        this.renderPalette();
        // optionally push state on lock toggle depending on UX preference, skipped here for cleanliness
    },

    dispatchUpdate(pushHistory = true) {
        const activeColors = this.colors.map(c => c.hex);
        window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: activeColors } }));
        
        if (pushHistory && window.HistoryManager) {
            window.HistoryManager.pushState(activeColors);
        }
    },

    copyColor(hex, element) {
        navigator.clipboard.writeText(hex).then(() => {
            const toast = document.getElementById('toast');
            toast.textContent = `${hex} Copied!`;
            toast.classList.add('show');
            
            element.classList.add('copy-pulse');
            setTimeout(() => element.classList.remove('copy-pulse'), 500);

            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        });
    },

    renderPalette() {
        const container = document.getElementById('palette-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.colors.forEach((colorObj, index) => {
            const contrastText = window.Accessibility ? window.Accessibility.getContrastTextColor(colorObj.hex) : '#000';
            const ratio = window.Accessibility ? window.Accessibility.getContrastRatio(colorObj.hex, contrastText).toFixed(2) : '0';
            const isPass = ratio >= 4.5 ? '✓' : '⚠';

            const colorName = window.ColorNameEngine ? window.ColorNameEngine.getClosestColorName(colorObj.hex) : '';

            const card = document.createElement('div');
            card.className = 'color-block fade-in-up';
            card.style.animationDelay = `${index * 0.1}s`;
            card.style.backgroundColor = colorObj.hex;
            card.style.cursor = 'pointer'; // Make the whole card clickable for info
            card.title = 'Click to view detailed color information';
            
            card.innerHTML = `
                <div class="contrast-text" style="color: ${contrastText}">
                    ${ratio}:1 ${isPass}
                </div>
                <div class="color-info" style="color: ${contrastText}; background: rgba(${contrastText === '#FFFFFF' ? '0,0,0' : '255,255,255'}, 0.3);">
                    <div>
                        <div class="color-name-label" style="font-size: 13px; font-weight: 500; opacity: 0.9;">${colorName}</div>
                        <span class="hex-value">${colorObj.hex}</span>
                    </div>
                    <div class="color-actions">
                        <button class="action-icon copy-btn" title="Copy Color" aria-label="Copy Color" style="margin-right: -4px;">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                        <button class="action-icon lock-btn ${colorObj.locked ? 'locked lock-animate' : ''}" title="${colorObj.locked ? 'Unlock' : 'Lock'}" aria-label="Toggle Lock">
                            ${colorObj.locked 
                            ? '<i class="fa-solid fa-lock"></i>' 
                            : '<i class="fa-solid fa-lock-open"></i>'}
                        </button>
                    </div>
                </div>
            `;

            const lockBtn = card.querySelector('.lock-btn');
            lockBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent modal opening
                this.toggleLock(index);
            });

            const copyBtn = card.querySelector('.copy-btn');
            copyBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent modal opening
                this.copyColor(colorObj.hex, card);
            });

            // Make the entire card open the detailed info modal
            card.addEventListener('click', (e) => {
                window.dispatchEvent(new CustomEvent('openColorInfo', { detail: { hex: colorObj.hex } }));
            });

            container.appendChild(card);
        });
    }
};

window.PaletteState = PaletteState;

// Move initialization from app.js to inside palette.js logic so we control the timing
document.addEventListener('DOMContentLoaded', () => {
    PaletteState.init();
});
