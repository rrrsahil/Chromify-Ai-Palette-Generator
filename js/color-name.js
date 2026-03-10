// color-name.js - Local dataset and algorithms for Color Name detection

const ColorNameEngine = {
    // A dataset of highly recognizable color names to avoid hitting external APIs
    // Using a curated list of web colors and common named colors
    colorList: [
        { name: "Black", hex: "#000000", rgb: [0, 0, 0] },
        { name: "Navy Blue", hex: "#000080", rgb: [0, 0, 128] },
        { name: "Dark Blue", hex: "#00008B", rgb: [0, 0, 139] },
        { name: "Medium Blue", hex: "#0000CD", rgb: [0, 0, 205] },
        { name: "Blue", hex: "#0000FF", rgb: [0, 0, 255] },
        { name: "Dark Green", hex: "#006400", rgb: [0, 100, 0] },
        { name: "Green", hex: "#008000", rgb: [0, 128, 0] },
        { name: "Teal", hex: "#008080", rgb: [0, 128, 128] },
        { name: "Dark Cyan", hex: "#008B8B", rgb: [0, 139, 139] },
        { name: "Deep Sky Blue", hex: "#00BFFF", rgb: [0, 191, 255] },
        { name: "Dark Turquoise", hex: "#00CED1", rgb: [0, 206, 209] },
        { name: "Medium Spring Green", hex: "#00FA9A", rgb: [0, 250, 154] },
        { name: "Lime", hex: "#00FF00", rgb: [0, 255, 0] },
        { name: "Spring Green", hex: "#00FF7F", rgb: [0, 255, 127] },
        { name: "Aqua", hex: "#00FFFF", rgb: [0, 255, 255] },
        { name: "Cyan", hex: "#00FFFF", rgb: [0, 255, 255] },
        { name: "Midnight Blue", hex: "#191970", rgb: [25, 25, 112] },
        { name: "Dodger Blue", hex: "#1E90FF", rgb: [30, 144, 255] },
        { name: "Forest Green", hex: "#228B22", rgb: [34, 139, 34] },
        { name: "Sea Green", hex: "#2E8B57", rgb: [46, 139, 87] },
        { name: "Dark Slate Gray", hex: "#2F4F4F", rgb: [47, 79, 79] },
        { name: "Lime Green", hex: "#32CD32", rgb: [50, 205, 50] },
        { name: "Medium Sea Green", hex: "#3CB371", rgb: [60, 179, 113] },
        { name: "Turquoise", hex: "#40E0D0", rgb: [64, 224, 208] },
        { name: "Royal Blue", hex: "#4169E1", rgb: [65, 105, 225] },
        { name: "Steel Blue", hex: "#4682B4", rgb: [70, 130, 180] },
        { name: "Dark Slate Blue", hex: "#483D8B", rgb: [72, 61, 139] },
        { name: "Medium Turquoise", hex: "#48D1CC", rgb: [72, 209, 204] },
        { name: "Indigo", hex: "#4B0082", rgb: [75, 0, 130] },
        { name: "Dark Olive Green", hex: "#556B2F", rgb: [85, 107, 47] },
        { name: "Cadet Blue", hex: "#5F9EA0", rgb: [95, 158, 160] },
        { name: "Cornflower Blue", hex: "#6495ED", rgb: [100, 149, 237] },
        { name: "Medium Aqua Marine", hex: "#66CDAA", rgb: [102, 205, 170] },
        { name: "Dim Gray", hex: "#696969", rgb: [105, 105, 105] },
        { name: "Slate Blue", hex: "#6A5ACD", rgb: [106, 90, 205] },
        { name: "Olive Drab", hex: "#6B8E23", rgb: [107, 142, 35] },
        { name: "Slate Gray", hex: "#708090", rgb: [112, 128, 144] },
        { name: "Light Slate Gray", hex: "#778899", rgb: [119, 136, 153] },
        { name: "Medium Slate Blue", hex: "#7B68EE", rgb: [123, 104, 238] },
        { name: "Lawn Green", hex: "#7CFC00", rgb: [124, 252, 0] },
        { name: "Chartreuse", hex: "#7FFF00", rgb: [127, 255, 0] },
        { name: "Aquamarine", hex: "#7FFFD4", rgb: [127, 255, 212] },
        { name: "Maroon", hex: "#800000", rgb: [128, 0, 0] },
        { name: "Purple", hex: "#800080", rgb: [128, 0, 128] },
        { name: "Olive", hex: "#808000", rgb: [128, 128, 0] },
        { name: "Gray", hex: "#808080", rgb: [128, 128, 128] },
        { name: "Sky Blue", hex: "#87CEEB", rgb: [135, 206, 235] },
        { name: "Light Sky Blue", hex: "#87CEFA", rgb: [135, 206, 250] },
        { name: "Blue Violet", hex: "#8A2BE2", rgb: [138, 43, 226] },
        { name: "Dark Red", hex: "#8B0000", rgb: [139, 0, 0] },
        { name: "Dark Magenta", hex: "#8B008B", rgb: [139, 0, 139] },
        { name: "Saddle Brown", hex: "#8B4513", rgb: [139, 69, 19] },
        { name: "Dark Sea Green", hex: "#8FBC8F", rgb: [143, 188, 143] },
        { name: "Light Green", hex: "#90EE90", rgb: [144, 238, 144] },
        { name: "Medium Purple", hex: "#9370DB", rgb: [147, 112, 219] },
        { name: "Dark Violet", hex: "#9400D3", rgb: [148, 0, 211] },
        { name: "Pale Green", hex: "#98FB98", rgb: [152, 251, 152] },
        { name: "Dark Orchid", hex: "#9932CC", rgb: [153, 50, 204] },
        { name: "Yellow Green", hex: "#9ACD32", rgb: [154, 205, 50] },
        { name: "Sienna", hex: "#A0522D", rgb: [160, 82, 45] },
        { name: "Brown", hex: "#A52A2A", rgb: [165, 42, 42] },
        { name: "Dark Gray", hex: "#A9A9A9", rgb: [169, 169, 169] },
        { name: "Light Blue", hex: "#ADD8E6", rgb: [173, 216, 230] },
        { name: "Green Yellow", hex: "#ADFF2F", rgb: [173, 255, 47] },
        { name: "Pale Turquoise", hex: "#AFEEEE", rgb: [175, 238, 238] },
        { name: "Light Steel Blue", hex: "#B0C4DE", rgb: [176, 196, 222] },
        { name: "Powder Blue", hex: "#B0E0E6", rgb: [176, 224, 230] },
        { name: "Fire Brick", hex: "#B22222", rgb: [178, 34, 34] },
        { name: "Dark Golden Rod", hex: "#B8860B", rgb: [184, 134, 11] },
        { name: "Medium Orchid", hex: "#BA55D3", rgb: [186, 85, 211] },
        { name: "Rosy Brown", hex: "#BC8F8F", rgb: [188, 143, 143] },
        { name: "Dark Khaki", hex: "#BDB76B", rgb: [189, 183, 107] },
        { name: "Silver", hex: "#C0C0C0", rgb: [192, 192, 192] },
        { name: "Medium Violet Red", hex: "#C71585", rgb: [199, 21, 133] },
        { name: "Indian Red", hex: "#CD5C5C", rgb: [205, 92, 92] },
        { name: "Peru", hex: "#CD853F", rgb: [205, 133, 63] },
        { name: "Chocolate", hex: "#D2691E", rgb: [210, 105, 30] },
        { name: "Tan", hex: "#D2B48C", rgb: [210, 180, 140] },
        { name: "Light Gray", hex: "#D3D3D3", rgb: [211, 211, 211] },
        { name: "Thistle", hex: "#D8BFD8", rgb: [216, 191, 216] },
        { name: "Orchid", hex: "#DA70D6", rgb: [218, 112, 214] },
        { name: "Golden Rod", hex: "#DAA520", rgb: [218, 165, 32] },
        { name: "Pale Violet Red", hex: "#DB7093", rgb: [219, 112, 147] },
        { name: "Crimson", hex: "#DC143C", rgb: [220, 20, 60] },
        { name: "Gainsboro", hex: "#DCDCDC", rgb: [220, 220, 220] },
        { name: "Plum", hex: "#DDA0DD", rgb: [221, 160, 221] },
        { name: "Burly Wood", hex: "#DEB887", rgb: [222, 184, 135] },
        { name: "Light Cyan", hex: "#E0FFFF", rgb: [224, 255, 255] },
        { name: "Lavender", hex: "#E6E6FA", rgb: [230, 230, 250] },
        { name: "Dark Salmon", hex: "#E9967A", rgb: [233, 150, 122] },
        { name: "Violet", hex: "#EE82EE", rgb: [238, 130, 238] },
        { name: "Pale Golden Rod", hex: "#EEE8AA", rgb: [238, 232, 170] },
        { name: "Light Coral", hex: "#F08080", rgb: [240, 128, 128] },
        { name: "Khaki", hex: "#F0E68C", rgb: [240, 230, 140] },
        { name: "Alice Blue", hex: "#F0F8FF", rgb: [240, 248, 255] },
        { name: "Honey Dew", hex: "#F0FFF0", rgb: [240, 255, 240] },
        { name: "Azure", hex: "#F0FFFF", rgb: [240, 255, 255] },
        { name: "Sandy Brown", hex: "#F4A460", rgb: [244, 164, 96] },
        { name: "Wheat", hex: "#F5DEB3", rgb: [245, 222, 179] },
        { name: "Beige", hex: "#F5F5DC", rgb: [245, 245, 220] },
        { name: "White Smoke", hex: "#F5F5F5", rgb: [245, 245, 245] },
        { name: "Mint Cream", hex: "#F5FFFA", rgb: [245, 255, 250] },
        { name: "Ghost White", hex: "#F8F8FF", rgb: [248, 248, 255] },
        { name: "Salmon", hex: "#FA8072", rgb: [250, 128, 114] },
        { name: "Antique White", hex: "#FAEBD7", rgb: [250, 235, 215] },
        { name: "Linen", hex: "#FAF0E6", rgb: [250, 240, 230] },
        { name: "Light Golden Rod Yellow", hex: "#FAFAD2", rgb: [250, 250, 210] },
        { name: "Old Lace", hex: "#FDF5E6", rgb: [253, 245, 230] },
        { name: "Red", hex: "#FF0000", rgb: [255, 0, 0] },
        { name: "Fuchsia", hex: "#FF00FF", rgb: [255, 0, 255] },
        { name: "Magenta", hex: "#FF00FF", rgb: [255, 0, 255] },
        { name: "Deep Pink", hex: "#FF1493", rgb: [255, 20, 147] },
        { name: "Orange Red", hex: "#FF4500", rgb: [255, 69, 0] },
        { name: "Tomato", hex: "#FF6347", rgb: [255, 99, 71] },
        { name: "Hot Pink", hex: "#FF69B4", rgb: [255, 105, 180] },
        { name: "Coral", hex: "#FF7F50", rgb: [255, 127, 80] },
        { name: "Dark Orange", hex: "#FF8C00", rgb: [255, 140, 0] },
        { name: "Light Salmon", hex: "#FFA07A", rgb: [255, 160, 122] },
        { name: "Orange", hex: "#FFA500", rgb: [255, 165, 0] },
        { name: "Light Pink", hex: "#FFB6C1", rgb: [255, 182, 193] },
        { name: "Pink", hex: "#FFC0CB", rgb: [255, 192, 203] },
        { name: "Gold", hex: "#FFD700", rgb: [255, 215, 0] },
        { name: "Peach Puff", hex: "#FFDAB9", rgb: [255, 218, 185] },
        { name: "Navajo White", hex: "#FFDEAD", rgb: [255, 222, 173] },
        { name: "Moccasin", hex: "#FFE4B5", rgb: [255, 228, 181] },
        { name: "Bisque", hex: "#FFE4C4", rgb: [255, 228, 196] },
        { name: "Misty Rose", hex: "#FFE4E1", rgb: [255, 228, 225] },
        { name: "Blanched Almond", hex: "#FFEBCD", rgb: [255, 235, 205] },
        { name: "Papaya Whip", hex: "#FFEFD5", rgb: [255, 239, 213] },
        { name: "Lavender Blush", hex: "#FFF0F5", rgb: [255, 240, 245] },
        { name: "Sea Shell", hex: "#FFF5EE", rgb: [255, 245, 238] },
        { name: "Cornsilk", hex: "#FFF8DC", rgb: [255, 248, 220] },
        { name: "Lemon Chiffon", hex: "#FFFACD", rgb: [255, 250, 205] },
        { name: "Floral White", hex: "#FFFAF0", rgb: [255, 250, 240] },
        { name: "Snow", hex: "#FFFAFA", rgb: [255, 250, 250] },
        { name: "Yellow", hex: "#FFFF00", rgb: [255, 255, 0] },
        { name: "Light Yellow", hex: "#FFFFE0", rgb: [255, 255, 224] },
        { name: "Ivory", hex: "#FFFFF0", rgb: [255, 255, 240] },
        { name: "White", hex: "#FFFFFF", rgb: [255, 255, 255] },
        
        // Some expanded common names
        { name: "Emerald Green", hex: "#22C55E", rgb: [34, 197, 94] },
        { name: "Golden Yellow", hex: "#FED415", rgb: [254, 212, 21] },
        { name: "Royal Blue", hex: "#2563EB", rgb: [37, 99, 235] },
        { name: "Cyberpunk Pink", hex: "#FF007F", rgb: [255, 0, 127] },
        { name: "Sunset Orange", hex: "#FF4F00", rgb: [255, 79, 0] },
        { name: "Ocean Blue", hex: "#006994", rgb: [0, 105, 148] }
    ],

    // Cache to prevent re-calculating the same hex
    cache: {},

    hexToRgb(hex) {
        // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
        const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
        hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
      
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16)
        ] : [0,0,0];
    },

    // Calculate Euclidean distance in RGB space to find the closest matching color name
    getClosestColorName(hexInput) {
        if (!hexInput) return "Unknown";
        
        hexInput = hexInput.toUpperCase();
        if (this.cache[hexInput]) {
            return this.cache[hexInput];
        }

        const inputRgb = this.hexToRgb(hexInput);
        let minDistance = Infinity;
        let closestName = "Unknown";

        for (let i = 0; i < this.colorList.length; i++) {
            const color = this.colorList[i];
            
            // Euclidean distance in RGB
            const rDiff = inputRgb[0] - color.rgb[0];
            const gDiff = inputRgb[1] - color.rgb[1];
            const bDiff = inputRgb[2] - color.rgb[2];
            
            // Weighted distance (human eye is more sensitive to green, less to blue)
            const distance = Math.sqrt(
                (rDiff * rDiff * 0.3) + 
                (gDiff * gDiff * 0.59) + 
                (bDiff * bDiff * 0.11)
            );

            if (distance < minDistance) {
                minDistance = distance;
                closestName = color.name;
            }
        }

        this.cache[hexInput] = closestName;
        return closestName;
    }
};

window.ColorNameEngine = ColorNameEngine;
