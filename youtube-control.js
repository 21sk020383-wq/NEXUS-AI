
chrome.runtime.onMessage.addListener((message) => {
  if (message.type !== "YOUTUBE_ACTION") return;

  const getVideo = () => document.querySelector("video");

  function next() {
    const video = getVideo();
    const button = document.querySelector(
      ".ytp-next-button"
    );

    if (button && !button.disabled) {
      button.click();
      return;
    }

    // No playlist next button: open first recommended video
    const recommended = [
      ...document.querySelectorAll(
        "ytd-compact-video-renderer a#thumbnail"
      )
    ].find(a => a.href.includes("/watch?v="));

    if (recommended) {
      location.href = recommended.href;
    }
  }

  function previous() {
    const button = document.querySelector(
      ".ytp-prev-button"
    );

    if (button && !button.disabled) {
      button.click();
      return;
    }

    history.back();
  }

  function play() {
    const video = getVideo();
    if (video) video.play().catch(() => {});
  }

  function pause() {
    const video = getVideo();
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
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

  switch (message.command) {
    case "NEXT": next(); break;
    case "PREVIOUS": previous(); break;
    case "PLAY": play(); break;
    case "PAUSE": pause(); break;
    case "VOLUME_UP": volume(0.1); break;
    case "VOLUME_DOWN": volume(-0.1); break;
  }
});
