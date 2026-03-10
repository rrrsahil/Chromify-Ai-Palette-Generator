// gradient.js - Handle gradient preview and generation

document.addEventListener('DOMContentLoaded', () => {
    const preview = document.getElementById('gradient-preview');
    const btnLinear = document.getElementById('grad-linear');
    const btnRadial = document.getElementById('grad-radial');
    const btnCopy = document.getElementById('copy-grad');
    
    let currentType = 'linear'; // 'linear' or 'radial'
    let currentCSS = '';

    function updateGradient(colors) {
        if (!preview) return;
        
        let bgStyle = '';
        if (currentType === 'linear') {
            bgStyle = `linear-gradient(135deg, ${colors.join(', ')})`;
        } else {
            bgStyle = `radial-gradient(circle, ${colors.join(', ')})`;
        }
        
        preview.style.background = bgStyle;
        preview.style.backgroundSize = '200% 200%';
        currentCSS = `background: ${bgStyle};`;
    }

    // Listen to palette changes to automatically update gradient
    window.addEventListener('paletteChanged', (e) => {
        const colors = e.detail.colors;
        updateGradient(colors);
    });

    // Toggle gradient type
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

    // Copy CSS
    if (btnCopy) {
        btnCopy.addEventListener('click', () => {
            if (currentCSS) {
                navigator.clipboard.writeText(currentCSS).then(() => {
                    const toast = document.getElementById('toast');
                    toast.textContent = `Gradient CSS Copied!`;
                    toast.classList.add('show');
                    setTimeout(() => toast.classList.remove('show'), 2000);
                });
            }
        });
    }
    
    // Initial setup if PaletteState exists already
    if(window.PaletteState && window.PaletteState.colors) {
        updateGradient(window.PaletteState.colors.map(c => c.hex));
    }
});
