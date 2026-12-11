chrome.runtime.onMessage.addListener(
  (message, sender, sendResponse) => {

    if (message.type !== "NEXUS_COMMAND") return;

    async function run() {
      const tabs = await chrome.tabs.query({
        url: "https://www.youtube.com/*"
      });

      if (message.command === "OPEN_YOUTUBE") {
        if (tabs.length) {
          await chrome.tabs.update(tabs[0].id, {
            active: true
          });
        } else {
          await chrome.tabs.create({
            url: "https://www.youtube.com/"
          });
        }

        return;
      }

      if (!tabs.length) return;

      const tab = tabs.find(t => t.active) || tabs[0];

      try {
        await chrome.tabs.sendMessage(tab.id, {
          type: "YOUTUBE_ACTION",
          command: message.command
        });
      } catch (error) {
        console.log("YouTube controller not ready", error);
      }
    }

    run().catch(console.error);
    sendResponse({ received: true });
    return true;
  }
);
