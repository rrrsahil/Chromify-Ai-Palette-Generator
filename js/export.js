// export.js - Handle exporting palette to CSS, Tailwind, JSON, and PNG

document.addEventListener('DOMContentLoaded', () => {
    const btnExportCSS = document.getElementById('export-css');
    const btnExportJSON = document.getElementById('export-json');
    const btnExportPNG = document.getElementById('export-png');
    const btnExportTailwind = document.getElementById('export-tailwind');

    function getColors() {
        return window.PaletteState ? window.PaletteState.colors.map(c => c.hex) : [];
    }

    function showToast(message) {
        if (window.PaletteState) {
            window.PaletteState.showToast(message);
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

            if (window.PaletteState) {
                window.PaletteState.copyToClipboard(cssString, 'CSS variables copied to clipboard!');
            }
        });
    }

    if (btnExportTailwind) {
        btnExportTailwind.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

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
            if (window.PaletteState) {
                window.PaletteState.copyToClipboard(configString, 'Tailwind config copied to clipboard!');
            }
        });
    }

    if (btnExportJSON) {
        btnExportJSON.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

            const jsonString = JSON.stringify({ palette: colors }, null, 2);
            downloadFile(jsonString, 'chromify-palette.json', 'application/json');
            showToast('JSON file downloaded!');
        });
    }

    if (btnExportPNG) {
        btnExportPNG.addEventListener('click', () => {
            const colors = getColors();
            if (colors.length === 0) return;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            const width = 1000;
            const height = 500;
            const colorWidth = width / colors.length;

            canvas.width = width;
            canvas.height = height;

            colors.forEach((hex, i) => {
                ctx.fillStyle = hex;
                ctx.fillRect(i * colorWidth, 0, colorWidth, height);

                ctx.fillStyle = window.Accessibility ? window.Accessibility.getContrastTextColor(hex) : '#000000';
                ctx.font = 'bold 32px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(hex.toUpperCase(), (i * colorWidth) + (colorWidth / 2), height - 40);
            });

            const dataUrl = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = 'chromify-palette.png';
            a.click();

            showToast('PNG image downloaded!');
        });
    }
});
