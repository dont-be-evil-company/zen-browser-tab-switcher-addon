<div align="center">

![Logo](./icons/icon.svg)

# 🔍 Zen Browser Tab Switcher

<p></p>

A minimal tab management extension for Zen Browser and Google Chrome.

<p></p>

![Screenshot][screenshot]

</div>

## 🔧 Usage

- **Keyboard Shortcuts**:
  - `Alt+T` (Windows/Linux) or `Ctrl+T` (macOS): Open search (configurable in settings)
  - `↑/↓`: Navigate through tabs (configurable in settings)
  - `ctrl+x`: Close selected tab (configurable in settings)
  - `Enter`: Switch to selected tab or upmost tab if none selected
  - `Esc`: Close search (configurable in settings)

The overlay runs on normal web pages. Browser pages such as `about:` in Zen, and `chrome://` pages and the Chrome Web Store in Chrome, do not allow the content script to load. Turn on **Replace the new tab page with the tab switcher** in the extension settings to open the switcher for new tabs.

## 🚀 Installation

### Zen Browser

[Firefox Add-ons Store](https://addons.mozilla.org/en-US/firefox/addon/zen-browser-tab-switcher/)

Zen still needs a background page. `kimbia zip` adds that page to the package. Chrome reports `background.page` as an error, so the folder you load unpacked does not include it.

### Google Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Choose **Load unpacked** and select this folder.
4. Open `chrome://extensions/shortcuts` and confirm **Open tab switcher omnibar** is set to `Alt+T` (Windows/Linux) or `Ctrl+T` (macOS). Reload the extension if Chrome still shows the old `background.page` error.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

See [PRIVACY.md](PRIVACY.md) for how the extension handles tab data and settings.

[screenshot]: screenshot.webp
