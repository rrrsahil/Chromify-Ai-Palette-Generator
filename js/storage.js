// storage.js - LocalStorage management for saved palettes

const StorageManager = {
    key: 'chromify_saved_palettes',
    
    getSavedPalettes() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error parsing saved palettes', e);
            return [];
        }
    },
    
    savePalette(colors) {
        const palettes = this.getSavedPalettes();
        // create a unique ID based on timestamp
        const newPalette = {
            id: Date.now().toString(),
            colors: colors.map(c => c.hex) // Array of hex strings
        };
        palettes.unshift(newPalette); // Add to beginning
        localStorage.setItem(this.key, JSON.stringify(palettes));
        this.renderSavedPalettes();
    },

    deletePalette(id) {
        const palettes = this.getSavedPalettes();
        const filtered = palettes.filter(p => p.id !== id);
        localStorage.setItem(this.key, JSON.stringify(filtered));
        this.renderSavedPalettes();
    },

    clearAll() {
        localStorage.removeItem(this.key);
        this.renderSavedPalettes();
    },

    applyPalette(colorsArray) {
        if (window.PaletteState && window.PaletteState.colors.length === colorsArray.length) {
            colorsArray.forEach((hex, i) => {
                window.PaletteState.colors[i].hex = hex;
            });
            window.PaletteState.renderPalette();
            window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: colorsArray } }));
        }
    },

    renderSavedPalettes() {
        const container = document.getElementById('saved-palettes-list');
        if (!container) return;
        
        const palettes = this.getSavedPalettes();
        container.innerHTML = '';
        
        if (palettes.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); font-size: 14px;">No saved palettes yet.</p>';
            return;
        }

        palettes.forEach(palette => {
            const item = document.createElement('div');
            item.className = 'saved-palette-item';
            
            const colorSwatchesHTML = palette.colors.map(hex => 
                `<div class="saved-color-swatch" style="background-color: ${hex};" title="${hex}"></div>`
            ).join('');

            item.innerHTML = `
                <div class="saved-colors-row" title="Click to apply">
                    ${colorSwatchesHTML}
                </div>
                <button class="delete-saved" aria-label="Delete Palette" data-id="${palette.id}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;

            const colorsRow = item.querySelector('.saved-colors-row');
            colorsRow.addEventListener('click', () => {
                this.applyPalette(palette.colors);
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
            if(confirm('Are you sure you want to clear all saved palettes?')) {
                StorageManager.clearAll();
            }
        });
    }
});
