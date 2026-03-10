// export.js - Handle exporting palette to CSS, JSON, PNG

document.addEventListener('DOMContentLoaded', () => {
    
    const btnExportCSS = document.getElementById('export-css');
    const btnExportJSON = document.getElementById('export-json');
    const btnExportPNG = document.getElementById('export-png');
    const btnExportTailwind = document.getElementById('export-tailwind');

    function getColors() {
        if (window.PaletteState) {
            return window.PaletteState.colors.map(c => c.hex);
        }
        return [];
    }

    function showToast(message) {
        const toast = document.getElementById('toast');
        if(toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }
    }

    function downloadFile(content, fileName, contentType) {
        const a = document.createElement('a');
        const file = new Blob([content], { type: contentType });
        a.href = URL.createObjectURL(file);
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(a.href);
    }

    if (btnExportCSS) {
        btnExportCSS.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;
            
            let cssString = ':root {\n';
            colors.forEach((hex, i) => {
                cssString += `  --color-${i + 1}: ${hex};\n`;
            });
            cssString += '}\n';

            // To Clipboard
            navigator.clipboard.writeText(cssString).then(() => {
                showToast('CSS Export Copied to Clipboard!');
            });
        });
    }

    if (btnExportTailwind) {
        btnExportTailwind.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

            // Generate Tailwind Theme format mapping to standard keys roughly
            const configString = `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "${colors[0]}",
        secondary: "${colors[1]}",
        accent: "${colors[2]}",
        surface: "${colors[3]}",
        background: "${colors[4]}"
      }
    }
  }
}`;
            navigator.clipboard.writeText(configString).then(() => {
                showToast('Tailwind Config Copied!');
            });
        });
    }

    if (btnExportJSON) {
        btnExportJSON.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

            const jsonObject = { palette: colors };
            const jsonString = JSON.stringify(jsonObject, null, 2);

            downloadFile(jsonString, 'chromify-palette.json', 'application/json');
            showToast('JSON Export Downloaded!');
        });
    }

    if (btnExportPNG) {
        btnExportPNG.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

            // Use Canvas API to draw current colors
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Standard dimensions
            const width = 1000;
            const height = 500;
            const colorWidth = width / colors.length;
            
            canvas.width = width;
            canvas.height = height;

            colors.forEach((hex, i) => {
                ctx.fillStyle = hex;
                ctx.fillRect(i * colorWidth, 0, colorWidth, height);
                
                // Optional: Draw hex text on canvas
                ctx.fillStyle = window.Accessibility ? window.Accessibility.getContrastTextColor(hex) : '#000';
                ctx.font = 'bold 32px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(hex.toUpperCase(), (i * colorWidth) + (colorWidth / 2), height - 40);
            });

            // Convert canvas to data URL and download
            const dataUrl = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = 'chromify-palette.png';
            a.click();
            
            showToast('PNG Export Downloaded!');
        });
    }

});
