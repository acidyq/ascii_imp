# Quick Start Guide

## Getting Started in 3 Steps

1. **Open the app**
   ```bash
   open index.html
   ```
   Or double-click `index.html` in Finder

2. **Load an image**
   - Click "Choose Image" button, or
   - Drag and drop any image file onto the page

3. **Choose size and convert**
   - **Size Preset**: Select from Tiny (40) to X-Large (200) characters wide
     - **Medium** (120 chars) is recommended for most images
     - See real-time dimension calculations below the dropdown
   - Auto-converts as you change settings!
   - **Custom Width**: Select "Custom Width" preset to use the slider (20-300 chars)
   - Toggle "Colored output" to see color or monochrome
   - Try "Reverse" for a negative effect

## Export Your Art

- **Copy to Clipboard**: Click "Copy to Clipboard" button
- **Download**: Click "Download as Text" to save as .txt file

## Tips for Best Results

- **Size Selection**:
  - **Tiny/Small**: Great for profile pictures and quick previews
  - **Medium**: Best all-around choice for most images
  - **Large/X-Large**: For detailed images when you want to preserve fine details
  - **Original Dimensions**: Use only for small images (⚠️ large images will create huge output!)
- **Portrait photos** work great at Small or Medium presets
- **Landscapes** look good at Medium or Large presets
- **High contrast images** produce clearer ASCII art
- **Colored mode** preserves the original image colors
- **Try different character sets**:
  - Dense: `@#%&8WMBNOXLA*+=|:-. `
  - Simple: `@%#*+=-:. `
  - Minimal: `█▓▒░ `

## Using in Windsurf

The code is structured for easy modification:

- **[ascii-converter.js](ascii-converter.js)**: Core conversion algorithm
  - Extend `AsciiConverter` class
  - Add new filters or effects
  - Modify brightness calculation

- **[app.js](app.js)**: UI logic and event handling
  - Add new controls
  - Implement new features
  - Add export formats

- **[styles.css](styles.css)**: Styling
  - Customize appearance
  - Add themes

## Development Server (Optional)

For a better development experience with live reload:

```bash
# Python 3
python3 -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

## Next Steps

Now that basic conversion works, you can add features like:

- [ ] Real-time webcam conversion
- [ ] Additional image filters (edge detection, blur, etc.)
- [ ] Export to HTML/SVG/PNG
- [ ] Preset character sets
- [ ] Batch conversion
- [ ] Animation support (GIF/video frames)
- [ ] Social media sharing
- [ ] Gallery of saved conversions

Check [README.md](README.md) for more details and API documentation.
