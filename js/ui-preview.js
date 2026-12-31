// ui-preview.js - Real UI Preview Modal Logic

document.addEventListener('DOMContentLoaded', () => {
    const modalHTML = `
    <div id="ui-preview-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ui-preview-title" style="display: none;">
        <div class="modal-content fade-in-up">
            <div class="modal-header">
                <h3 id="ui-preview-title"><i class="fa-solid fa-desktop" aria-hidden="true"></i> Live UI Preview</h3>
                <button type="button" class="btn-icon btn-sm" id="close-preview" aria-label="Close UI Preview">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="modal-body" id="preview-sandbox">
                <nav class="preview-navbar">
                    <div class="preview-logo">Chromify.</div>
                    <div class="preview-links">
                        <span class="preview-link active">Home</span>
                        <span class="preview-link">Features</span>
                        <span class="preview-link">Pricing</span>
                    </div>
                    <button type="button" class="preview-btn-primary nav-btn">Sign Up</button>
                </nav>

                <div class="preview-hero">
                    <h1 class="preview-title">Build faster with balanced colors.</h1>
                    <p class="preview-text">Experience your active palette applied directly to real UI components.</p>
                    <div class="preview-actions">
                        <button type="button" class="preview-btn-primary">Get Started</button>
                        <button type="button" class="preview-btn-secondary">Documentation</button>
                    </div>
                </div>

                <div class="preview-grid">
                    <div class="preview-card">
                        <div class="preview-card-icon"><i class="fa-solid fa-bolt"></i></div>
                        <h4>Instant Harmony</h4>
                        <p class="preview-text">Components automatically inherit primary, surface, and accent tokens.</p>
                    </div>
                    <div class="preview-card">
                        <div class="preview-card-icon"><i class="fa-solid fa-universal-access"></i></div>
                        <h4>Accessible Contrast</h4>
                        <p class="preview-text">Text legibility and WCAG contrast ratios are calculated dynamically.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('ui-preview-modal');
    const closeBtn = document.getElementById('close-preview');
    const openBtn = document.getElementById('open-ui-preview');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            updatePreviewColors();
            modal.style.display = 'flex';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    function updatePreviewColors() {
        if (!window.PaletteState) return;
        const colors = window.PaletteState.colors.map(c => c.hex);

        const primary = colors[0];
        const secondary = colors[1];
        const accent = colors[2];
        const surface = colors[3];
        const bg = colors[4];
        const text = window.Accessibility ? window.Accessibility.getContrastTextColor(bg) : '#1F2937';
        const surfaceText = window.Accessibility ? window.Accessibility.getContrastTextColor(surface) : '#1F2937';
        const primaryText = window.Accessibility ? window.Accessibility.getContrastTextColor(primary) : '#FFFFFF';
        const secondaryText = window.Accessibility ? window.Accessibility.getContrastTextColor(secondary) : '#1F2937';

        const sandbox = document.getElementById('preview-sandbox');
        sandbox.style.setProperty('--pv-bg', bg);
        sandbox.style.setProperty('--pv-surface', surface);
        sandbox.style.setProperty('--pv-surface-text', surfaceText);
        sandbox.style.setProperty('--pv-primary', primary);
        sandbox.style.setProperty('--pv-secondary', secondary);
        sandbox.style.setProperty('--pv-secondary-text', secondaryText);
        sandbox.style.setProperty('--pv-accent', accent);
        sandbox.style.setProperty('--pv-text', text);
        sandbox.style.setProperty('--pv-primary-text', primaryText);
    }

    window.addEventListener('paletteChanged', () => {
        if (modal.style.display === 'flex') {
            updatePreviewColors();
        }
    });
});
