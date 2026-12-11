"use strict";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== "YOUTUBE_ACTION") return false;

  const video = document.querySelector("video");
  const command = message.command;

  if (!video) {
    sendResponse({ ok: false, error: "No YouTube video element was found." });
    return false;
  }

  const clickPlayerButton = (selector) => {
    const button = document.querySelector(selector);
    if (button && !button.disabled) {
      button.click();
      return true;
    }
    return false;
  };

  const play = () => {
    video.play().catch(error => {
      console.warn("YouTube play was blocked:", error);
    });
  };

  const next = () => {
    if (clickPlayerButton(".ytp-next-button")) return;

    const recommended = [...document.querySelectorAll(
      "ytd-compact-video-renderer a#thumbnail"
    )].find(anchor => anchor.href.includes("/watch?v="));

    if (recommended) {
      window.location.href = recommended.href;
    } else {
      console.warn("No next video or recommendation was found.");
    }
  };

  const previous = () => {
    if (clickPlayerButton(".ytp-prev-button")) return;
    window.history.back();
  };

  switch (command) {
    case "PLAY":
      play();
      break;

    case "PAUSE":
      video.pause();
      break;

    case "TOGGLE_PLAY":
      if (video.paused || video.ended) play();
      else video.pause();
      break;

    case "NEXT":
      next();
      break;

    case "PREVIOUS":
      previous();
      break;

    case "VOLUME_UP":
      video.volume = Math.min(1, video.volume + 0.1);
      video.muted = false;
      break;

    case "VOLUME_DOWN":
      video.volume = Math.max(0, video.volume - 0.1);
      video.muted = false;
      break;

    default:
      sendResponse({ ok: false, error: "Unsupported YouTube action." });
      return false;
  }

  sendResponse({ ok: true, action: command });
  return false;
});
