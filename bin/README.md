# bin/ — platform binaries

This folder holds optional native binaries. They are excluded from git (see `.gitignore`).

## gifsicle (animated GIF compression)

| Platform | Action |
|----------|--------|
| **Windows** | Download `gifsicle-X.XX-win64.zip` from https://eternallybored.org/misc/gifsicle/ and place `gifsicle.exe` here |
| **macOS** | `brew install gifsicle` — `start.sh` does this automatically |
| **Linux** | `sudo apt install gifsicle` — `start.sh` does this automatically |

Without gifsicle, static GIF compression still works via PIL. Animated GIF compression will show an error message pointing here.
