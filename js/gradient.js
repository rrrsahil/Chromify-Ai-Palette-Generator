// gradient.js - Handle gradient preview and generation

document.addEventListener('DOMContentLoaded', () => {
    const preview = document.getElementById('gradient-preview');
    const btnLinear = document.getElementById('grad-linear');
    const btnRadial = document.getElementById('grad-radial');
    const btnCopy = document.getElementById('copy-grad');

    let currentType = 'linear';
    let currentCSS = '';

    function updateGradient(colors) {
        if (!preview || !colors || colors.length === 0) return;

        const bgStyle = currentType === 'linear'
            ? `linear-gradient(135deg, ${colors.join(', ')})`
            : `radial-gradient(circle, ${colors.join(', ')})`;

        preview.style.background = bgStyle;
        preview.style.backgroundSize = '200% 200%';
        currentCSS = `background: ${bgStyle};`;
    }

    window.addEventListener('paletteChanged', (e) => {
        updateGradient(e.detail.colors);
    });

    if (btnLinear && btnRadial) {
        btnLinear.classList.add('active');

        btnLinear.addEventListener('click', () => {
            currentType = 'linear';
            btnLinear.classList.add('active');
            btnRadial.classList.remove('active');
            if (window.PaletteState) {
                updateGradient(window.PaletteState.colors.map(c => c.hex));
            }
        });

        btnRadial.addEventListener('click', () => {
            currentType = 'radial';
            btnRadial.classList.add('active');
            btnLinear.classList.remove('active');
            if (window.PaletteState) {
                updateGradient(window.PaletteState.colors.map(c => c.hex));
            }
        });
    }

    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            if (!currentCSS) return;
            if (window.PaletteState) {
                window.PaletteState.copyToClipboard(currentCSS, 'Gradient CSS copied!');
            }
        });
    }

    if (window.PaletteState && window.PaletteState.colors) {
        updateGradient(window.PaletteState.colors.map(c => c.hex));
    }
});
