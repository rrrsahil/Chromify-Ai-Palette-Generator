// js/theme-generator.js - Executes theme-based parsing and contextual routing

const ThemeGenerator = {
    // Parses user input, detects context, and formats the output
    generateTheme(input) {
        if (!input || !window.ColorMapper) return null;
        
        input = input.toLowerCase().trim();
        let recognizedThemeName = "";
        let newPalette = [];
        let isFallback = false;

        // 1. Direct Theme Match
        if (window.ColorMapper.themes[input]) {
            recognizedThemeName = input;
            newPalette = [...window.ColorMapper.themes[input]];
        }
        
        // 2. Direct Color Family Match (e.g. 'green' -> generate analogous shades)
        else if (window.ColorMapper.colorFamilies[input]) {
            recognizedThemeName = input;
            const baseHex = window.ColorMapper.colorFamilies[input];
            // Uses harmony engine to generate analogous scale from base hex
            if (window.HarmonyEngine) {
                newPalette = window.HarmonyEngine.generateFromBase(baseHex, 'analogous');
            }
        }

        // 3. Synonym Match (e.g. 'cafe' -> 'coffee shop' array, 'nature' -> 'green' family)
        else if (window.ColorMapper.synonyms[input]) {
            const mappedKey = window.ColorMapper.synonyms[input];
            recognizedThemeName = mappedKey;
            
            if (window.ColorMapper.themes[mappedKey]) {
                newPalette = [...window.ColorMapper.themes[mappedKey]];
            } else if (window.ColorMapper.colorFamilies[mappedKey]) {
                const baseHex = window.ColorMapper.colorFamilies[mappedKey];
                if (window.HarmonyEngine) {
                    newPalette = window.HarmonyEngine.generateFromBase(baseHex, 'analogous');
                }
            }
        }

        // 4. Partial/Fuzzy Fallback loop over themes
        else {
            for (let theme of Object.keys(window.ColorMapper.themes)) {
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
            recognizedThemeName = "Unknown Concept";
        }

        return {
            themeName: recognizedThemeName,
            palette: newPalette,
            isFallback: isFallback
        };
    },

    // Formats a string to Title Case ("coffee shop" -> "Coffee Shop")
    toTitleCase(str) {
        return str.replace(
            /\w\S*/g,
            function(txt) {
                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
            }
        );
    }
};

window.ThemeGenerator = ThemeGenerator;
