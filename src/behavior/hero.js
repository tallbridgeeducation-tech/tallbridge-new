const video = document.querySelector('.hero video:not(.video-extension)');
const extension = document.querySelector('.video-extension');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const portraitVideo = window.matchMedia('(max-width: 640px)');
function updatePosters() {
  const poster = portraitVideo.matches ? 'media/hero-poster-mobile.webp' : 'media/hero-poster.webp';
  video.poster = poster;
  extension.poster = poster;
}
updatePosters();
portraitVideo.addEventListener('change', () => {
  updatePosters();
  extension.load();
  video.load();
  updatePlayback();
});

function updatePlayback() {
  if (reducedMotion.matches) {
    video.autoplay = false;
    video.pause();
    extension.pause();
  } else {
    video.autoplay = true;
    video.play().catch(() => {}); // The poster remains available if autoplay is blocked.
  }
}

function syncExtension() {
  if (reducedMotion.matches || video.paused) {
    extension.pause();
    return;
  }
  extension.currentTime = video.currentTime;
  extension.play().catch(() => {});
}

video.addEventListener('playing', syncExtension);
video.addEventListener('pause', () => extension.pause());
video.addEventListener('timeupdate', () => {
  if (extension.readyState > 0 && Math.abs(extension.currentTime - video.currentTime) > 0.25) {
    extension.currentTime = video.currentTime;
  }
});
reducedMotion.addEventListener('change', updatePlayback);
updatePlayback();
