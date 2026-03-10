// harmony.js - AI Color Harmony and Keyword Generation Engine

const HarmonyEngine = {
    // Helper: HEX to HSL
    hexToHsl(hex) {
        let r = 0, g = 0, b = 0;
        if (hex.length === 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else if (hex.length === 7) {
            r = parseInt(hex.substring(1, 3), 16);
            g = parseInt(hex.substring(3, 5), 16);
            b = parseInt(hex.substring(5, 7), 16);
        }
        r /= 255; g /= 255; b /= 255;
        let cmin = Math.min(r,g,b), cmax = Math.max(r,g,b), delta = cmax - cmin, h = 0, s = 0, l = 0;

        if (delta == 0) h = 0;
        else if (cmax == r) h = ((g - b) / delta) % 6;
        else if (cmax == g) h = (b - r) / delta + 2;
        else h = (r - g) / delta + 4;
        h = Math.round(h * 60);
        if (h < 0) h += 360;
        l = (cmax + cmin) / 2;
        s = delta == 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
        s = +(s * 100).toFixed(1);
        l = +(l * 100).toFixed(1);
        return [h, s, l];
    },

    // Helper: HSL to HEX
    hslToHex(h, s, l) {
        s /= 100; l /= 100;
        let c = (1 - Math.abs(2 * l - 1)) * s,
            x = c * (1 - Math.abs((h / 60) % 2 - 1)),
            m = l - c/2, r = 0, g = 0, b = 0;
        if (0 <= h && h < 60) { r = c; g = x; b = 0; }
        else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
        else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
        else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
        else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
        else if (300 <= h && h < 360) { r = c; g = 0; b = x; }
        r = Math.round((r + m) * 255).toString(16).padStart(2, '0');
        g = Math.round((g + m) * 255).toString(16).padStart(2, '0');
        b = Math.round((b + m) * 255).toString(16).padStart(2, '0');
        return `#${r}${g}${b}`.toUpperCase();
    },

    clamp(val, min, max) {
        return Math.min(Math.max(val, min), max);
    },

    generateFromBase(hex, type) {
        const [h, s, l] = this.hexToHsl(hex);
        let palette = [hex];

        switch(type) {
            case 'complementary':
                palette.push(this.hslToHex((h + 180) % 360, s, l));
                palette.push(this.hslToHex(h, s, this.clamp(l - 20, 10, 90)));
                palette.push(this.hslToHex((h + 180) % 360, s, this.clamp(l + 20, 10, 90)));
                palette.push(this.hslToHex(h, this.clamp(s - 30, 10, 100), l));
                break;
            case 'analogous':
                palette.push(this.hslToHex((h + 30) % 360, s, l));
                palette.push(this.hslToHex((h + 60) % 360, s, l));
                palette.push(this.hslToHex((h + 330) % 360, s, l));
                palette.push(this.hslToHex((h + 300) % 360, s, l));
                break;
            case 'triadic':
                palette.push(this.hslToHex((h + 120) % 360, s, l));
                palette.push(this.hslToHex((h + 240) % 360, s, l));
                palette.push(this.hslToHex(h, s, this.clamp(l - 20, 10, 90)));
                palette.push(this.hslToHex((h + 120) % 360, s, this.clamp(l + 20, 10, 90)));
                break;
            case 'split-complementary':
                palette.push(this.hslToHex((h + 150) % 360, s, l));
                palette.push(this.hslToHex((h + 210) % 360, s, l));
                palette.push(this.hslToHex(h, s, this.clamp(l - 15, 10, 90)));
                palette.push(this.hslToHex((h + 150) % 360, s, this.clamp(l + 15, 10, 90)));
                break;
            case 'tetradic':
                palette.push(this.hslToHex((h + 90) % 360, s, l));
                palette.push(this.hslToHex((h + 180) % 360, s, l));
                palette.push(this.hslToHex((h + 270) % 360, s, l));
                palette.push(this.hslToHex(h, s, this.clamp(l - 20, 10, 90)));
                break;
            case 'monochromatic':
                palette.push(this.hslToHex(h, s, this.clamp(l - 30, 5, 95)));
                palette.push(this.hslToHex(h, s, this.clamp(l - 15, 5, 95)));
                palette.push(this.hslToHex(h, s, this.clamp(l + 15, 5, 95)));
                palette.push(this.hslToHex(h, s, this.clamp(l + 30, 5, 95)));
                break;
            default: // Random fallback
                for(let i=1; i<5; i++){
                    palette.push(this.hslToHex(Math.floor(Math.random()*360), s, l));
                }
        }
        return palette;
    },

    // Keyword mappings
    generateFromKeyword(keyword) {
        const kbd = keyword.toLowerCase().trim();
        const dictionaries = {
            'ocean': ['#023e8a', '#0077b6', '#0096c7', '#48cae4', '#90e0ef'],
            'sunset': ['#FF6B6B', '#FFA94D', '#FFD43B', '#FF922B', '#FF8787'],
            'forest': ['#1B4332', '#2D6A4F', '#40916C', '#52B788', '#74C69D'],
            'cyberpunk': ['#F72585', '#B5179E', '#7209B7', '#4361EE', '#4CC9F0'],
            'nature': ['#606C38', '#283618', '#FEFAE0', '#DDA15E', '#BC6C25']
        };
        
        if (dictionaries[kbd]) {
            return dictionaries[kbd];
        }
        
        // If not found, hash the string and use as a seed for a base color
        let hash = 0;
        for (let i = 0; i < kbd.length; i++) {
            hash = kbd.charCodeAt(i) + ((hash << 5) - hash);
        }
        const h = Math.abs(hash) % 360;
        return this.generateFromBase(this.hslToHex(h, 70, 50), 'analogous');
    }
};

window.HarmonyEngine = HarmonyEngine;
