// accessibility.js - Contrast and luminance calculation utilities

/**
 * Normalize a 3-digit or 6-digit hex color string to 6-digit uppercase format without '#'
 * @param {string} hexCode - Hex color code
 * @returns {string} 6-character hex string or '000000' if invalid
 */
function normalizeHex(hexCode) {
    if (!hexCode || typeof hexCode !== 'string') return '000000';
    let clean = hexCode.trim().replace('#', '');
    if (/^[0-9A-Fa-f]{3}$/.test(clean)) {
        clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9A-Fa-f]{6}$/.test(clean)) {
        return '000000';
    }
    return clean.toUpperCase();
}

/**
 * Calculate the relative luminance of an RGB color
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {number} Luminance value
 */
function getLuminance(r, g, b) {
    const a = [r, g, b].map(function (v) {
        v /= 255;
        return v <= 0.03928
            ? v / 12.92
            : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

/**
 * Determine best text color (dark slate or white) based on background hex
 * @param {string} hexCode - Hex color code
 * @returns {string} '#1F2937' or '#FFFFFF'
 */
function getContrastTextColor(hexCode) {
    const clean = normalizeHex(hexCode);
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);

    const luminance = getLuminance(r, g, b);
    return luminance > 0.179 ? '#1F2937' : '#FFFFFF';
}

/**
 * Calculate WCAG contrast ratio between two hex colors
 * @param {string} hex1
 * @param {string} hex2
 * @returns {number} Contrast ratio
 */
function getContrastRatio(hex1, hex2) {
    const getRGB = (hex) => {
        const clean = normalizeHex(hex);
        return [
            parseInt(clean.substring(0, 2), 16),
            parseInt(clean.substring(2, 4), 16),
            parseInt(clean.substring(4, 6), 16)
        ];
    };

    const lum1 = getLuminance(...getRGB(hex1));
    const lum2 = getLuminance(...getRGB(hex2));

    const lightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);

    return (lightest + 0.05) / (darkest + 0.05);
}

window.Accessibility = {
    normalizeHex,
    getContrastTextColor,
    getContrastRatio
};
