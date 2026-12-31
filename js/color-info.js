// color-info.js - Detailed Color Information Modal and Similarity Engine

const ColorInfoModal = {
    init() {
        this.injectModalHTML();
        this.bindEvents();
    },

    injectModalHTML() {
        const modalHTML = `
        <div id="color-info-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="info-color-name" style="display: none; z-index: 3000;">
            <div class="modal-content fade-in-up" style="max-width: 600px; padding: 0;">
                <div id="info-modal-header" class="info-modal-banner">
                    <button type="button" class="btn-icon btn-sm" id="close-info-modal" aria-label="Close color details">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div class="modal-body info-modal-body">
                    <div class="info-swatch-row">
                        <div id="info-color-swatch" class="info-color-swatch"></div>
                    </div>

                    <h2 id="info-color-name" class="info-color-title">Color Name</h2>

                    <div class="info-metrics-grid">
                        <div class="info-metric-box" data-copy-target="info-hex" title="Click to copy HEX">
                            <div class="info-metric-label">HEX</div>
                            <div id="info-hex" class="info-metric-value mono">#000000</div>
                        </div>
                        <div class="info-metric-box" data-copy-target="info-rgb" title="Click to copy RGB">
                            <div class="info-metric-label">RGB</div>
                            <div id="info-rgb" class="info-metric-value mono">0, 0, 0</div>
                        </div>
                        <div class="info-metric-box" data-copy-target="info-hsl" title="Click to copy HSL">
                            <div class="info-metric-label">HSL</div>
                            <div id="info-hsl" class="info-metric-value mono">0°, 0%, 0%</div>
                        </div>
                        <div class="info-metric-box">
                            <div class="info-metric-label">Contrast (vs White)</div>
                            <div id="info-contrast" class="info-metric-value">21.0:1</div>
                        </div>
                    </div>

                    <h3 class="info-subhead">
                        <i class="fa-solid fa-brain" aria-hidden="true"></i> Color Psychology
                    </h3>
                    <div class="info-psych-box">
                        <p style="margin-bottom: 8px;"><strong>Meaning:</strong> <span id="info-meaning">...</span></p>
                        <p><strong>Best For:</strong> <span id="info-bestfor">...</span></p>
                    </div>

                    <h3 class="info-subhead">
                        <i class="fa-solid fa-shapes" aria-hidden="true"></i> Similar Colors
                    </h3>
                    <div id="info-similar-colors" class="info-similar-list"></div>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    bindEvents() {
        const modal = document.getElementById('color-info-modal');
        const closeBtn = document.getElementById('close-info-modal');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });

        // Click to copy HEX/RGB/HSL inside modal
        modal.querySelectorAll('[data-copy-target]').forEach(box => {
            box.style.cursor = 'pointer';
            box.addEventListener('click', () => {
                const targetId = box.getAttribute('data-copy-target');
                const val = document.getElementById(targetId)?.textContent;
                if (val && window.PaletteState) {
                    window.PaletteState.copyToClipboard(val, `${val} copied!`);
                }
            });
        });

        window.addEventListener('openColorInfo', (e) => {
            if (e.detail && e.detail.hex) {
                this.populateModal(e.detail.hex);
                modal.style.display = 'flex';
            }
        });
    },

    populateModal(hex) {
        const cleanHex = window.Accessibility ? window.Accessibility.normalizeHex(hex) : hex.replace('#', '').toUpperCase();
        const fullHex = '#' + cleanHex;

        document.getElementById('info-modal-header').style.backgroundColor = fullHex;
        document.getElementById('info-color-swatch').style.backgroundColor = fullHex;

        const name = window.ColorNameEngine ? window.ColorNameEngine.getClosestColorName(fullHex) : 'Unknown Color';
        document.getElementById('info-color-name').textContent = name;

        const r = parseInt(cleanHex.substring(0, 2), 16);
        const g = parseInt(cleanHex.substring(2, 4), 16);
        const b = parseInt(cleanHex.substring(4, 6), 16);

        document.getElementById('info-hex').textContent = fullHex;
        document.getElementById('info-rgb').textContent = `${r}, ${g}, ${b}`;

        const hslArr = this.rgbToHsl(r, g, b);
        document.getElementById('info-hsl').textContent = `${Math.round(hslArr[0])}°, ${Math.round(hslArr[1])}%, ${Math.round(hslArr[2])}%`;

        let contrastRatio = 'N/A';
        if (window.Accessibility) {
            const textColor = window.Accessibility.getContrastTextColor(fullHex);
            contrastRatio = window.Accessibility.getContrastRatio(fullHex, '#FFFFFF').toFixed(1) + ':1';
            const closeBtn = document.getElementById('close-info-modal');
            closeBtn.style.color = textColor;
            closeBtn.style.background = textColor === '#FFFFFF' ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.45)';
        }
        document.getElementById('info-contrast').textContent = contrastRatio;

        if (window.PsychologyEngine) {
            const psych = window.PsychologyEngine.getPsychology(fullHex);
            document.getElementById('info-meaning').textContent = psych.meaning;
            document.getElementById('info-bestfor').textContent = psych.bestFor;
        }

        this.renderSimilarColors(fullHex, hslArr);
    },

    renderSimilarColors(targetHex, targetHsl) {
        const container = document.getElementById('info-similar-colors');
        container.innerHTML = '';
        if (!window.ColorNameEngine || !window.ColorNameEngine.colorList) return;

        const distances = window.ColorNameEngine.colorList.map(c => {
            const chsl = this.rgbToHsl(c.rgb[0], c.rgb[1], c.rgb[2]);
            let hDiff = Math.abs(chsl[0] - targetHsl[0]);
            if (hDiff > 180) hDiff = 360 - hDiff;

            const dist = Math.sqrt(
                Math.pow(hDiff, 2) +
                Math.pow((chsl[1] - targetHsl[1]) * 0.5, 2) +
                Math.pow((chsl[2] - targetHsl[2]) * 0.5, 2)
            );
            return { color: c, distance: dist };
        });

        distances.sort((a, b) => a.distance - b.distance);
        const similars = distances.filter(d => d.color.hex.toUpperCase() !== targetHex.toUpperCase()).slice(0, 5);

        similars.forEach(item => {
            const hex = item.color.hex;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'similar-color-chip';
            btn.style.background = hex;
            btn.title = `${item.color.name} (${hex})`;
            btn.setAttribute('aria-label', `${item.color.name} ${hex}`);
            btn.addEventListener('click', () => this.populateModal(hex));
            container.appendChild(btn);
        });
    },

    rgbToHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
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
