// js/theme-generator.js - Executes theme-based parsing and contextual routing

const ThemeGenerator = {
    // Parses user input, detects context, and formats the output
    generateTheme(input, mode = 'random') {
        if (!input || !window.ColorMapper) return null;

        input = input.toLowerCase().trim();
        let recognizedThemeName = '';
        let newPalette = [];
        let isFallback = false;
        const harmonyMode = mode && mode !== 'random' ? mode : 'analogous';

        // 1. Direct Theme Match
        if (window.ColorMapper.themes[input]) {
            recognizedThemeName = input;
            newPalette = [...window.ColorMapper.themes[input]];
        }
        // 2. Direct Color Family Match (e.g. 'green' -> generate harmony shades)
        else if (window.ColorMapper.colorFamilies[input]) {
            recognizedThemeName = input;
            const baseHex = window.ColorMapper.colorFamilies[input];
            if (window.HarmonyEngine) {
                newPalette = window.HarmonyEngine.generateFromBase(baseHex, harmonyMode);
            }
        }
        // 3. Synonym Match (e.g. 'cafe' -> 'coffee shop', 'nature' -> 'green' family)
        else if (window.ColorMapper.synonyms[input]) {
            const mappedKey = window.ColorMapper.synonyms[input];
            recognizedThemeName = mappedKey;

            if (window.ColorMapper.themes[mappedKey]) {
                newPalette = [...window.ColorMapper.themes[mappedKey]];
            } else if (window.ColorMapper.colorFamilies[mappedKey]) {
                const baseHex = window.ColorMapper.colorFamilies[mappedKey];
                if (window.HarmonyEngine) {
                    newPalette = window.HarmonyEngine.generateFromBase(baseHex, harmonyMode);
                }
            }
        }
        // 4. Partial/Fuzzy Match over themes
        else {
            for (const theme of Object.keys(window.ColorMapper.themes)) {
                if (theme.includes(input) || input.includes(theme)) {
                    recognizedThemeName = theme;
                    newPalette = [...window.ColorMapper.themes[theme]];
                    break;
                }
            }
        }

        // 5. Unknown Word - Return special flag to trigger random generation
        if (newPalette.length === 0) {
            isFallback = true;
            recognizedThemeName = 'Unknown Concept';
        }

        return {
            themeName: recognizedThemeName,
            palette: newPalette,
            isFallback: isFallback
        };
    },

    // Formats a string to Title Case ("coffee shop" -> "Coffee Shop")
    toTitleCase(str) {
        return str.replace(/\w\S*/g, (txt) =>
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }
};

window.ThemeGenerator = ThemeGenerator;
