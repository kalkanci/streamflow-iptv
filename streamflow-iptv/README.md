# StreamFlow IPTV

A modern, stylish, and user-friendly IPTV player for Windows, built with Electron, React, TypeScript, and Tailwind CSS.

## Features

- **Modern UI:** Dark theme, clean typography, and intuitive layout.
- **M3U Playlist Support:** Load playlists from URL or files (currently URL focused).
- **Group Management:** Automatically groups channels by category.
- **Search:** Fast channel search.
- **Integrated Player:** Supports HLS (m3u8) streams natively.
- **Favorites:** (Planned)

## Development

### Prerequisites

- Node.js (v16 or higher)
- npm

### Setup

```bash
cd streamflow-iptv
npm install
```

### Run in Development Mode

```bash
npm run dev:electron
```
This will start the Vite dev server and launch the Electron window.

## Build for Windows

To create a standalone `.exe` installer or portable executable:

```bash
npm run package
```

The output files will be in the `release` directory.

## Testing

You can run the verification script (requires python and playwright):

```bash
pip install playwright
playwright install
python verification/verify_app.py
```
