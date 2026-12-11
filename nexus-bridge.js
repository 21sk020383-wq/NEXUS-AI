(() => {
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

  console.info("NEXUS YouTube Bridge Ready");

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;

    const data = event.data;
    if (!data || data.source !== "NEXUS_AI") return;
    if (data.type !== "NEXUS_YT_COMMAND") return;
    if (!ALLOWED_COMMANDS.has(data.command)) {
      console.warn("NEXUS ignored unknown YouTube command:", data.command);
      return;
    }

    console.info("NEXUS forwarding YouTube command:", data.command);

    chrome.runtime.sendMessage({
      type: "NEXUS_COMMAND",
      command: data.command
    }).then((response) => {
      if (response?.ok) {
        console.info("NEXUS extension handled:", data.command);
      } else {
        console.warn("NEXUS extension response:", response);
      }
    }).catch((error) => {
      console.error(
        "NEXUS could not contact the extension. Check that it is enabled and reload this page.",
        error
      );
    });
  });
})();
