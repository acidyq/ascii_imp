# ASCII Art Converter

A browser-based photo filter application that converts images into ASCII character art, inspired by [IonicaBizau/image-to-ascii](https://github.com/IonicaBizau/image-to-ascii).

## Features

- **Browser-based**: Runs entirely in the browser using vanilla JavaScript
- **Real-time conversion**: Convert images to ASCII art instantly
- **Smart size presets**: Choose from common sizes that maintain aspect ratio:
  - **Tiny** (40 chars) - Perfect for thumbnails
  - **Small** (80 chars) - Good for avatars
  - **Medium** (120 chars) - Default, balanced size
  - **Large** (160 chars) - More detail
  - **X-Large** (200 chars) - Maximum detail
  - **Original Dimensions** - 1:1 pixel-to-character mapping (⚠️ may be very large!)
  - **Custom Width** - Use slider for any width (20-300 chars)
- **Customizable output**:
  - Custom character sets
  - Reverse mode (negative effect)
  - Colored or monochrome output
- **Multiple input methods**:
  - File picker
  - Drag and drop
- **Export options**:
  - Copy to clipboard
  - Download as text file
- **Responsive design**: Works on desktop and mobile devices

## Getting Started

### Quick Start

1. Open `index.html` in a web browser
2. Upload an image or drag and drop
3. Select a size preset (Medium recommended for most images)
4. Optionally customize character set, colors, or other settings
5. The conversion happens automatically!

### Local Development

No build process required! Simply:

```bash
# Open in browser
open index.html

# Or use a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000
```

## Project Structure

```
ascii_converter/
├── index.html          # Main HTML structure
├── styles.css          # Styling and layout
├── ascii-converter.js  # Core ASCII conversion logic
├── app.js              # UI interaction and event handling
└── README.md           # This file
```

## How It Works

The converter uses the HTML5 Canvas API to:

1. Load an image onto a canvas element
2. Extract pixel data (RGBA values)
3. Calculate brightness using luminance formula: `0.299*R + 0.587*G + 0.114*B`
4. Map brightness values to ASCII characters
5. Optionally preserve original colors using inline styles

## Customization

### Character Sets

The default character set is: ` .,:;i1tfLCG08@` (dark to light)

You can customize this in the UI or programmatically:

```javascript
converter.setOptions({
    chars: " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"
});
```

### Programmatic Usage

```javascript
// Create converter instance
const converter = new AsciiConverter({
    maintainDimensions: true,  // Use original image dimensions (default: true)
    width: 100,                // Only used when maintainDimensions is false
    chars: ' .,:;i1tfLCG08@',
    reverse: false,
    colored: true
});

// Convert from file with original dimensions (1:1 pixel mapping)
const file = document.getElementById('input').files[0];
const result = await converter.convertFile(file);
console.log(result.text);

// Convert from URL with custom width
const result2 = await converter.convertUrl('https://example.com/image.jpg', {
    maintainDimensions: false,
    width: 120
});
console.log(result2.html);
```

## API Reference

### AsciiConverter Class

#### Constructor
```javascript
new AsciiConverter(options)
```

#### Methods
- `convert(image, options)` - Convert an HTMLImageElement to ASCII
- `convertFile(file, options)` - Convert a File object to ASCII
- `convertUrl(url, options)` - Convert an image from URL to ASCII
- `loadImage(file)` - Load image from File object
- `loadImageFromUrl(url)` - Load image from URL
- `setOptions(options)` - Update converter options
- `getOptions()` - Get current options

#### Options
- `maintainDimensions` (boolean): Use original image dimensions with 1:1 pixel-to-character mapping (default: `true`)
- `chars` (string): Character set from dark to light (default: `" .,:;i1tfLCG08@"`)
- `width` (number): Output width in characters when `maintainDimensions` is `false` (default: `100`)
- `reverse` (boolean): Reverse brightness mapping for negative effect (default: `false`)
- `colored` (boolean): Preserve original colors (default: `true`)
- `fontSize` (number): Font size in pixels (default: `8`)

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas API
- FileReader API
- ES6+ JavaScript

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Extending the App

This codebase is designed to be easily extended. Here are some ideas:

### Add New Filters
```javascript
// In ascii-converter.js, add new filter method
applyEdgeDetection(pixels, width, height) {
    // Your edge detection logic
}
```

### Add Export Formats
```javascript
// In app.js, add new export function
function exportAsSVG() {
    // Convert ASCII to SVG
}
```

### Add Real-time Webcam
```javascript
// Use getUserMedia API
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        // Capture frames and convert
    });
```

## Credits

- Inspired by [image-to-ascii](https://github.com/IonicaBizau/image-to-ascii) by Ionică Bizău
- Built for use in Windsurf IDE

## License

MIT License - Feel free to use and modify for your projects!
