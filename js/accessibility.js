// accessibility.js - Contrast and Luminance calculation

/**
 * Calculate the relative luminance of a color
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
 * Determine best text color (black or white) based on background hex
 * @param {string} hexCode - Hex color code
 * @returns {string} '#000000' or '#FFFFFF'
 */
function getContrastTextColor(hexCode) {
    // Remove # if present
    hexCode = hexCode.replace('#', '');
    
    // Convert to RGB
    const r = parseInt(hexCode.substr(0, 2), 16);
    const g = parseInt(hexCode.substr(2, 2), 16);
    const b = parseInt(hexCode.substr(4, 2), 16);
    
    // Get luminance
    const luminance = getLuminance(r, g, b);
    
    // Return white for dark colors, black for light colors
    return luminance > 0.179 ? '#1F2937' : '#FFFFFF';
}

/**
 * Calculate Contrast Ratio between two hex colors
 * @param {string} hex1 
 * @param {string} hex2 
 * @returns {number} Ratio
 */
function getContrastRatio(hex1, hex2) {
    const getRGB = (hex) => {
        hex = hex.replace('#', '');
        return [
            parseInt(hex.substr(0, 2), 16),
            parseInt(hex.substr(2, 2), 16),
            parseInt(hex.substr(4, 2), 16)
        ];
    };
    
    const lum1 = getLuminance(...getRGB(hex1));
    const lum2 = getLuminance(...getRGB(hex2));
    
    const lightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    
    return (lightest + 0.05) / (darkest + 0.05);
}

// Export functions to global scope
window.Accessibility = {
    getContrastTextColor,
    getContrastRatio
};
