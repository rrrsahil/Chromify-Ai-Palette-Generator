// image-extractor.js - Extract dominant colors from uploaded image

const ImageExtractor = {
    init() {
        const fileInput = document.getElementById('image-upload');
        if (fileInput) {
            fileInput.addEventListener('change', (e) => this.handleImageUpload(e));
        }
    },

    handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => this.extractColors(img);
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    },

    extractColors(img) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        
        // Scale down for performance
        const MAX_DIM = 200;
        let width = img.width;
        let height = img.height;
        
        if (width > height) {
            if (width > MAX_DIM) {
                height *= MAX_DIM / width;
                width = MAX_DIM;
            }
        } else {
            if (height > MAX_DIM) {
                width *= MAX_DIM / height;
                height = MAX_DIM;
            }
        }
        
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height).data;
        
        // Simple pixel sampling ignoring nearly transparent pixels
        const pixels = [];
        for (let i = 0; i < imageData.length; i += 16) { // Sample every 4th pixel roughly
            if (imageData[i + 3] > 128) { // alpha check
                pixels.push([imageData[i], imageData[i+1], imageData[i+2]]);
            }
        }

        // Extremely simplified k-means rough clustering to find 5 distinct colors
        const clusters = this.simpleKMeans(pixels, 5);
        
        const hexColors = clusters.map(c => this.rgbToHex(Math.round(c[0]), Math.round(c[1]), Math.round(c[2])));
        
        if (window.PaletteState && hexColors.length === 5) {
            window.PaletteState.colors.forEach((cObj, i) => {
                if(!cObj.locked) {
                    cObj.hex = hexColors[i];
                }
            });
            window.PaletteState.renderPalette();
            // Trigger global updates
            const activeColors = window.PaletteState.colors.map(c => c.hex);
            window.dispatchEvent(new CustomEvent('paletteChanged', { detail: { colors: activeColors } }));
            if (window.HistoryManager) window.HistoryManager.pushState(activeColors);
        }
    },

    simpleKMeans(pixels, k) {
        if (pixels.length < k) return [[200,200,200], [150,150,150], [100,100,100], [50,50,50], [0,0,0]];

        // Initialize clusters with random pixels far apart or just slice
        const step = Math.floor(pixels.length / k);
        let centroids = [];
        for(let i=0; i<k; i++) {
           centroids.push([...pixels[i * step]]);
        }

        const maxBools = 5; // run a few iterations max for speed
        for (let iter = 0; iter < maxBools; iter++) {
            let sums = Array(k).fill(0).map(() => [0, 0, 0]);
            let counts = Array(k).fill(0);

            for (let i = 0; i < pixels.length; i++) {
                const p = pixels[i];
                let minDist = Infinity;
                let minIndex = 0;

                for (let c = 0; c < k; c++) {
                    const cnt = centroids[c];
                    const distSq = (p[0]-cnt[0])**2 + (p[1]-cnt[1])**2 + (p[2]-cnt[2])**2;
                    if (distSq < minDist) {
                        minDist = distSq;
                        minIndex = c;
                    }
                }

                sums[minIndex][0] += p[0];
                sums[minIndex][1] += p[1];
                sums[minIndex][2] += p[2];
                counts[minIndex]++;
            }

            // recompute centroids
            for (let c = 0; c < k; c++) {
                if (counts[c] > 0) {
                    centroids[c] = [sums[c][0]/counts[c], sums[c][1]/counts[c], sums[c][2]/counts[c]];
                }
            }
        }

        // Sort centroids by luminance so primary corresponds to darkest or lightest predictably
        centroids.sort((a,b) => {
             const lumA = a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
             const lumB = b[0] * 0.2126 + b[1] * 0.7152 + b[2] * 0.0722;
             return lumA - lumB; // Darkest to lightest
        });

        return centroids;
    },

    rgbToHex(r, g, b) {
        return "#" + (1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1).toUpperCase();
    }
};

window.ImageExtractor = ImageExtractor;

document.addEventListener('DOMContentLoaded', () => {
    ImageExtractor.init();
});
