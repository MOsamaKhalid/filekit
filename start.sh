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

echo ""
echo " Opening FileKit at http://localhost:5000"
echo " Press Ctrl+C to stop the server."
echo ""

venv/bin/python app.py
