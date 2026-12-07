// Gdy w systemie włączone jest "Ogranicz ruch", filmy nie startują same.
// Stoją na plakacie lub pierwszej klatce i można je uruchomić przyciskiem.
(function calmVideos() {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function calm(video) {
    if (!video.hasAttribute("autoplay")) return;
    video.removeAttribute("autoplay");
    video.autoplay = false;
    video.preload = "metadata";
    video.controls = true;
    video.pause();
  }

  document.querySelectorAll("video[autoplay]").forEach(calm);

  // filmy dokładane przez skrypty (ekrany w mapie Betfana)
  new MutationObserver((changes) => {
    changes.forEach((change) =>
      change.addedNodes.forEach((node) => {
        if (node.nodeName === "VIDEO") calm(node);
        else if (node.querySelectorAll) node.querySelectorAll("video").forEach(calm);
      })
    );
  }).observe(document.body, { childList: true, subtree: true });
})();
