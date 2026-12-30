<div align="center">

# 🌙 PDF Invert

### Read PDFs in the dark, without losing your pen.

Open PDFs with a **dark, inverted page** in Microsoft Edge and Google Chrome,
while the browser's own **Draw, Add text, Highlight and Erase** tools keep working.

[[License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[[Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)](manifest.json)
[[Version](https://img.shields.io/badge/Version-1.6.4-purple.svg)](#install)
[[Edge Add-ons](https://img.shields.io/badge/Edge%20Add--ons-In%20Review-orange.svg)](#install)
[[Tested on Edge](https://img.shields.io/badge/Tested%20on-Microsoft%20Edge-0078D7.svg)](#browser-support)
[[Tested on Chrome](https://img.shields.io/badge/Tested%20on-Google%20Chrome-4285F4.svg)](#browser-support)
[[No tracking](https://img.shields.io/badge/Tracking-None-success.svg)](PRIVACY.md)

**Free forever · No accounts · No uploads · No tracking**

> 🟢 **Now live on Microsoft Edge Add-ons:** [**Get PDF Invert**](https://microsoftedge.microsoft.com/addons/detail/pdf-invert-dark-pdf-rea/cccfojdoghbdfoedjdfjhgcbndoodfgl)
> One-click install with automatic updates.

[Normal view vs inverted view](screenshot.png)

</div>

---

## Why this exists

Edge and Chrome have dark mode for the toolbar, but **not for the PDF page itself**.
Open a textbook at 2 AM and you get a full-screen white flashlight.

Normal dark-mode extensions cannot help either, because browsers block extensions
from running inside the built-in PDF viewer.

PDF Invert works around that, without replacing the viewer:

1. The PDF opens in the browser's **own PDF viewer**, embedded in an extension page.
2. A transparent layer sits on top with `backdrop-filter: invert(1) hue-rotate(180deg)`.
3. The layer has `pointer-events: none`, so every click, pen stroke and text box
   goes straight through to the viewer underneath.

Result: dark page, original tools, annotations saved by the browser itself.

## ✨ Features

### Opening PDFs
| Feature | What it does |
| --- | --- |
| 🌙 **One-tap invert** | Click the extension icon, tap **Invert this PDF** |
| ⚡ **Auto dark opening** | PDFs open inverted automatically, optional |
| 🖱 **Right-click menu** | Right-click any PDF link → **Open PDF in Dark (Invert)** |
| 📂 **Drag and drop** | Drop a PDF onto the viewer page |
| ↩ **Original button** | Open the PDF normally again, for sites that block embedding |
| 🎛 **Master ON / OFF** | One switch in the popup, no need to disable the extension |

### How the page looks
| Feature | What it does |
| --- | --- |
| 🎨 **Color-safe mode** | Diagrams, photos and highlights keep colors close to the original |
| ◐ **Pure invert mode** | Classic black-and-white inversion |
| 🌅 **Sepia mode** | Warm, old-book tint that is softer on the eyes at night |
| ☀ **Brightness slider** | Dim the page further for a dark room |
| ◑ **Contrast slider** | Make faint scanned notes dark and readable again |
| 🔖 **Per-PDF settings** | Every PDF remembers its own mode, sepia, brightness and contrast |

### Control panel
| Feature | What it does |
| --- | --- |
| ⌃ **Hide / show toggle** | One round button hides the whole panel |
| 👻 **Auto-hide** | Panel fades away after 3 idle seconds, returns when the mouse comes near |
| ✋ **Draggable panel** | Drag it anywhere on screen, position is remembered |
| 🎨 **Themes** | Purple, Blue, Green, Orange and Pink accent colors |
| 🔢 **ON badge** | The extension icon shows **ON** while invert is active |

### Keyboard shortcuts
| Key | Action |
| --- | --- |
| `I` | Invert on / off |
| `H` | Hide / show panel |
| `S` | Sepia on / off |
| `+` / `-` | Brightness up / down |

## 📸 Showcase

| Control panel | Popup |
| --- | --- |
| [Control panel with sepia mode](showcase-panel.png) | [Extension popup](showcase-popup.png) |

## 🌐 Browser support

| Browser | Status | Notes |
| --- | --- | --- |
| **Microsoft Edge** | ✅ Tested | Full support, including Draw / Add text / Highlight. [Get it on Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/pdf-invert-dark-pdf-rea/cccfojdoghbdfoedjdfjhgcbndoodfgl) |
| **Google Chrome** | ✅ Tested | Full support |
| **Brave** | 🟡 Should work | Chromium based, install manually from the release zip |
| **Opera / Vivaldi** | 🟡 Should work | Chromium based, install manually from the release zip |
| **Firefox** | ❌ Not supported | Different extension and PDF viewer architecture |

> One universal zip works for every Chromium browser. There are no
> browser-specific builds.

## 📥 Install

### Option 1: Microsoft Edge Add-ons (recommended for Edge)

[**Get PDF Invert on Microsoft Edge Add-ons**](https://microsoftedge.microsoft.com/addons/detail/pdf-invert-dark-pdf-rea/cccfojdoghbdfoedjdfjhgcbndoodfgl)

One click, no zip, and updates arrive automatically.
After installing, for PDFs stored on your computer: open the extension's
**Details** and turn ON **Allow access to file URLs**.

### Option 2: Universal zip

1. Go to the [**Releases**](../../releases) page and download the latest
   `pdf-invert-v*.zip`. This single zip works on Edge, Chrome and other
   Chromium browsers.
2. Extract the zip to a folder you will not delete.
3. Open your browser's extensions page:
   - Edge: `edge://extensions`
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
4. Turn on **Developer mode**.
5. Click **Load unpacked** and select the extracted folder.
6. For PDFs stored on your computer: open the extension's **Details** and
   turn ON **Allow access to file URLs**. Every Chromium browser requires
   this for local files.

### Option 3: From source

```bash
git clone https://github.com/KrispyArc/PDF-Invert.git
```

Then follow steps 3 to 6 above and select the cloned folder.

## 🚀 Usage

1. Open any PDF, or click the extension icon and tap **Invert this PDF**.
2. Draw, highlight and add text exactly like a normal PDF tab.
3. Press `I` to flip between dark and original, `S` for sepia, `H` to hide the panel.
4. Use the popup for the master switch, auto-opening, color-safe and sepia defaults.

## ⚠ Known limitations

- The browser's PDF toolbar inside the page is inverted along with the
  page. The extension's own controls stay normal.
- In Pure invert mode, pen colors appear inverted on screen. Color-safe
  mode keeps them close to the original. Either way, the saved annotation
  keeps the color you selected.
- Some websites block their PDFs from being embedded. Use the **Original**
  button in the panel to open those normally.
- Annotations are saved by the browser itself, exactly like a normal PDF tab.

## 🔒 Privacy

See [PRIVACY.md](PRIVACY.md). Short version: **nothing is collected, stored
on a server, or sent anywhere.** PDFs are opened locally, and the only saved
data is your own settings.

## 💬 Support

Found a bug or have a feature idea?
Open an issue: https://github.com/KrispyArc/PDF-Invert/issues

## 🤝 Contributing

Issues and pull requests are welcome. Please keep it dependency-free:
plain HTML, CSS and JavaScript, no remote code, no analytics.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

[MIT](LICENSE) — free to use, modify and share.

---

<div align="center">

Made for everyone who reads PDFs at night. 🌙

If this saved your eyes, a ⭐ on the repo means a lot.

</div>
