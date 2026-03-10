// history.js - Manage undo, redo and URL state

const HistoryManager = {
    states: [],
    currentIndex: -1,

    init() {
        // Read URL state on load
        const urlParams = new URLSearchParams(window.location.search);
        const paletteParam = urlParams.get('palette');
        
        if (paletteParam && window.PaletteState) {
            const colors = paletteParam.split(',').map(c => '#' + c);
            if (colors.length === 5) {
                this.pushState(colors);
                window.PaletteState.colors.forEach((cObj, i) => {
                    cObj.hex = colors[i];
                });
                return true; // Indicates loaded from URL
            }
        }
        return false;
    },

    pushState(colorsArray) {
        // If we're not at the latest state when pushing, truncate future states
        if (this.currentIndex < this.states.length - 1) {
            this.states = this.states.slice(0, this.currentIndex + 1);
        }
        
        // Add new state
        this.states.push([...colorsArray]);
        this.currentIndex++;
        
        this.updateURL(colorsArray);
        this.updateButtons();
    },

    undo() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            const previousColors = this.states[this.currentIndex];
            this.applyState(previousColors);
        }
    },

    redo() {
        if (this.currentIndex < this.states.length - 1) {
            this.currentIndex++;
            const nextColors = this.states[this.currentIndex];
            this.applyState(nextColors);
        }
    },

    applyState(colorsArray) {
        if (window.PaletteState) {
            window.PaletteState.colors.forEach((cObj, i) => {
                cObj.hex = colorsArray[i];
            });
            window.PaletteState.renderPalette();
            window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: colorsArray } }));
            this.updateURL(colorsArray);
        }
        this.updateButtons();
    },

    updateURL(colorsArray) {
        const urlString = colorsArray.map(hex => hex.replace('#', '')).join(',');
        const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?palette=' + urlString;
        window.history.pushState({ path: newurl }, '', newurl);
    },

    updateButtons() {
        const btnUndo = document.getElementById('btn-undo');
        const btnRedo = document.getElementById('btn-redo');

        if (btnUndo) btnUndo.disabled = this.currentIndex <= 0;
        if (btnRedo) btnRedo.disabled = this.currentIndex >= this.states.length - 1;
    }
};

window.HistoryManager = HistoryManager;
