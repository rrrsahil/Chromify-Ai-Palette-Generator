// js/color-mapper.js - Exact predefined theme arrays and color family mappings

const ColorMapper = {
    // Exact arrays for specific theme names
    themes: {
        "coffee shop": ["#6F4E37", "#8B5E3C", "#C4A484", "#E6CCB2", "#F5E6D3"],
        "desert sunset": ["#2D1B2E", "#B43E8F", "#EA515F", "#FE7B4B", "#FDC168"],
        "retro 80s": ["#FF00FF", "#00FFFF", "#FFFF00", "#FF0000", "#0000FF"],
        "neon cyberpunk": ["#00FF41", "#0D0208", "#008F11", "#FF007F", "#780016"],
        "autumn forest": ["#5C2C16", "#9C4A1A", "#D97B29", "#E6B835", "#3E5724"],
        "dark mode ui": ["#121212", "#1E1E1E", "#2C2C2C", "#383838", "#505050"],
        "ocean": ["#023E8A", "#0077B6", "#0096C7", "#48CAE4", "#90E0EF"],
        "sunset": ["#FF5722", "#FF7043", "#FF8A65", "#FFAB91", "#FBE9E7"],
        "forest": ["#143601", "#1A4301", "#245501", "#538D22", "#73A942"],
        "galaxy": ["#0B3D91", "#1E2761", "#408EC6", "#7A2048", "#1E1E24"],
        "mint": ["#98FF98", "#A2FF9F", "#BCFFB5", "#D3FFCC", "#E7FFE3"],
        "lavender": ["#E6E6FA", "#D8BFD8", "#DDA0DD", "#EE82EE", "#FF00FF"],
        "peach": ["#FFE5B4", "#FFDAB9", "#FFCBA4", "#FFB347", "#FFA07A"]
    },

    // Base hex roots for generic color family generation
    colorFamilies: {
        "red": "#EF4444",
        "blue": "#3B82F6",
        "green": "#22C55E",
        "purple": "#A855F7",
        "orange": "#F97316",
        "pink": "#EC4899",
        "yellow": "#EAB308",
        "teal": "#14B8A6",
        "cyan": "#06B6D4",
        "gray": "#6B7280",
        "slate": "#64748B",
        "brown": "#A16207"
    },

    // Maps synonyms/approximations to exact theme or family keys
    synonyms: {
        "cafe": "coffee shop",
        "coffee": "coffee shop",
        "cyber": "neon cyberpunk",
        "cyberpunk": "neon cyberpunk",
        "synthwave": "retro 80s",
        "retro": "retro 80s",
        "fall": "autumn forest",
        "sea": "ocean",
        "water": "ocean",
        "beach": "ocean",
        "woods": "forest",
        "nature": "green",
        "space": "galaxy",
        "night": "dark mode ui",
        "dark": "dark mode ui"
    },

    // Pre-calculated keyword array for autocomplete UI
    getAllKeywords() {
        return [
            ...Object.keys(this.themes),
            ...Object.keys(this.colorFamilies),
            ...Object.keys(this.synonyms)
        ];
    }
};

window.ColorMapper = ColorMapper;
