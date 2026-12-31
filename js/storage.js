// storage.js - LocalStorage management for saved palettes

const StorageManager = {
    key: 'chromify_saved_palettes',

    getSavedPalettes() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error parsing saved palettes:', e);
            return [];
        }
    },

    savePalette(colors) {
        const palettes = this.getSavedPalettes();
        const hexList = colors.map(c => c.hex.toUpperCase());

        const isDuplicate = palettes.some(
            p => p.colors.length === hexList.length && p.colors.every((h, i) => h.toUpperCase() === hexList[i])
        );

        if (isDuplicate) {
            if (window.PaletteState) {
                window.PaletteState.showToast('This palette is already saved!');
            }
            return;
        }

        const newPalette = {
            id: Date.now().toString(),
            colors: hexList
        };
        palettes.unshift(newPalette);
        localStorage.setItem(this.key, JSON.stringify(palettes));
        this.renderSavedPalettes();

        if (window.PaletteState) {
            window.PaletteState.showToast('Palette saved!');
        }
    },

    deletePalette(id) {
        const palettes = this.getSavedPalettes();
        const filtered = palettes.filter(p => p.id !== id);
        localStorage.setItem(this.key, JSON.stringify(filtered));
        this.renderSavedPalettes();

        if (window.PaletteState) {
            window.PaletteState.showToast('Saved palette removed.');
        }
    },

    clearAll() {
        localStorage.removeItem(this.key);
        this.renderSavedPalettes();

        if (window.PaletteState) {
            window.PaletteState.showToast('All saved palettes cleared.');
        }
    },

    applyPalette(colorsArray) {
        if (window.PaletteState && window.PaletteState.colors.length === colorsArray.length) {
            colorsArray.forEach((hex, i) => {
                window.PaletteState.colors[i].hex = hex;
            });
            window.PaletteState.renderPalette();
            window.PaletteState.dispatchUpdate(true);
            window.PaletteState.showToast('Saved palette applied!');
        }
    },

    renderSavedPalettes() {
        const container = document.getElementById('saved-palettes-list');
        if (!container) return;

        const palettes = this.getSavedPalettes();
        container.innerHTML = '';

        if (palettes.length === 0) {
            container.innerHTML = '<p class="empty-saved-msg">No saved palettes yet. Click "Save Palette" to bookmark your favorites.</p>';
            return;
        }

        palettes.forEach(palette => {
            const item = document.createElement('div');
            item.className = 'saved-palette-item';

            const colorSwatchesHTML = palette.colors.map(hex =>
                `<div class="saved-color-swatch" style="background-color: ${hex};" title="${hex}"></div>`
            ).join('');

            item.innerHTML = `
                <div class="saved-colors-row" title="Click to apply palette" role="button" tabindex="0">
                    ${colorSwatchesHTML}
                </div>
                <button type="button" class="delete-saved" title="Delete Palette" aria-label="Delete Palette" data-id="${palette.id}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;

            const colorsRow = item.querySelector('.saved-colors-row');
            colorsRow.addEventListener('click', () => this.applyPalette(palette.colors));
            colorsRow.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') this.applyPalette(palette.colors);
            });

            const deleteBtn = item.querySelector('.delete-saved');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deletePalette(palette.id);
            });

            container.appendChild(item);
        });
    }
};

window.StorageManager = StorageManager;

document.addEventListener('DOMContentLoaded', () => {
    StorageManager.renderSavedPalettes();

    const saveBtn = document.getElementById('save-palette');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (window.PaletteState) {
                StorageManager.savePalette(window.PaletteState.colors);
            }
        });
    }

    const clearBtn = document.getElementById('clear-saved');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (StorageManager.getSavedPalettes().length === 0) return;
            if (confirm('Are you sure you want to clear all saved palettes?')) {
                StorageManager.clearAll();
            }
        });
    }
});
