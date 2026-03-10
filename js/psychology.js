// psychology.js - Color meanings and best use cases

const PsychologyEngine = {
    // Map basic hues to meanings and best use cases
    hueData: [
        { 
            name: "Red", 
            minHue: 345, maxHue: 360, 
            meaning: "Energy, Passion, Urgency, Excitement",
            bestFor: "E-commerce sales, Marketing, Food & Beverage, Warnings"
        },
        { 
            name: "Red", 
            minHue: 0, maxHue: 15, 
            meaning: "Energy, Passion, Urgency, Excitement",
            bestFor: "E-commerce sales, Marketing, Food & Beverage, Warnings"
        },
        { 
            name: "Orange", 
            minHue: 15, maxHue: 45, 
            meaning: "Creativity, Friendliness, Enthusiasm, Youth",
            bestFor: "Call-to-actions, Creative agencies, Entertainment, Tech startups"
        },
        { 
            name: "Yellow", 
            minHue: 45, maxHue: 70, 
            meaning: "Happiness, Optimism, Warmth, Attention",
            bestFor: "Retail, Youth brands, Alerts, Highlighting information"
        },
        { 
            name: "Green", 
            minHue: 70, maxHue: 150, 
            meaning: "Nature, Growth, Health, Wealth, Balance",
            bestFor: "Healthcare apps, Eco brands, Finance & Banking platforms, Success states"
        },
        { 
            name: "Teal/Cyan", 
            minHue: 150, maxHue: 195, 
            meaning: "Clarity, Refreshing, Modern, Communication",
            bestFor: "Tech products, Travel agencies, Clean energy, Modern SaaS"
        },
        { 
            name: "Blue", 
            minHue: 195, maxHue: 260, 
            meaning: "Trust, Calm, Technology, Security, Professionalism",
            bestFor: "Finance apps, Corporate sites, Social networks, Medical, SaaS dashboards"
        },
        { 
            name: "Purple", 
            minHue: 260, maxHue: 315, 
            meaning: "Luxury, Royalty, Imagination, Mystery",
            bestFor: "Premium products, Beauty brands, Creative apps, AI tools"
        },
        { 
            name: "Pink", 
            minHue: 315, maxHue: 345, 
            meaning: "Playfulness, Romance, Compassion, Sweetness",
            bestFor: "Fashion, Lifestyle, Bakery, Dating apps, Youth brands"
        }
    ],

    getPsychology(hex) {
        if (!hex) return this.getDefaultPsychology();

        // Check for grayscale first
        const rgb = this.hexToRgb(hex);
        if (this.isGrayscale(rgb)) {
            const lightness = this.getLightness(rgb);
            if (lightness < 20) {
                return {
                    meaning: "Sophistication, Power, Elegance, Mystery",
                    bestFor: "Luxury brands, Fashion, Premium tech, Typography"
                };
            } else if (lightness > 80) {
                return {
                    meaning: "Purity, Cleanliness, Simplicity, Minimalism",
                    bestFor: "Modern UI backgrounds, Healthcare, E-commerce, Portfolios"
                };
            } else {
                return {
                    meaning: "Neutrality, Balance, Professionalism, Calm",
                    bestFor: "Corporate design, Borders, Secondary text, Tech hardware"
                };
            }
        }

        // Get hue
        const hsl = this.rgbToHsl(rgb[0], rgb[1], rgb[2]);
        const hue = hsl[0];

        // Find psychology based on hue
        for (let i = 0; i < this.hueData.length; i++) {
            const data = this.hueData[i];
            if (hue >= data.minHue && hue <= data.maxHue) {
                return {
                    meaning: data.meaning,
                    bestFor: data.bestFor
                };
            }
        }

        return this.getDefaultPsychology();
    },

    getDefaultPsychology() {
        return {
            meaning: "Versatility, Adaptability",
            bestFor: "General purpose UI, Accents"
        };
    },

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16)
        ] : [0,0,0];
    },

    isGrayscale(rgb) {
        const threshold = 15; // Max difference between rgb values
        return Math.abs(rgb[0] - rgb[1]) < threshold && 
               Math.abs(rgb[1] - rgb[2]) < threshold && 
               Math.abs(rgb[0] - rgb[2]) < threshold;
    },

    getLightness(rgb) {
        return (Math.max(rgb[0], rgb[1], rgb[2]) + Math.min(rgb[0], rgb[1], rgb[2])) / (2 * 2.55);
    },

    rgbToHsl(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // achromatic
        } else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h *= 60;
        }
        return [h, s * 100, l * 100];
    }
};

window.PsychologyEngine = PsychologyEngine;
