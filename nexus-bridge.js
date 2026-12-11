window.addEventListener("message", event => {

  if (event.source !== window) return;

  if (event.data?.type !== "NEXUS_YT_COMMAND") {
    return;
  }

  const allowed = [
    "OPEN_YOUTUBE",
    "PLAY",
    "PAUSE",
    "NEXT",
    "PREVIOUS",
    "VOLUME_UP",
    "VOLUME_DOWN"
  ];

  if (!allowed.includes(event.data.command)) return;

  chrome.runtime.sendMessage({
    type: "NEXUS_COMMAND",
    command: event.data.command
  });
});
