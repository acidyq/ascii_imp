/**
 * Main application logic
 * Handles UI interactions and coordinates ASCII conversion
 */

// Initialize the converter
let converter = new AsciiConverter();
let currentImage = null;
let currentAsciiResult = null;

// DOM elements
const imageInput = document.getElementById('imageInput');
const sizePreset = document.getElementById('sizePreset');
const dimensionsDisplay = document.getElementById('dimensionsDisplay');
const customWidthGroup = document.getElementById('customWidthGroup');
const widthSlider = document.getElementById('widthSlider');
const widthValue = document.getElementById('widthValue');
const charactersInput = document.getElementById('charactersInput');
const reverseCheckbox = document.getElementById('reverseCheckbox');
const coloredCheckbox = document.getElementById('coloredCheckbox');
const convertButton = document.getElementById('convertButton');
const originalCanvas = document.getElementById('originalCanvas');
const asciiOutput = document.getElementById('asciiOutput');
const copyButton = document.getElementById('copyButton');
const downloadButton = document.getElementById('downloadButton');

// Size preset mappings
const SIZE_PRESETS = {
    tiny: 40,
    small: 80,
    medium: 120,
    large: 160,
    xlarge: 200,
    original: null,  // Will use image dimensions
    custom: null     // Will use slider value
};

// Event Listeners

// Handle image file selection
imageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
        // Load the image
        currentImage = await converter.loadImage(file);

        // Display the original image
        displayOriginalImage(currentImage);

        // Update dimensions display
        updateDimensionsDisplay();

        // Enable convert button
        convertButton.disabled = false;

        // Auto-convert on image load
        convertImage();
    } catch (error) {
        console.error('Error loading image:', error);
        alert('Failed to load image. Please try another file.');
    }
});

// Handle size preset selection
sizePreset.addEventListener('change', (e) => {
    const preset = e.target.value;

    if (preset === 'custom') {
        customWidthGroup.style.display = 'flex';
    } else {
        customWidthGroup.style.display = 'none';
    }

    if (currentImage) {
        updateDimensionsDisplay();
        convertImage();
    }
});

// Handle width slider
widthSlider.addEventListener('input', (e) => {
    widthValue.textContent = e.target.value;
    if (currentImage) {
        updateDimensionsDisplay();
    }
});

// Auto-convert when width changes (with debouncing)
let widthTimeout;
widthSlider.addEventListener('change', () => {
    if (currentImage) {
        clearTimeout(widthTimeout);
        widthTimeout = setTimeout(convertImage, 300);
    }
});

// Handle character set input
charactersInput.addEventListener('input', () => {
    if (currentImage) {
        convertImage();
    }
});

// Handle reverse checkbox
reverseCheckbox.addEventListener('change', () => {
    if (currentImage) {
        convertImage();
    }
});

// Handle colored checkbox
coloredCheckbox.addEventListener('change', () => {
    if (currentImage && currentAsciiResult) {
        // Just update display without reconverting
        displayAsciiArt(currentAsciiResult);
    }
});

// Handle convert button
convertButton.addEventListener('click', () => {
    if (currentImage) {
        convertImage();
    }
});

// Handle copy button
copyButton.addEventListener('click', () => {
    if (!currentAsciiResult) return;

    const textToCopy = currentAsciiResult.text;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            // Visual feedback
            const originalText = copyButton.textContent;
            copyButton.textContent = 'Copied!';
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 2000);
        })
        .catch(err => {
            console.error('Failed to copy:', err);
            alert('Failed to copy to clipboard');
        });
});

