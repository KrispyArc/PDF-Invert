# PDF Invert for Edge 🌙

Open PDFs in Microsoft Edge with a dark, inverted page — while keeping Edge's own
**Draw, Add text, Highlight and Erase** tools working.

Edge has no dark mode for the PDF page itself (only the toolbar), and normal dark-mode
extensions cannot run inside Edge's built-in PDF viewer. This extension works around that:

1. It opens the PDF in Edge's own viewer, embedded in an extension page.
2. It puts a transparent `backdrop-filter: invert(1) hue-rotate(180deg)` layer on top.
3. The layer has `pointer-events: none`, so every click, pen stroke and text box
   goes straight to Edge's viewer underneath.

## Features
- PDFs open in dark automatically (can be turned off in the popup)
- Color-safe mode: diagrams and photos keep colors close to the original
- Pure invert mode
- Brightness slider for late-night reading
- Press `I` to toggle invert
- Right-click a PDF link → **Open PDF in Dark (Invert)**
- Drag and drop a PDF onto the viewer page
- No tracking, no uploads. PDFs never leave your device.

## Install (developer mode)
1. Download this repo as ZIP and extract it, or clone it.
2. Open `edge://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. For PDFs stored on your PC: open the extension's **Details** and turn ON
   **Allow access to file URLs**.

## Known limitations
- The whole viewer, including Edge's PDF toolbar, is inverted.
- Some websites block their PDFs from being embedded; use **Original** in the
  toolbar to open those normally.
- Annotations are saved by Edge itself, exactly like a normal PDF tab.

## Privacy
See [PRIVACY.md](PRIVACY.md). Short version: nothing is collected or sent anywhere.

## License
MIT — see [LICENSE](LICENSE).
