#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

echo ""
echo " ========================================="
echo "  FileKit - Local File Tools"
echo " ========================================="
echo ""

# Check Python 3
if ! command -v python3 &>/dev/null; then
    echo "[ERROR] Python 3 not found."
    echo "  Install via: sudo apt install python3 python3-venv  (Debian/Ubuntu)"
    echo "               brew install python                      (macOS)"
    exit 1
fi
echo "[OK] $(python3 --version)"

# Create venv on first run
if [ ! -f "venv/bin/python" ]; then
    echo "[..] Creating virtual environment..."
    python3 -m venv venv
    echo "[OK] Virtual environment created."
fi

# Install / verify dependencies
venv/bin/python -c "import flask, PIL, fitz" 2>/dev/null || {
    echo "[..] Installing dependencies..."
    venv/bin/pip install -r requirements.txt --quiet
    echo "[OK] Dependencies installed."
}

# Check / install gifsicle (needed for animated GIF compression)
if ! command -v gifsicle &>/dev/null; then
    echo "[..] gifsicle not found — attempting to install..."
    if command -v brew &>/dev/null; then
        brew install gifsicle --quiet && echo "[OK] gifsicle installed via Homebrew."
    elif command -v apt-get &>/dev/null; then
        sudo apt-get install -y gifsicle -qq && echo "[OK] gifsicle installed via apt."
    elif command -v dnf &>/dev/null; then
        sudo dnf install -y gifsicle -q && echo "[OK] gifsicle installed via dnf."
    else
        echo "[WARN] Could not install gifsicle automatically."
        echo "       Animated GIF compression will fall back to PIL (less effective)."
        echo "       Install manually: https://www.lcdf.org/gifsicle/"
    fi
else
    echo "[OK] gifsicle $(gifsicle --version 2>&1 | head -1)"
fi

echo ""
echo " Opening FileKit at http://localhost:5000"
echo " Press Ctrl+C to stop the server."
echo ""

venv/bin/python app.py
