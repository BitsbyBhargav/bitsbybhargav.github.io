/* Essential content and navigation work without JavaScript. */
"use strict";

document.querySelectorAll("[data-video]").forEach((shell) => {
  const video = shell.querySelector("video");
  const start = shell.querySelector(".video-start");
  const status = shell.parentElement.querySelector(".video-status");
  if (!video || !start) return;
  // There is deliberately no video src in HTML: no transfer before a gesture.
  shell.classList.add("is-ready");
  start.addEventListener("click", async () => {
    if (!video.getAttribute("src")) {
      video.src = video.dataset.src;
      video.load();
    }
    video.controls = true;
    video.removeAttribute("aria-hidden");
    start.hidden = true;
    shell.classList.remove("is-ready");
    status.textContent = "Loading the product walkthrough…";
    try {
      await video.play();
      status.textContent = "";
      video.focus({ preventScroll: true });
    } catch {
      status.textContent =
        "Playback could not start. Use the video controls or open the video below.";
    }
  });
  video.addEventListener("error", () => {
    status.textContent =
      "The video could not load. You can read the walkthrough below or try opening the video directly.";
  });
});
