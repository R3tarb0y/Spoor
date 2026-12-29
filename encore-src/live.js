const livePaths = [
  ["assets/live/00.webp", "assets/live/00-sm.webp"],
  ["assets/live/01.webp", "assets/live/01-sm.webp"],
  ["assets/live/02.webp", "assets/live/02-sm.webp"],
  ["assets/live/03.webp", "assets/live/03-sm.webp"],
  ["assets/live/04.webp", "assets/live/04-sm.webp"],
  ["assets/live/05.webp", "assets/live/05-sm.webp"],
  ["assets/live/06.webp", "assets/live/06-sm.webp"],
  ["assets/live/07.webp", "assets/live/07-sm.webp"],
  ["assets/live/08.webp", "assets/live/08-sm.webp"],
  ["assets/live/09.webp", "assets/live/09-sm.webp"],
  ["assets/live/10.webp", "assets/live/10-sm.webp"],
  ["assets/live/11.webp", "assets/live/11-sm.webp"],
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
})();
