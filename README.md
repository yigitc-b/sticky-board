# StickyBoard

**StickyBoard** is a multi-language (**TR / EN / RU**) desktop board application featuring draggable and resizable sticky notes (Post-it) and image cards with persistent local storage.

## Key Features

- **Sticky Note Cards:** Create color-themed notes (`theme-amber`, `theme-cyan`, `theme-rose`, `theme-mint`, `theme-lavender`), edit titles inline (`Enter` to confirm, `Esc` to cancel), write text, drag via pointer/touch, and resize from the bottom-right corner.
- **Image Cards:** Pick an image file from your computer and add it to the board, edit image card titles, move, resize, and delete them.
- **Multi-Language Support (TR / EN / RU):** Switch languages in real time from the top-right bar; UI text, the confirmation modal, tooltips, and default titles for new notes update according to the selected language.
- **Persistent Settings (`config.json`):** Selected language and display/window size settings are saved via the Electron main process (`main.js`) to `userData/config.json` and loaded automatically when the app opens.
- **Persistent Board Data:** Notes, images, card positions, and sizes are stored in local storage through the `window.stickyBoard` bridge in `preload.js`.
- **Confirmed Clear Action:** Displays a confirmation modal before deleting all notes and images on the board (can be canceled with `Esc` or the cancel button).

# Installation & Windows SmartScreen Warning

Because this application is distributed independently without a commercial code-signing certificate, **Windows SmartScreen** may display a *"Windows protected your PC"* prompt on first launch. To proceed with installation:

1. Click **More info** on the SmartScreen prompt.
2. Click **Run anyway** at the bottom.

## Project Structure

```text
sticky-board/
├── build/
│   └── icon.ico        # Application window icon and NSIS installer/uninstaller icon
├── ui/
│   ├── index.html      # UI layout, top control bar, and confirmation modal
│   ├── app.js          # Translation dictionary, card creation, drag/resize, and events
│   └── style.css       # Board background, card color themes, modal, and button styles
├── main.js             # Electron main process, window creation, and config.json IPC handlers
├── preload.js          # Secure contextBridge API bridge (window.stickyBoard)
├── package.json        # Project identity, npm scripts, and electron-builder NSIS settings
├── .gitignore          # Files and directories excluded from Git
├── README.md           # Project documentation
└── README.tr.md        # Project documentation in Turkish
