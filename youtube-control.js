chrome.runtime.onMessage.addListener(message => {

  if (message.type !== "YOUTUBE_ACTION") return;

  const command = message.command;

  function getVideo() {
    return document.querySelector("video");
  }

  function next() {
    const button =
      document.querySelector(".ytp-next-button") ||
      document.querySelector('button[aria-label^="Next"]');

    if (button) button.click();
  }

  function previous() {
    const button =
      document.querySelector(".ytp-prev-button") ||
      document.querySelector('button[aria-label^="Previous"]');

    if (button) button.click();
  }

  function play() {
    const video = getVideo();

    if (video) {
      video.play().catch(() => {});
      return;
    }

    const firstVideo =
      document.querySelector(
        "ytd-rich-grid-media a#thumbnail"
      );

    if (firstVideo) firstVideo.click();
  }

  function pause() {
    const video = getVideo();

    if (video) {
      if (!video.paused) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    }
  }

  function volume(amount) {
    const video = getVideo();

    if (!video) return;

    video.volume = Math.max(
      0,
      Math.min(1, video.volume + amount)
    );

    video.muted = false;
  }

  switch (command) {
    case "PLAY":
      play();
      break;

    case "PAUSE":
      pause();
      break;

    case "NEXT":
      next();
      break;

    case "PREVIOUS":
      previous();
      break;

    case "VOLUME_UP":
      volume(0.1);
      break;

    case "VOLUME_DOWN":
      volume(-0.1);
      break;
  }
});
