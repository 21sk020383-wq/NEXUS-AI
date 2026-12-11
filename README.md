# NEXUS AI

NEXUS AI is a GitHub Pages gesture-controlled interface with an optional Chrome extension for controlling normal YouTube tabs.

## Website
Keep `index.html` at the repository root for GitHub Pages.

## Chrome extension
The files `manifest.json`, `background.js`, `nexus-bridge.js`, and `youtube-control.js` form the unpacked Chrome extension. Keep them together in one folder when loading the extension from `chrome://extensions` with Developer mode > Load unpacked.

After updating the extension files:
1. Open `chrome://extensions`.
2. Find NEXUS AI YouTube Gesture Controller and click Reload.
3. Reload the NEXUS AI GitHub Pages tab.
4. Reload any YouTube tab that was already open.
5. Start the NEXUS camera and use the YouTube gestures.

The website-to-extension message name is `NEXUS_YT_COMMAND`. The extension bridge forwards commands to the service worker using `NEXUS_COMMAND`.
