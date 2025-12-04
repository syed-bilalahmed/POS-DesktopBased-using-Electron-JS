# Electron A5 Invoice Generator ✅

This is a minimal Electron app (vanilla JavaScript) to create and print invoices formatted for A5 paper. The app provides:

- Dynamic invoice item creation with fields: title, description, price, quantity, and per-line totals.
- Discount input that updates the grand total.
- Save invoice to local JSON through a secure IPC call (no node integration in renderer).
- Print button that opens the OS print dialog and uses CSS for clean A5 layout.

## Project structure

Root folder contents:

- `main.js` — Electron main process (creates window + IPC handler)
- `preload.js` — Preload script (contextBridge exposing save API)
- `package.json` — NPM & Electron config
- `.gitignore`

UI files in `src/`:

- `src/index.html` — App UI and structure
- `src/styles.css` — A5 styles + print rules
- `src/renderer.js` — Renderer-side UI logic (vanilla JavaScript)

## Requirements

- Node.js (LTS recommended)
- npm
- Electron (installed via package.json)

## Setup & Run (Windows / PowerShell)

1) Open PowerShell and go to the project folder:

```powershell
cd c:/Users/syedb/OneDrive/Desktop/kohat/electron-invoice
```

2) Install dependencies

```powershell
npm install
```

3) Start the app

```powershell
npm start
```

4) (Optional) Packaging: use `electron-builder` or `electron-packager` if you want distributable executables.

## Running the app as a Desktop Application (dev and packaged) 🖥️

### 1) Run in development (desktop window)

Open PowerShell, go to the project directory and run:

```powershell
cd c:/Users/syedb/OneDrive/Desktop/kohat/electron-invoice
npm install
npm start
```

This opens a desktop window that behaves like a normal desktop app.

### 2) Package into a native Windows app (EXE / installer)

`electron-builder` is already configured in `package.json`. To package a distributable installer (or portable exe), run:

```powershell
npm install --save-dev electron-builder
npm run dist
```

This will create a Windows installer or portable exe under `dist/`.

If you want an unpacked app folder (no installer), run:

```powershell
npm run pack
```

Open the generated folder in `dist/` and run the `A5Invoice.exe` inside.

### 3) Tips and common errors

- If you get signing errors or missing icon warnings, add an icon at `build/icon.ico` and update `buildResources`.
- If packaging complains about missing files, verify the `files` field in the `build` config in `package.json` (currently `"**/*"`).
- If you see a blank window after packaging, open DevTools (right-click) or run the EXE from command line to see console output.

### 4) What to expect after packaging

- Use the installer (NSIS) or portable EXE to install/run the app as a standard desktop program.
- Print / Save functionality remains the same after packaging.

If you'd like, I can add a simple `build/icon.ico` and provide a ready-to-build `package.json` example for Windows installer icons and metadata.

## Saving & Printing

- Click **Save Invoice**; a native save dialog opens so you can choose where to save the JSON file. The JSON contains full invoice fields, items, totals, discount and notes.
- Click **Print Invoice** to open OS Print dialog. CSS print rules are set for A5 pages with margins; UI controls (buttons, remove) are hidden during printing.

## Notes & Tips 💡

- The app uses `contextIsolation` and the `preload.js` context bridge to safely expose a function `window.api.saveInvoice(invoice)` to the renderer.
- If printing produces pagination you don't want, adjust the `@page` size and your content. A5 is 148mm x 210mm.
- This is a minimal, local-only demo. If you need to persist to a database or do cloud save, add an API and save to a server.

Happy invoicing! ✉️
