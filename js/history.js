// history.js - Manage undo, redo, and URL state synchronization

const HistoryManager = {
    states: [],
    currentIndex: -1,

    init() {
        // Bind browser back/forward navigation
        window.addEventListener('popstate', (e) => {
            if (e.state && Array.isArray(e.state.colors) && e.state.colors.length === 5) {
                this.applyState(e.state.colors, false);
            }
        });

        // Read URL state on load
        const urlParams = new URLSearchParams(window.location.search);
        const paletteParam = urlParams.get('palette');

        if (paletteParam && window.PaletteState) {
            const rawParts = paletteParam.split(',').map(c => c.trim().replace('#', ''));
            const validHex = /^[0-9A-Fa-f]{6}$/;
            if (rawParts.length === 5 && rawParts.every(part => validHex.test(part))) {
                const colors = rawParts.map(c => '#' + c.toUpperCase());
                this.states.push([...colors]);
                this.currentIndex = 0;
                window.PaletteState.colors.forEach((cObj, i) => {
                    cObj.hex = colors[i];
                });
                window.PaletteState.renderPalette();
                window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors } }));
                this.updateButtons();
                return true;
            }
        }
        return false;
    },

    pushState(colorsArray) {
        // If we're not at the latest state when pushing, truncate future states
        if (this.currentIndex < this.states.length - 1) {
            this.states = this.states.slice(0, this.currentIndex + 1);
        }

        // Avoid pushing identical consecutive states
        const current = this.states[this.currentIndex];
        if (current && current.every((hex, i) => hex === colorsArray[i])) {
            return;
        }

        this.states.push([...colorsArray]);
        this.currentIndex++;

        this.updateURL(colorsArray, this.currentIndex === 0);
        this.updateButtons();
    },

    undo() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            const previousColors = this.states[this.currentIndex];
            this.applyState(previousColors, true);
        }
    },

    redo() {
        if (this.currentIndex < this.states.length - 1) {
            this.currentIndex++;
            const nextColors = this.states[this.currentIndex];
            this.applyState(nextColors, true);
        }
    },

    applyState(colorsArray, syncUrl = true) {
        if (window.PaletteState) {
            window.PaletteState.colors.forEach((cObj, i) => {
                cObj.hex = colorsArray[i];
            });
            window.PaletteState.renderPalette();
            window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: colorsArray } }));
            if (syncUrl) {
                this.updateURL(colorsArray, false);
            }
        }
        this.updateButtons();
    },

    updateURL(colorsArray, replace = false) {
        try {
            const urlString = colorsArray.map(hex => hex.replace('#', '')).join(',');
            const newUrl = window.location.pathname + '?palette=' + urlString;
            if (replace) {
                window.history.replaceState({ colors: [...colorsArray] }, '', newUrl);
            } else {
                window.history.pushState({ colors: [...colorsArray] }, '', newUrl);
            }
        } catch (err) {
            // Ignore history API restrictions on file:// URLs
        }
    },

    updateButtons() {
        const btnUndo = document.getElementById('btn-undo');
        const btnRedo = document.getElementById('btn-redo');

        if (btnUndo) btnUndo.disabled = this.currentIndex <= 0;
        if (btnRedo) btnRedo.disabled = this.currentIndex >= this.states.length - 1;
    }
};

window.HistoryManager = HistoryManager;
