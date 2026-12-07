# Privacy Policy

Last updated: 7 December 2026

Zen Browser Tab Switcher is a browser extension that lets you search and switch tabs from an overlay. This policy describes the information the extension handles.

The extension has no analytics, no accounts, and no servers of its own. It does not transmit personal data to the developer or to any other party. The Firefox add-on manifest declares data collection as none (`data_collection_permissions.required` is `["none"]`).

## Open tabs

When you open the switcher, the extension reads the tabs already open in your browser: tab id, window id, title, URL, and favicon URL. It uses that list to show and filter tabs, switch to a tab, or close a tab.

The list, and anything you type in the search field, stays in memory for that session. It is not written to storage and is not sent off your device. Closing the overlay discards it.

## Settings

Your preferences are stored with the browser’s sync storage (`storage.sync`):

- keyboard shortcuts
- whether title or URL is matched first
- whether the new tab page is replaced by the switcher
- optional CSS you enter in settings (limited to 50 KB)

If Firefox Sync or Chrome Sync is turned on, the browser may copy that storage to your sync account under the browser maker’s own privacy policy. The extension author does not receive it.

Settings remain until you change them, clear the extension’s data, or remove the extension. Copies held by browser sync follow your browser account.

## Favicons

Icons are shown from the favicon URL the browser already stores for each tab. The browser may load that image. The extension does not send your tab list to the sites that host those icons.

## Pages the extension runs on

A content script runs on ordinary web pages so the overlay can appear. It does not read page text, form fields, passwords, or cookies. Browser pages such as `about:` and `chrome://` do not load the content script.

## Console messages

Errors and other diagnostic notes are written to the browser’s developer console on your device. They are not transmitted.

## Permissions

- **tabs** - list, focus, and close tabs
- **storage** - save the settings above
- **access to all web addresses** - inject the overlay on ordinary web pages
- **a keyboard command** - open the switcher

## Sharing

The extension does not sell or share data. The only copy of settings that can leave the device is the one your browser’s own sync feature stores, if you have that feature turned on.

## Changes

Updates to this policy are committed to this file.

## Contact

Open an issue on this repository, or join the [Discord](https://the-dont-be-evil-company.com/discord).