// Handle download button
downloadButton.addEventListener('click', () => {
    if (!currentAsciiResult) return;

    const text = currentAsciiResult.text;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'ascii-art.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Functions

/**
 * Display the original image on canvas
 */
function displayOriginalImage(image) {
    const ctx = originalCanvas.getContext('2d');

    // Set canvas size to match image aspect ratio
    const maxWidth = 500;
    const maxHeight = 400;

    let width = image.width;
    let height = image.height;

    // Scale down if too large
    if (width > maxWidth) {
        height = (maxWidth / width) * height;
        width = maxWidth;
    }

    if (height > maxHeight) {
        width = (maxHeight / height) * width;
        height = maxHeight;
    }

    originalCanvas.width = width;
    originalCanvas.height = height;

    ctx.drawImage(image, 0, 0, width, height);
}

/**
 * Convert the current image to ASCII art
 */
function convertImage() {
    if (!currentImage) return;

    // Show loading state
    convertButton.textContent = 'Converting...';
    convertButton.disabled = true;

    // Small delay to allow UI to update
    setTimeout(() => {
        try {
            // Calculate dimensions based on preset
            const { width, maintainDimensions } = calculateDimensions();

            // Get current options from UI
            const options = {
                maintainDimensions: maintainDimensions,
                width: width,
                chars: charactersInput.value || converter.defaultChars,
                reverse: reverseCheckbox.checked,
                colored: coloredCheckbox.checked
            };

            // Update converter options
            converter.setOptions(options);

            // Convert the image
            currentAsciiResult = converter.convert(currentImage, options);

            // Display the result
            displayAsciiArt(currentAsciiResult);

            // Enable action buttons
            copyButton.disabled = false;
            downloadButton.disabled = false;
        } catch (error) {
            console.error('Conversion error:', error);
            alert('Failed to convert image. Please try different settings.');
        } finally {
            // Restore button state
            convertButton.textContent = 'Convert to ASCII';
            convertButton.disabled = false;
        }
    }, 10);
}

/**
 * Display ASCII art in the output element
 */
function displayAsciiArt(result) {
    const colored = coloredCheckbox.checked;

    if (colored) {
        asciiOutput.innerHTML = result.html;
    } else {
        asciiOutput.textContent = result.text;
    }
}

/**
 * Calculate dimensions based on current preset selection
 */
function calculateDimensions() {
    const preset = sizePreset.value;

    if (preset === 'original') {
        return {
            maintainDimensions: true,
            width: null
        };
    } else if (preset === 'custom') {
        return {
            maintainDimensions: false,
            width: parseInt(widthSlider.value)
        };
    } else {
        return {
            maintainDimensions: false,
            width: SIZE_PRESETS[preset]
        };
    }
}

/**
 * Update the dimensions display to show calculated output size
 */
function updateDimensionsDisplay() {
    if (!currentImage) return;

    const { width, maintainDimensions } = calculateDimensions();
    const imgWidth = currentImage.width;
    const imgHeight = currentImage.height;

    if (maintainDimensions) {
        dimensionsDisplay.textContent = `Output: ${imgWidth} × ${imgHeight} characters (original size)`;
    } else {
        const aspectRatio = imgHeight / imgWidth;
        const outputHeight = Math.floor(width * aspectRatio * 0.5);
        dimensionsDisplay.textContent = `Original: ${imgWidth}×${imgHeight}px → Output: ${width}×${outputHeight} chars`;
    }
}

// Drag and drop support
const container = document.querySelector('.container');

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    container.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

// Highlight drop area when item is dragged over it
['dragenter', 'dragover'].forEach(eventName => {
    container.addEventListener(eventName, () => {
        container.style.opacity = '0.8';
    }, false);
});

['dragleave', 'drop'].forEach(eventName => {
    container.addEventListener(eventName, () => {
        container.style.opacity = '1';
    }, false);
});

// Handle dropped files
container.addEventListener('drop', handleDrop, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;

    if (files.length > 0) {
        const file = files[0];

        // Check if it's an image
        if (file.type.startsWith('image/')) {
            // Manually trigger the file input change
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            imageInput.files = dataTransfer.files;

            // Trigger change event
            const event = new Event('change', { bubbles: true });
            imageInput.dispatchEvent(event);
        } else {
            alert('Please drop an image file');
        }
    }
}

// Initialize
console.log('ASCII Art Converter initialized');
console.log('Drop an image file anywhere or use the file picker to get started!');
