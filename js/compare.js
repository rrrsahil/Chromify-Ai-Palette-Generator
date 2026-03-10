// compare.js - Side by Side Palette Comparison Tool

document.addEventListener('DOMContentLoaded', () => {

    const modalHTML = `
    <div id="compare-modal" class="modal-overlay" style="display: none;">
        <div class="modal-content fade-in-up" style="max-width: 800px;">
            <div class="modal-header">
                <h3>Compare Palettes</h3>
                <button class="btn-icon btn-sm" id="close-compare">×</button>
            </div>
            <div class="modal-body">
                <p style="margin-bottom: 20px; color: var(--text-muted);">Compare the current active palette with any of your saved palettes for harmony and contrast analysis.</p>

                <div class="compare-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px;">
                    <!-- Active Palette Side -->
                    <div>
                        <h4 style="margin-bottom: 12px;">Current Active Palette</h4>
                        <div id="compare-active" style="display: flex; height: 100px; border-radius: 8px; overflow: hidden; box-shadow: var(--shadow-sm);"></div>
                        <div id="compare-active-stats" style="margin-top: 12px; font-size: 14px; color: var(--text-muted);"></div>
                    </div>

                    <!-- Target / Saved Palette Side -->
                    <div>
                        <h4 style="margin-bottom: 12px;">Compare With</h4>
                        <select id="compare-target-select" class="form-select" style="margin-bottom: 12px;">
                            <option value="">Select a saved palette...</option>
                        </select>
                        <div id="compare-target" style="display: flex; height: 100px; border-radius: 8px; overflow: hidden; background: #eee; box-shadow: var(--shadow-sm);"></div>
                        <div id="compare-target-stats" style="margin-top: 12px; font-size: 14px; color: var(--text-muted);"></div>
                    </div>
                </div>

                <div class="compare-verdict" id="compare-verdict" style="margin-top: 32px; padding: 16px; background: var(--bg-color); border-radius: 8px; border: 1px solid var(--border-color); font-weight: 500;">
                    Select a palette to see a comparison verdict.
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

    if(closeBtn) {
        closeBtn.addEventListener('click', () => modal.style.display = 'none');
    }

    if(openBtn) {
        openBtn.addEventListener('click', () => {
            populateSavedOptions();
            renderActiveSide();
            modal.style.display = 'flex';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    if(select) {
        select.addEventListener('change', (e) => {
            const val = e.target.value;
            if(val) {
                const palettes = window.StorageManager ? window.StorageManager.getSavedPalettes() : [];
                const target = palettes.find(p => p.id === val);
                if(target) renderTargetSide(target.colors);
            } else {
                document.getElementById('compare-target').innerHTML = '';
                document.getElementById('compare-target-stats').innerHTML = '';
                document.getElementById('compare-verdict').innerHTML = 'Select a palette to see a comparison verdict.';
            }
        });
    }

    function populateSavedOptions() {
        if (!window.StorageManager) return;
        const palettes = window.StorageManager.getSavedPalettes();
        let html = '<option value="">Select a saved palette...</option>';
        palettes.forEach((p, index) => {
            html += `<option value="${p.id}">Saved Palette ${index + 1} (${p.colors[0]})</option>`;
        });
        select.innerHTML = html;
        
        // Reset target view
        document.getElementById('compare-target').innerHTML = '';
        document.getElementById('compare-target-stats').innerHTML = '';
        document.getElementById('compare-verdict').innerHTML = 'Select a palette to see a comparison verdict.';
    }

    function drawPaletteRow(colorsArray) {
        return colorsArray.map(hex => 
            `<div style="flex:1; background-color: ${hex}; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 8px;"></div>`
        ).join('');
    }

    function analyzePalette(colorsArray) {
        if(!window.Accessibility) return { avgContrast: 0 };
        let contrastSum = 0;
        let checks = 0;

        // Simple metric: compare all colors as background to White/Black text
        colorsArray.forEach(hex => {
            const fontColor = window.Accessibility.getContrastTextColor(hex);
            contrastSum += window.Accessibility.getContrastRatio(hex, fontColor);
            checks++;
        });

        return { avgContrast: (contrastSum / checks).toFixed(1) };
    }

    let activeStatsCache = null;

    function renderActiveSide() {
        if(!window.PaletteState) return;
        const colors = window.PaletteState.colors.map(c => c.hex);
        document.getElementById('compare-active').innerHTML = drawPaletteRow(colors);
        activeStatsCache = analyzePalette(colors);
        document.getElementById('compare-active-stats').innerHTML = `
            Average Global Contrast: <strong>${activeStatsCache.avgContrast}:1</strong>
        `;
    }

    function renderTargetSide(colors) {
        document.getElementById('compare-target').innerHTML = drawPaletteRow(colors);
        const stats = analyzePalette(colors);
        document.getElementById('compare-target-stats').innerHTML = `
            Average Global Contrast: <strong>${stats.avgContrast}:1</strong>
        `;

        generateVerdict(activeStatsCache, stats);
    }

    function generateVerdict(activeStats, targetStats) {
        const verdictBox = document.getElementById('compare-verdict');
        const diff = (activeStats.avgContrast - targetStats.avgContrast).toFixed(1);
        
        if (diff > 0.5) {
             verdictBox.innerHTML = `🌟 The <strong>Current Active Palette</strong> has stronger overall text readability (+${diff} contrast ratio on average).`;
        } else if (diff < -0.5) {
             verdictBox.innerHTML = `💡 The <strong>Saved Palette</strong> has stronger overall text readability (${Math.abs(diff)} higher contrast ratio on average).`;
        } else {
             verdictBox.innerHTML = `⚖️ Both palettes are incredibly similar in terms of foundational contrast and structural usability. Trust your aesthetic judgment!`;
        }
    }

});
