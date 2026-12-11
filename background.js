"use strict";

const ALLOWED_COMMANDS = new Set([
  "OPEN_YOUTUBE",
  "PLAY",
  "PAUSE",
  "TOGGLE_PLAY",
  "NEXT",
  "PREVIOUS",
  "VOLUME_UP",
  "VOLUME_DOWN"
]);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== "NEXUS_COMMAND") return false;

  if (!ALLOWED_COMMANDS.has(message.command)) {
    sendResponse({ ok: false, error: "Unknown command" });
    return false;
  }

  (async () => {
    const youtubeTabs = await chrome.tabs.query({
      url: ["https://www.youtube.com/*", "https://youtube.com/*"]
    });

    if (message.command === "OPEN_YOUTUBE") {
      const existingTab = youtubeTabs.find(tab => tab.active) || youtubeTabs[0];

      if (existingTab) {
        await chrome.tabs.update(existingTab.id, { active: true });
        if (existingTab.windowId !== undefined) {
          await chrome.windows.update(existingTab.windowId, { focused: true });
        }
        return { ok: true, action: "focused-existing-youtube-tab" };
      }

      const created = await chrome.tabs.create({
        url: "https://www.youtube.com/",
        active: true
      });
      return { ok: true, action: "created-youtube-tab", tabId: created.id };
    }

    if (!youtubeTabs.length) {
      return {
        ok: false,
        error: "YouTube is not open. Send OPEN_YOUTUBE first."
      };
    }

    const targetTab = youtubeTabs.find(tab => tab.active) || youtubeTabs[0];

    try {
      const result = await chrome.tabs.sendMessage(targetTab.id, {
        type: "YOUTUBE_ACTION",
        command: message.command
      });
      return result || { ok: true, action: message.command };
    } catch (error) {
      console.error("Could not reach YouTube content script:", error);
      return {
        ok: false,
        error: "Reload the YouTube tab once, then try the gesture again."
      };
    }
  })().then(sendResponse).catch(error => {
    console.error("NEXUS command failed:", error);
    sendResponse({ ok: false, error: error.message || "Command failed" });
  });

  return true;
});
