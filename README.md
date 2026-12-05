# FileKit — Free Local File Tools

> Compress, convert, resize and transform files — 27 tools, fully offline.

FileKit is a lightweight web app that runs entirely on your machine. No uploads, no accounts, no data leaving your computer. Double-click `start.bat` and your browser opens automatically.

![FileKit Screenshot](https://raw.githubusercontent.com/MOsamaKhalid/filekit/main/screenshot.png)

---

## Features

- **100% Local** — all processing happens on your machine, nothing is ever uploaded
- **One-click launch** — `start.bat` on Windows, `start.sh` on Mac/Linux
- **27 tools** across three categories
- **No account required** — forever free

### Image Tools (11)
| Tool | Description |
|------|-------------|
| Compress Image | Reduce file size while keeping great quality |
| Resize Image | Change dimensions or scale by percentage |
| Crop Image | Remove edges or unwanted areas |
| Rotate & Flip | Rotate or mirror in any direction |
| Convert Image | Convert between JPG, PNG, WebP, GIF, BMP, TIFF, ICO |
| Black & White | Convert to grayscale or true black and white |
| Add Border | Add a colored border with custom size |
| Add Text | Overlay text with custom font size, color and position |
| Combine Images | Stack or place images side-by-side |
| Split Image | Cut into a grid of equal tiles |
| Watermark Image | Stamp text or diagonal watermark |

### PDF Tools (10)
| Tool | Description |
|------|-------------|
| Compress PDF | Reduce file size with aggressive optimization |
| Merge PDFs | Combine multiple PDFs into one |
| Split PDF | Extract pages or page ranges |
| PDF to Images | Export each page as JPG or PNG |
| Images to PDF | Bundle images into a single PDF |
| Rotate PDF | Rotate selected or all pages |
| Delete Pages | Remove unwanted pages |
| Extract Images | Pull all embedded images out of a PDF |
| PDF to Text | Extract all text content |
| Watermark PDF | Add text watermark to every page |

### File Conversion (6)
| Tool | Description |
|------|-------------|
| CSV → JSON | Convert CSV spreadsheet to JSON array |
| JSON → CSV | Flatten JSON array to CSV |
| CSV → Excel | Convert CSV to .xlsx workbook |
| Excel → CSV | Extract first sheet to CSV |
| JSON → XML | Convert JSON object to XML |
| XML → JSON | Parse XML and export as JSON |

---

## Requirements

- **Python 3.8+** — [download from python.org](https://www.python.org/downloads/) (check "Add Python to PATH" during setup)
- Windows, macOS, or Linux

All Python dependencies are installed automatically on first launch.

---

## Quick Start

### Windows
```
double-click start.bat
```

### macOS / Linux
```bash
chmod +x start.sh
./start.sh
```

The app installs its dependencies into a local `venv/` folder on the first run (takes ~30 seconds), then opens `http://localhost:5000` automatically.

---

## How It Works

1. `start.bat` / `start.sh` creates a Python virtual environment and installs four packages: Flask, Pillow, PyMuPDF, openpyxl
2. The Flask server starts and binds to `127.0.0.1` only — it is never accessible from other machines
3. Your default browser opens the dashboard automatically
4. Files are processed in memory and returned directly — nothing is written to disk

---

## Dependencies

| Package | Purpose |
|---------|---------|
| [Flask](https://flask.palletsprojects.com/) | Local HTTP server |
| [Pillow](https://python-pillow.org/) | All image operations |
| [PyMuPDF](https://pymupdf.readthedocs.io/) | All PDF operations |
| [openpyxl](https://openpyxl.readthedocs.io/) | Excel read/write |

---

## Project Structure

```
filekit/
├── app.py               # Flask backend — all 27 tool endpoints
├── requirements.txt     # Python dependencies
├── start.bat            # Windows launcher
├── start.sh             # macOS/Linux launcher
├── templates/
│   └── index.html       # App shell (UI rendered by JS)
└── static/
    ├── css/style.css    # Design system with light/dark theme
    ├── js/app.js        # All UI logic and tool definitions
    └── favicon.ico
```

---

## License

MIT — see [LICENSE](LICENSE)
