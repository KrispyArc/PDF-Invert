# Store Listing - PDF Invert - Dark PDF Reader

## Short description (132 characters max)
Open PDFs with a dark, inverted page in Microsoft Edge. Draw, add text and highlight keep working. No tracking, no uploads.

## Long description
Microsoft Edge has no dark mode for the PDF page itself, only for the toolbar.
Reading a bright white PDF at night is painful, and normal dark-mode extensions
cannot run inside Edge's built-in PDF viewer.

PDF Invert opens the PDF in Edge's own viewer with a transparent invert layer
on top. The layer lets every click through, so Draw, Add text, Highlight and
Erase all keep working exactly as they do in a normal PDF tab.

Features:
- One tap: click the extension icon, then "Invert this PDF"
- PDFs can open in dark automatically (optional, off anytime)
- Master ON/OFF switch in the popup
- Color-safe mode keeps diagram and photo colors close to the original
- Pure invert mode
- Brightness slider for late-night reading
- Press I to toggle invert
- Right-click a PDF link and choose "Open PDF in Dark (Invert)"
- Drag and drop a PDF onto the viewer page
- Works with PDFs from the web and from your computer

Privacy: PDFs are opened locally and are never uploaded. No accounts, no
analytics, no ads, no tracking. The only stored data is your own settings.

Note: for PDFs stored on your computer, enable "Allow access to file URLs"
in the extension details page. This is an Edge requirement for every
extension that opens local files.

## Category
Productivity

## Permission justifications (paste into Partner Center)
- webNavigation: Used only to detect when a PDF is about to open, so it can be
  shown in the dark viewer instead. No browsing history is read or stored.
- storage: Saves the user's own settings (on/off, invert mode, brightness).
- contextMenus: Adds "Open PDF in Dark (Invert)" to the right-click menu on PDF links.
- Host permission file:///* : Required to open PDF files stored on the user's
  computer in the dark viewer. Local files are read only when the user opens
  a PDF, and are never uploaded or transmitted.

## Privacy policy URL
Use the PRIVACY.md file from the GitHub repository.

## Screenshots needed (1280x800 or 640x400)
1. A white PDF next to the same PDF inverted dark
2. Drawing / highlighting on an inverted PDF
3. The popup with the master ON/OFF switch
4. Color-safe mode with a diagram

## Support
GitHub Issues page of the repository.
