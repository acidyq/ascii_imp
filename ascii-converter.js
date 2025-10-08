/**
 * ASCII Art Converter - Browser-based implementation
 * Inspired by IonicaBizau/image-to-ascii
 *
 * This module converts images to ASCII art by:
 * 1. Loading an image onto a canvas
 * 2. Reading pixel data from the canvas
 * 3. Converting pixel brightness to ASCII characters
 * 4. Optionally preserving colors using inline styles
 */

class AsciiConverter {
    constructor(options = {}) {
        // Default ASCII character set (from dark to light)
        this.defaultChars = " .,:;i1tfLCG08@";

        // Merge options with defaults
        this.options = {
            chars: options.chars || this.defaultChars,
            width: options.width || 100,
            reverse: options.reverse || false,
            colored: options.colored !== undefined ? options.colored : true,
            fontSize: options.fontSize || 8,
            maintainDimensions: options.maintainDimensions !== undefined ? options.maintainDimensions : true,
            ...options
        };
    }

    /**
     * Convert an image to ASCII art
     * @param {HTMLImageElement} image - The image to convert
     * @param {Object} options - Conversion options (optional)
     * @returns {Object} - Object containing ascii text and HTML
     */
    convert(image, options = {}) {
        // Merge instance options with method options
        const opts = { ...this.options, ...options };

        // Create a canvas to read pixel data
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Calculate dimensions
        let width, height;

        if (opts.maintainDimensions) {
            // Use actual image dimensions (each pixel becomes one character)
            width = image.width;
            height = image.height;
        } else {
            // Use specified width and calculate height maintaining aspect ratio
            width = opts.width;
            const aspectRatio = image.height / image.width;
            height = Math.floor(width * aspectRatio * 0.5); // 0.5 to account for character height/width ratio
        }

        canvas.width = width;
        canvas.height = height;

        // Draw the image on canvas
        ctx.drawImage(image, 0, 0, width, height);

        // Get pixel data
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;

        // Convert pixels to ASCII
        const result = this.pixelsToAscii(pixels, width, height, opts);

        return result;
    }

    /**
     * Convert pixel data to ASCII characters
     * @param {Uint8ClampedArray} pixels - Pixel data from canvas
     * @param {number} width - Width of the image
     * @param {number} height - Height of the image
     * @param {Object} opts - Options
     * @returns {Object} - ASCII art as text and HTML
     */
    pixelsToAscii(pixels, width, height, opts) {
        const chars = opts.chars;
        const charArray = chars.split('');
        const reverse = opts.reverse;
        const colored = opts.colored;

        let asciiText = '';
        let asciiHtml = '';

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                const r = pixels[idx];
                const g = pixels[idx + 1];
                const b = pixels[idx + 2];
                const a = pixels[idx + 3];

                // Calculate brightness (luminance)
                const brightness = this.getBrightness(r, g, b);

                // Map brightness to character
                let charIndex = Math.floor((brightness / 255) * (charArray.length - 1));
                if (reverse) {
                    charIndex = charArray.length - 1 - charIndex;
                }

                const char = charArray[charIndex];

                // Add to text output
                asciiText += char;

                // Add to HTML output with color
                if (colored && a > 0) {
                    const color = `rgb(${r}, ${g}, ${b})`;
                    asciiHtml += `<span style="color: ${color}">${char}</span>`;
                } else {
                    asciiHtml += char;
                }
            }
            asciiText += '\n';
            asciiHtml += '\n';
        }

        return {
            text: asciiText,
            html: asciiHtml,
            width: width,
            height: height
        };
    }

    /**
     * Calculate brightness of a pixel using luminance formula
     * @param {number} r - Red value (0-255)
     * @param {number} g - Green value (0-255)
     * @param {number} b - Blue value (0-255)
     * @returns {number} - Brightness value (0-255)
     */
    getBrightness(r, g, b) {
        // Use luminance formula for more accurate brightness
        // Human eye perceives green more than red, and red more than blue
        return Math.round(0.299 * r + 0.587 * g + 0.114 * b);
    }

    /**
     * Load an image from a file
     * @param {File} file - Image file
     * @returns {Promise<HTMLImageElement>} - Loaded image
     */
    loadImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const img = new Image();

                img.onload = () => {
                    resolve(img);
                };

                img.onerror = () => {
                    reject(new Error('Failed to load image'));
                };

                img.src = e.target.result;
            };

            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };

            reader.readAsDataURL(file);
        });
    }

    /**
     * Load an image from a URL
     * @param {string} url - Image URL
     * @returns {Promise<HTMLImageElement>} - Loaded image
     */
    loadImageFromUrl(url) {
        return new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = () => {
                resolve(img);
            };

            img.onerror = () => {
                reject(new Error('Failed to load image from URL'));
            };

            // Handle CORS
            img.crossOrigin = 'Anonymous';
            img.src = url;
        });
    }

    /**
     * Convert a file directly to ASCII
     * @param {File} file - Image file
     * @param {Object} options - Conversion options
     * @returns {Promise<Object>} - ASCII art result
     */
    async convertFile(file, options = {}) {
        const image = await this.loadImage(file);
        return this.convert(image, options);
    }

    /**
     * Convert a URL directly to ASCII
     * @param {string} url - Image URL
     * @param {Object} options - Conversion options
     * @returns {Promise<Object>} - ASCII art result
     */
    async convertUrl(url, options = {}) {
        const image = await this.loadImageFromUrl(url);
        return this.convert(image, options);
    }

    /**
     * Update converter options
     * @param {Object} options - New options
     */
    setOptions(options) {
        this.options = { ...this.options, ...options };
    }

    /**
     * Get current options
     * @returns {Object} - Current options
     */
    getOptions() {
        return { ...this.options };
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AsciiConverter;
}
