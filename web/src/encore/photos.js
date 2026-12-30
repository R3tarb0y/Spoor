const livePaths = [
  ["/assets/live/00.webp", "/assets/live/00-sm.webp"],
  ["/assets/live/01.webp", "/assets/live/01-sm.webp"],
  ["/assets/live/02.webp", "/assets/live/02-sm.webp"],
  ["/assets/live/03.webp", "/assets/live/03-sm.webp"],
  ["/assets/live/04.webp", "/assets/live/04-sm.webp"],
  ["/assets/live/05.webp", "/assets/live/05-sm.webp"],
  ["/assets/live/06.webp", "/assets/live/06-sm.webp"],
  ["/assets/live/07.webp", "/assets/live/07-sm.webp"],
  ["/assets/live/08.webp", "/assets/live/08-sm.webp"],
  ["/assets/live/09.webp", "/assets/live/09-sm.webp"],
  ["/assets/live/10.webp", "/assets/live/10-sm.webp"],
  ["/assets/live/11.webp", "/assets/live/11-sm.webp"],
];
const LIVE_PHOTOS = [
  [0, "SPOOR di atas panggung"],
  [6, "Erlang di mikrofon"],
  [8, "Jeks di panggung"],
  [9, "Obi dan gitar merah"],
  [11, "Vito di panggung"],
  [10, "Oza di bawah logo SPOOR"],
  [5, "Di balik drum"],
  [7, "Erlang bersama band"],
  [4, "Malam bersama SPOOR"],
  [1, "Di belakang proyektor"],
  [2, "Di antara penonton"],
  [3, "Dari barisan belakang"],
].map(([n, caption]) => {
  const id = String(n).padStart(2, "0");
  const crowd = n >= 1 && n <= 4;
  return {
    id: `live-${id}`,
    caption,
    category: crowd ? "crowd" : "stage",
    catLabel: crowd ? "Penonton" : "Panggung",
    photo: livePaths[n][0],
    thumb: livePaths[n][1],
  };
});
const ARCHIVE_ITEMS = [
  {
    id: "gal-band",
    category: "band",
    catLabel: "Full Band",
    caption: "SPOOR — Parking Deck Fisheye Session, Jakarta",
    photo: "/assets/media/4b10432613cdb6.jpg",
  },
  {
    id: "gal-vito",
    category: "personel",
    catLabel: "Aksi Personel",
    caption: "Vito Rakatama (Guitar) — Melawai Mid-Air Shot",
    photo: "/assets/media/4a3e8ceb1edb0f.jpg",
  },
  {
    id: "gal-erlangga",
    category: "personel",
    catLabel: "Aksi Personel",
    caption: "Erlangga (Vocals) — Melawai Mid-Air Shot",
    photo: "/assets/media/8968ed46236698.jpg",
  },
  {
    id: "gal-robin",
    category: "personel",
    catLabel: "Aksi Personel",
    caption: "Robin Kenobi (Guitar) — Melawai Mid-Air Shot",
    photo: "/assets/media/e172bf65a93134.jpg",
  },
  {
    id: "gal-jacky",
    category: "personel",
    catLabel: "Aksi Personel",
    caption: "Jacky (Bass) — Melawai Mid-Air Shot",
    photo: "/assets/media/c761bbcc1d8953.jpg",
  },
  {
    id: "gal-rifki",
    category: "personel",
    catLabel: "Aksi Personel",
    caption: "Rifki (Drums) — Melawai Mid-Air Shot",
    photo: "/assets/media/7cdf3ad8a6e46d.jpg",
  },
];
const GALLERY_ITEMS = [...LIVE_PHOTOS, ...ARCHIVE_ITEMS];
export function initPhotos(){
(() => {
  document.querySelector("[data-live-count]").textContent = LIVE_PHOTOS.length;
  const track = document.querySelector(".ticker-track");
  const toggle = document.querySelector("#pauseRibbon");
  const strip = document.createElement("span");
  for (const title of [
    "SPOOR LIVE",
    `${LIVE_PHOTOS.length} FOTO KONSER ↗`,
    "SMOKING KILLS",
    "ORGANIZED CHAOS",
    "JAKARTA • ALT ROCK",
    "NOT ABOUT TRAINS",
  ]) {
    const word = document.createElement("span");
    word.textContent = title;
    strip.append(word);
  }
  track.append(
    strip,
    strip.cloneNode(true),
    strip.cloneNode(true),
    strip.cloneNode(true),
  );
  function pause(on) {
    track.style.animationPlayState = on ? "paused" : "running";
    toggle.textContent = on ? "▶" : "Ⅱ";
    toggle.setAttribute(
      "aria-label",
      on ? "Jalankan teks berjalan" : "Jeda teks berjalan",
    );
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  pause(reduced.matches);
  reduced.addEventListener("change", (e) => pause(e.matches));
  toggle.onclick = () => pause(track.style.animationPlayState !== "paused");
})();  let currentGalleryFilter = "all";
  let currentLightboxIndex = -1;
  // 7. GALLERY + LIGHTBOX
  function getFilteredGallery() {
    if (currentGalleryFilter === "live") return LIVE_PHOTOS;
    if (currentGalleryFilter === "archive") return ARCHIVE_ITEMS;
    if (currentGalleryFilter === "all") return GALLERY_ITEMS;
    return LIVE_PHOTOS.filter((item) => item.category === currentGalleryFilter);
  }

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    const items = getFilteredGallery();
    grid.replaceChildren(
      ...items.map((item, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.dataset.galleryIdx = idx;
        card.dataset.shot = item.id;
        const img = new Image();
        img.src = item.thumb || item.photo;
        img.alt = item.caption;
        img.loading = "lazy";
        img.decoding = "async";
        const text = document.createElement("span");
        text.textContent = item.caption;
        const number = document.createElement("b");
        number.textContent =
          String(idx + 1).padStart(2, "0") + " / " + item.catLabel;
        card.append(img, number, text);
        return card;
      }),
    );

    grid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openLightbox(Number(btn.getAttribute("data-gallery-idx"))),
      );
    });
  }

  function openLightbox(idx) {
    const items = getFilteredGallery();
    if (!items[idx]) return;
    currentLightboxIndex = idx;
    updateLightbox();
    const ov = document.getElementById("lightboxOverlay");
    ov.classList.remove("hidden");
    ov.classList.add("flex");
    document.body.style.overflow = "hidden";
    document.getElementById("closeLightboxBtn").focus({ preventScroll: true });
  }

  function updateLightbox() {
    const items = getFilteredGallery();
    const item = items[currentLightboxIndex];
    if (!item) return;
    document.getElementById("lightboxImg").src = item.photo;
    document.getElementById("lightboxImg").alt = item.caption;
    document.getElementById("lightboxCaption").textContent = item.caption;
    document.getElementById("lightboxMeta").textContent =
      `${String(currentLightboxIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")} · ${item.catLabel.toUpperCase()}`;
  }

  function closeLightbox() {
    const ov = document.getElementById("lightboxOverlay");
    ov.classList.add("hidden");
    ov.classList.remove("flex");
    document.body.style.overflow = "";
    document
      .querySelector(`[data-gallery-idx="${currentLightboxIndex}"]`)
      ?.focus({ preventScroll: true });
  }

  const filters = document.getElementById("photoFilters");
  for (const [key, label] of Object.entries({
    all: "Semua",
    live: "Konser",
    stage: "Panggung",
    crowd: "Penonton",
    archive: "Arsip",
  })) {
    const filter = document.createElement("button");
    filter.type = "button";
    filter.dataset.galleryFilter = key;
    filter.textContent = label;
    filter.setAttribute("aria-pressed", String(key === currentGalleryFilter));
    filters.append(filter);
    filter.onclick = () => {
      currentGalleryFilter = key;
      for (const el of filters.children)
        el.setAttribute("aria-pressed", String(el === filter));
      renderGallery();
    };
  }

  document
    .getElementById("closeLightboxBtn")
    .addEventListener("click", closeLightbox);
  document
    .getElementById("lightboxBackdrop")
    .addEventListener("click", closeLightbox);
  document.getElementById("prevLightboxBtn").addEventListener("click", () => {
    const len = getFilteredGallery().length;
    currentLightboxIndex = (currentLightboxIndex - 1 + len) % len;
    updateLightbox();
  });
  document.getElementById("nextLightboxBtn").addEventListener("click", () => {
    const len = getFilteredGallery().length;
    currentLightboxIndex = (currentLightboxIndex + 1) % len;
    updateLightbox();
  });

(() => {
  const photo = document.getElementById("lightboxImg");
  const prev = document.getElementById("prevLightboxBtn");
  const next = document.getElementById("nextLightboxBtn");
  prev.textContent = "← Sebelum";
  next.textContent = "Berikut →";
  prev.setAttribute("aria-label", "Foto sebelumnya");
  next.setAttribute("aria-label", "Foto berikutnya");
  document.getElementById("lightboxMeta").setAttribute("aria-live", "polite");
  let start;
  const reset = () => {
    start = null;
  };
  const overlay = document.getElementById("lightboxOverlay");
  overlay.addEventListener(
    "touchstart",
    (e) => {
      start =
        e.target === photo && e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  overlay.addEventListener("touchcancel", reset);
  overlay.addEventListener(
    "touchend",
    (e) => {
      const origin = start;
      reset();
      if (!origin || e.touches.length || overlay.classList.contains("hidden"))
        return;
      const end = e.changedTouches[0];
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (e.cancelable) e.preventDefault();
      (dx < 0 ? next : prev).click();
    },
    { passive: false },
  );
})();
renderGallery();return {closeLightbox,move(step){const n=getFilteredGallery().length;currentLightboxIndex=(currentLightboxIndex+step+n)%n;updateLightbox()}};}