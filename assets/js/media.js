// Media page: fix thumbnail aspect ratios once loaded and open items in a lightbox.
// Videos and iframes are only inserted into the page when an item is opened.
(function () {
  const items = Array.from(document.querySelectorAll(".media-item"));
  const dialog = document.querySelector(".media-lightbox");
  if (!items.length || !dialog) return;

  const stage = dialog.querySelector(".media-lb-stage");
  const caption = dialog.querySelector(".media-lb-caption");
  let current = -1;

  // Use each thumbnail's real aspect ratio so rows justify like a photo library.
  items.forEach((item) => {
    const media = item.querySelector("img, video");
    if (!media || item.hasAttribute("data-fixed-ratio")) return;
    const isVideo = media.tagName === "VIDEO";
    const setRatio = () => {
      const width = isVideo ? media.videoWidth : media.naturalWidth;
      const height = isVideo ? media.videoHeight : media.naturalHeight;
      if (width && height) item.style.setProperty("--r", (width / height).toFixed(3));
    };
    if (isVideo ? media.readyState >= 1 : media.complete) setRatio();
    else media.addEventListener(isVideo ? "loadedmetadata" : "load", setRatio, { once: true });
  });

  function render(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    const kind = item.dataset.kind;
    const full = item.dataset.full;
    let el;

    if (kind === "video") {
      el = document.createElement("video");
      el.src = full;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.preload = "metadata";
    } else if (kind === "iframe") {
      el = document.createElement("iframe");
      el.src = full;
      el.allow = "autoplay; fullscreen; picture-in-picture";
      el.allowFullscreen = true;
      el.referrerPolicy = "strict-origin-when-cross-origin";
    } else {
      el = document.createElement("img");
      el.src = full;
      el.alt = item.querySelector("img")?.alt || "";
    }
    el.className = "media-lb-content media-lb-" + kind;
    stage.replaceChildren(el);

    const figcaption = item.querySelector("figcaption");
    caption.innerHTML = figcaption ? figcaption.innerHTML : "";
    const original = item.dataset.original;
    if (original && original.includes("://")) {
      const a = document.createElement("a");
      a.href = original;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "media-lb-original";
      a.textContent = "Open original";
      caption.appendChild(a);
    }
  }

  function open(index) {
    render(index);
    if (!dialog.open) dialog.showModal();
  }

  items.forEach((item, i) => {
    item.querySelector(".media-thumb").addEventListener("click", () => open(i));
  });

  dialog.querySelector(".media-lb-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".media-lb-prev").addEventListener("click", () => render(current - 1));
  dialog.querySelector(".media-lb-next").addEventListener("click", () => render(current + 1));

  // Click outside the content closes the viewer.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target === stage) dialog.close();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") render(current - 1);
    else if (e.key === "ArrowRight") render(current + 1);
  });

  // Unload videos/iframes on close so playback stops.
  dialog.addEventListener("close", () => {
    stage.replaceChildren();
    caption.replaceChildren();
  });
})();
