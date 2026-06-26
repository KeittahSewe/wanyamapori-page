function toggleVideo() {
  const video = document.getElementById("wildlifeVideo");
  const btn = document.getElementById("toggleBtn");

  if (!video.paused) {
    // Video is playing → pause and hide it
    video.pause();
    video.style.display = "none";
    btn.textContent = "Play Video";
  } else if (video.style.display === "none") {
    // Video is hidden → show and play it
    video.style.display = "block";
    video.play();
    btn.textContent = "Hide Video";
  } else {
    // Video is visible but paused → play it
    video.play();
    btn.textContent = "Hide Video";
  }
}