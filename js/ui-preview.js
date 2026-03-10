// ui-preview.js - Real UI Preview Modal Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // Inject Modal HTML into body if not exists
    const modalHTML = `
    <div id="ui-preview-modal" class="modal-overlay" style="display: none;">
        <div class="modal-content fade-in-up">
            <div class="modal-header">
                <h3>Real UI Preview</h3>
                <button class="btn-icon btn-sm" id="close-preview">×</button>
            </div>
            <div class="modal-body" id="preview-sandbox">
                <!-- Sandbox UI -->
                <nav class="preview-navbar">
                    <div class="preview-logo">Brand.</div>
                    <div class="preview-links">
                        <span class="preview-link active">Home</span>
                        <span class="preview-link">Features</span>
                        <span class="preview-link">Pricing</span>
                    </div>
                    <button class="preview-btn-primary nav-btn">Sign Up</button>
                </nav>

                <div class="preview-hero">
                    <h1 class="preview-title">Build faster with beautiful colors.</h1>
                    <p class="preview-text">Experience this palette applied directly to web components.</p>
                    <div class="preview-actions">
                        <button class="preview-btn-primary">Get Started</button>
                        <button class="preview-btn-secondary">Documentation</button>
                    </div>
                </div>

                <div class="preview-grid">
                    <div class="preview-card">
                        <div class="preview-card-icon">✧</div>
                        <h4>Feature One</h4>
                        <p class="preview-text">Components automatically inherit colors securely.</p>
                    </div>
                    <div class="preview-card">
                        <div class="preview-card-icon">✦</div>
                        <h4>Feature Two</h4>
                        <p class="preview-text">Soft shadows and contrast ratios are handled natively.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('ui-preview-modal');
    const closeBtn = document.getElementById('close-preview');
    const openBtn = document.getElementById('open-ui-preview'); // Expected to exist in updated index.html

    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if(openBtn) {
        openBtn.addEventListener('click', () => {
            updatePreviewColors();
            modal.style.display = 'flex';
        });
    }

    // Close on background click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    function updatePreviewColors() {
        if (!window.PaletteState) return;
        const colors = window.PaletteState.colors.map(c => c.hex);
        
        // Define roles based on index (assuming 5 colors generated)
        const primary = colors[0];
        const secondary = colors[1];
        const accent = colors[2];
        const bg = colors[4]; // Usually lightest or darkest depending on palette
        const surface = colors[3];
        const text = window.Accessibility ? window.Accessibility.getContrastTextColor(bg) : '#111';

        const sandbox = document.getElementById('preview-sandbox');
        
        sandbox.style.setProperty('--pv-bg', bg);
        sandbox.style.setProperty('--pv-surface', surface);
        sandbox.style.setProperty('--pv-primary', primary);
        sandbox.style.setProperty('--pv-secondary', secondary);
        sandbox.style.setProperty('--pv-accent', accent);
        sandbox.style.setProperty('--pv-text', text);
        
        const primaryText = window.Accessibility ? window.Accessibility.getContrastTextColor(primary) : '#fff';
        sandbox.style.setProperty('--pv-primary-text', primaryText);
    }

    // Listen to changes globally
    window.addEventListener('paletteChanged', () => {
        if (modal.style.display === 'flex') {
            updatePreviewColors();
        }
    });
});
