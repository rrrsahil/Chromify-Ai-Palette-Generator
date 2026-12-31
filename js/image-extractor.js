// image-extractor.js - Extract dominant colors from an uploaded image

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

        if (!file.type.startsWith('image/')) {
            if (window.PaletteState) {
                window.PaletteState.showToast('Please select a valid image file.');
            }
            e.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                this.extractColors(img);
                e.target.value = '';
            };
            img.onerror = () => {
                if (window.PaletteState) {
                    window.PaletteState.showToast('Could not read the selected image.');
                }
                e.target.value = '';
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    },

    extractColors(img) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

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

        canvas.width = Math.max(1, Math.round(width));
        canvas.height = Math.max(1, Math.round(height));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

        const pixels = [];
        for (let i = 0; i < imageData.length; i += 16) {
            if (imageData[i + 3] > 128) {
                pixels.push([imageData[i], imageData[i + 1], imageData[i + 2]]);
            }
        }

        const clusters = this.simpleKMeans(pixels, 5);
        const hexColors = clusters.map(c => this.rgbToHex(Math.round(c[0]), Math.round(c[1]), Math.round(c[2])));

        if (window.PaletteState && hexColors.length === 5) {
            window.PaletteState.colors.forEach((cObj, i) => {
                if (!cObj.locked) {
                    cObj.hex = hexColors[i];
                }
            });
            window.PaletteState.renderPalette();
            window.PaletteState.dispatchUpdate(true);
            window.PaletteState.showToast('Colors extracted from image!');
        }
    },

    simpleKMeans(pixels, k) {
        if (pixels.length < k) {
            return [[200, 200, 200], [150, 150, 150], [100, 100, 100], [50, 50, 50], [20, 20, 20]];
        }

        const step = Math.floor(pixels.length / k);
        const centroids = [];
        for (let i = 0; i < k; i++) {
            centroids.push([...pixels[i * step]]);
        }

        const maxIterations = 5;
        for (let iter = 0; iter < maxIterations; iter++) {
            const sums = Array(k).fill(0).map(() => [0, 0, 0]);
            const counts = Array(k).fill(0);

            for (let i = 0; i < pixels.length; i++) {
                const p = pixels[i];
                let minDist = Infinity;
                let minIndex = 0;

                for (let c = 0; c < k; c++) {
                    const cnt = centroids[c];
                    const distSq = (p[0] - cnt[0]) ** 2 + (p[1] - cnt[1]) ** 2 + (p[2] - cnt[2]) ** 2;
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

            for (let c = 0; c < k; c++) {
                if (counts[c] > 0) {
                    centroids[c] = [sums[c][0] / counts[c], sums[c][1] / counts[c], sums[c][2] / counts[c]];
                }
            }
        }

        centroids.sort((a, b) => {
            const lumA = a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
            const lumB = b[0] * 0.2126 + b[1] * 0.7152 + b[2] * 0.0722;
            return lumA - lumB;
        });

        return centroids;
    },

    rgbToHex(r, g, b) {
        return '#' + (1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1).toUpperCase();
    }
};

window.ImageExtractor = ImageExtractor;

document.addEventListener('DOMContentLoaded', () => {
    ImageExtractor.init();
});
