// color-info.js - Detailed Color Information Modal and Similarity Engine

const ColorInfoModal = {
    init() {
        this.injectModalHTML();
        this.bindEvents();
    },

    injectModalHTML() {
        const modalHTML = `
        <div id="color-info-modal" class="modal-overlay" style="display: none; z-index: 3000;">
            <div class="modal-content fade-in-up" style="max-width: 600px; padding: 0;">
                
                <div id="info-modal-header" style="height: 120px; border-top-left-radius: var(--radius-lg); border-top-right-radius: var(--radius-lg); position: relative; display: flex; align-items:flex-start; justify-content:flex-end; padding: 16px;">
                    <button class="btn-icon btn-sm" id="close-info-modal" style="background: rgba(255,255,255,0.3); color: #000; backdrop-filter: blur(4px);">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div class="modal-body" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top: -60px; margin-bottom: 24px;">
                        <div id="info-color-swatch" style="width: 80px; height: 80px; border-radius: 50%; border: 4px solid var(--card-bg); box-shadow: var(--shadow-md);"></div>
                    </div>

                    <h2 id="info-color-name" style="margin-bottom: 8px; font-size: 28px;">Color Name</h2>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
                        <div style="background: var(--bg-color); padding: 12px; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight:700;">HEX</div>
                            <div id="info-hex" style="font-family: monospace; font-size: 16px; font-weight:600; margin-top:4px;">#000000</div>
                        </div>
                        <div style="background: var(--bg-color); padding: 12px; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight:700;">RGB</div>
                            <div id="info-rgb" style="font-family: monospace; font-size: 16px; font-weight:600; margin-top:4px;">0, 0, 0</div>
                        </div>
                        <div style="background: var(--bg-color); padding: 12px; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight:700;">HSL</div>
                            <div id="info-hsl" style="font-family: monospace; font-size: 16px; font-weight:600; margin-top:4px;">0°, 0%, 0%</div>
                        </div>
                        <div style="background: var(--bg-color); padding: 12px; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight:700;">Contrast (vs White)</div>
                            <div id="info-contrast" style="font-size: 16px; font-weight:600; margin-top:4px;">21.0:1</div>
                        </div>
                    </div>

                    <h3 style="margin-bottom: 12px; font-size: 18px; display:flex; align-items:center; gap:8px;">
                        <i class="fa-solid fa-brain" style="color:var(--primary)"></i> Color Psychology
                    </h3>
                    <div style="background: var(--bg-color); border-left: 3px solid var(--primary); padding: 16px; border-radius: 8px; margin-bottom: 24px;">
                        <p style="margin-bottom: 8px;"><strong>Meaning:</strong> <span id="info-meaning">...</span></p>
                        <p><strong>Best For:</strong> <span id="info-bestfor">...</span></p>
                    </div>

                    <h3 style="margin-bottom: 12px; font-size: 18px; display:flex; align-items:center; gap:8px;">
                        <i class="fa-solid fa-shapes" style="color:var(--primary)"></i> Similar Colors
                    </h3>
                    <div id="info-similar-colors" style="display:flex; gap: 12px;"></div>

                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    bindEvents() {
        const modal = document.getElementById('color-info-modal');
        const closeBtn = document.getElementById('close-info-modal');

        if(closeBtn) {
            closeBtn.addEventListener('click', () => modal.style.display = 'none');
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });

        // Listen for open events
        window.addEventListener('openColorInfo', (e) => {
            if (e.detail && e.detail.hex) {
                this.populateModal(e.detail.hex);
                modal.style.display = 'flex';
            }
        });
    },

    populateModal(hex) {
        // Basic Elements
        document.getElementById('info-modal-header').style.backgroundColor = hex;
        document.getElementById('info-color-swatch').style.backgroundColor = hex;
        
        // Name
        const name = window.ColorNameEngine ? window.ColorNameEngine.getClosestColorName(hex) : 'Unknown Color';
        document.getElementById('info-color-name').textContent = name;
        
        // Data formats
        const rDb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        const r=parseInt(rDb[1],16), g=parseInt(rDb[2],16), b=parseInt(rDb[3],16);
        
        document.getElementById('info-hex').textContent = hex.toUpperCase();
        document.getElementById('info-rgb').textContent = `${r}, ${g}, ${b}`;
        
        const hslArr = this.rgbToHsl(r,g,b);
        document.getElementById('info-hsl').textContent = `${Math.round(hslArr[0])}°, ${Math.round(hslArr[1])}%, ${Math.round(hslArr[2])}%`;
        
        // Contrast
        let contrastRatio = 'N/A';
        if (window.Accessibility) {
             const textColor = window.Accessibility.getContrastTextColor(hex);
             contrastRatio = window.Accessibility.getContrastRatio(hex, "#FFFFFF").toFixed(1) + ':1';
             document.getElementById('close-info-modal').style.color = textColor;
        }
        document.getElementById('info-contrast').textContent = contrastRatio;

        // Psychology
        if(window.PsychologyEngine) {
            const psych = window.PsychologyEngine.getPsychology(hex);
            document.getElementById('info-meaning').textContent = psych.meaning;
            document.getElementById('info-bestfor').textContent = psych.bestFor;
        }

        // Similarity Engine - Find visually similar colors from dataset
        this.renderSimilarColors(hex, hslArr);
    },

    renderSimilarColors(targetHex, targetHsl) {
        const container = document.getElementById('info-similar-colors');
        container.innerHTML = '';
        if(!window.ColorNameEngine || !window.ColorNameEngine.colorList) return;

        // Find closest colors using Euclidean distance in HSL cylinder
        let distances = window.ColorNameEngine.colorList.map(c => {
            const chsl = this.rgbToHsl(c.rgb[0], c.rgb[1], c.rgb[2]);
            // Hue distance needs circular math
            let hDiff = Math.abs(chsl[0] - targetHsl[0]);
            if (hDiff > 180) hDiff = 360 - hDiff;
            
            const dist = Math.sqrt(
                Math.pow(hDiff, 2) + 
                Math.pow((chsl[1] - targetHsl[1]) * 0.5, 2) + 
                Math.pow((chsl[2] - targetHsl[2]) * 0.5, 2)
            );
            return { color: c, distance: dist };
        });

        // Sort and exclude exact match (distance = 0)
        distances.sort((a,b) => a.distance - b.distance);
        const similars = distances.filter(d => d.color.hex.toUpperCase() !== targetHex.toUpperCase()).slice(0, 5);

        similars.forEach(item => {
            const hex = item.color.hex;
            const div = document.createElement('div');
            div.style.cssText = `
                width: 48px; height: 48px; border-radius: 8px; background: ${hex}; 
                cursor: pointer; box-shadow: var(--shadow-sm); border: 1px solid rgba(0,0,0,0.1);
            `;
            div.title = `${item.color.name} (${hex})`;
            div.addEventListener('click', () => {
                // Clicking a similar color opens its info implicitly
                this.populateModal(hex);
            });
            container.appendChild(div);
        });
    },

    rgbToHsl(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // achromatic
        } else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h *= 60;
        }
        return [h, s * 100, l * 100];
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ColorInfoModal.init();
});
