// compare.js - Side-by-Side Palette Comparison Tool

document.addEventListener('DOMContentLoaded', () => {
    const modalHTML = `
    <div id="compare-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="compare-modal-title" style="display: none;">
        <div class="modal-content fade-in-up" style="max-width: 800px;">
            <div class="modal-header">
                <h3 id="compare-modal-title"><i class="fa-solid fa-code-compare" aria-hidden="true"></i> Compare Palettes</h3>
                <button type="button" class="btn-icon btn-sm" id="close-compare" aria-label="Close Compare Modal">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="modal-body compare-modal-body">
                <p class="compare-intro">Compare your active palette against any saved palette for contrast and readability balance.</p>

                <div class="compare-grid">
                    <div>
                        <h4 class="compare-col-title">Current Active Palette</h4>
                        <div id="compare-active" class="compare-swatch-strip"></div>
                        <div id="compare-active-stats" class="compare-stats"></div>
                    </div>

                    <div>
                        <h4 class="compare-col-title">Compare With</h4>
                        <select id="compare-target-select" class="form-select" style="margin-bottom: 12px;" aria-label="Select a saved palette to compare">
                            <option value="">Select a saved palette...</option>
                        </select>
                        <div id="compare-target" class="compare-swatch-strip compare-target-empty"></div>
                        <div id="compare-target-stats" class="compare-stats"></div>
                    </div>
                </div>

                <div class="compare-verdict" id="compare-verdict">
                    Select a saved palette to view the contrast comparison verdict.
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('compare-modal');
    const closeBtn = document.getElementById('close-compare');
    const openBtn = document.getElementById('open-compare');
    const select = document.getElementById('compare-target-select');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            populateSavedOptions();
            renderActiveSide();
            modal.style.display = 'flex';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    if (select) {
        select.addEventListener('change', (e) => {
            const val = e.target.value;
            if (val) {
                const palettes = window.StorageManager ? window.StorageManager.getSavedPalettes() : [];
                const target = palettes.find(p => p.id === val);
                if (target) renderTargetSide(target.colors);
            } else {
                document.getElementById('compare-target').innerHTML = '';
                document.getElementById('compare-target-stats').innerHTML = '';
                document.getElementById('compare-verdict').textContent = 'Select a saved palette to view the contrast comparison verdict.';
            }
        });
    }

    function populateSavedOptions() {
        if (!window.StorageManager) return;
        const palettes = window.StorageManager.getSavedPalettes();
        let html = palettes.length > 0
            ? '<option value="">Select a saved palette...</option>'
            : '<option value="">No saved palettes yet</option>';
        palettes.forEach((p, index) => {
            html += `<option value="${p.id}">Saved Palette ${index + 1} (${p.colors[0]})</option>`;
        });
        select.innerHTML = html;

        document.getElementById('compare-target').innerHTML = '';
        document.getElementById('compare-target-stats').innerHTML = '';
        document.getElementById('compare-verdict').textContent = 'Select a saved palette to view the contrast comparison verdict.';
    }

    function drawPaletteRow(colorsArray) {
        return colorsArray.map(hex =>
            `<div style="flex:1; background-color: ${hex};" title="${hex}"></div>`
        ).join('');
    }

    function analyzePalette(colorsArray) {
        if (!window.Accessibility) return { avgContrast: 0 };
        let contrastSum = 0;

        colorsArray.forEach(hex => {
            const fontColor = window.Accessibility.getContrastTextColor(hex);
            contrastSum += window.Accessibility.getContrastRatio(hex, fontColor);
        });

        return { avgContrast: (contrastSum / colorsArray.length).toFixed(1) };
    }

    let activeStatsCache = null;

    function renderActiveSide() {
        if (!window.PaletteState) return;
        const colors = window.PaletteState.colors.map(c => c.hex);
        document.getElementById('compare-active').innerHTML = drawPaletteRow(colors);
        activeStatsCache = analyzePalette(colors);
        document.getElementById('compare-active-stats').innerHTML =
            `Average Text Contrast: <strong>${activeStatsCache.avgContrast}:1</strong>`;
    }

    function renderTargetSide(colors) {
        document.getElementById('compare-target').innerHTML = drawPaletteRow(colors);
        const stats = analyzePalette(colors);
        document.getElementById('compare-target-stats').innerHTML =
            `Average Text Contrast: <strong>${stats.avgContrast}:1</strong>`;

        generateVerdict(activeStatsCache, stats);
    }

    function generateVerdict(activeStats, targetStats) {
        const verdictBox = document.getElementById('compare-verdict');
        const diff = (activeStats.avgContrast - targetStats.avgContrast).toFixed(1);

        if (diff > 0.5) {
            verdictBox.innerHTML = `<i class="fa-solid fa-star" style="color: var(--primary); margin-right: 6px;"></i> The <strong>Current Active Palette</strong> offers stronger text readability (+${diff} average contrast ratio).`;
        } else if (diff < -0.5) {
            verdictBox.innerHTML = `<i class="fa-solid fa-lightbulb" style="color: var(--primary); margin-right: 6px;"></i> The <strong>Saved Palette</strong> offers stronger text readability (+${Math.abs(diff)} higher average contrast ratio).`;
        } else {
            verdictBox.innerHTML = `<i class="fa-solid fa-scale-balanced" style="margin-right: 6px;"></i> Both palettes are very similar in baseline contrast and readability.`;
        }
    }
});
