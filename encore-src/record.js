(() => {
  const $ = (id) => document.getElementById(id);
  const menu = $("mobileMenuToggle");
  menu.setAttribute("aria-controls", "mobileMenu");
  new MutationObserver(() =>
    menu.setAttribute(
      "aria-label",
      menu.getAttribute("aria-expanded") === "true"
        ? "Tutup menu navigasi"
        : "Buka menu navigasi",
    ),
  ).observe(menu, { attributeFilter: ["aria-expanded"] });
  const stage = $("vinylStage"),
    btn = $("toggleVinylBtn"),
    status = $("recordStatus"),
    slot = $("spotifySlot");
  let api,
    ready = false,
    playing = false,
    queued = false,
    timer;
  const say = (text) => {
    if (status.textContent !== text) status.textContent = text;
  };
  const fallback = () => {
    if (!ready)
      say(
        "Spotify belum terhubung. Periksa internet atau buka lagu di Spotify.",
      );
  };
  setTimeout(fallback, 12000);
  function requestPlay() {
    if (!ready) {
      queued = true;
      say("Menghubungkan ke Spotify…");
      setTimeout(fallback, 6000);
      return;
    }
    if (playing) {
      api.pause();
      return;
    }
    say("Memulai Smoking Kills…");
    api.play();
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!playing) say("Tekan ▶ di pemutar Spotify untuk memulai lagu.");
    }, 3500);
  }
  btn.onclick = () => {
    document.querySelector('[data-release-tab="player"]').click();
    requestPlay();
  };
  stage.querySelector(".vinyl-disc").onclick = () => btn.click();
  window.onSpotifyIframeApiReady = (spotify) => {
    spotify.createController(
      $("spotifyMount"),
      {
        width: "100%",
        height: 152,
        uri: "spotify:track:20ciYCUgWW2cHd2o3IFqJ8",
      },
      (controller) => {
        api = controller;
        api.addListener("ready", () => {
          ready = true;
          say("Siap diputar · Smoking Kills");
          if (queued) {
            queued = false;
            requestPlay();
          }
        });
        api.addListener("playback_update", ({ data: d }) => {
          const ended = d.duration > 0 && d.position >= d.duration;
          playing = d.isPaused === false && !d.isBuffering && !ended;
          if (playing) {
            clearTimeout(timer);
            stage.classList.add("vinyl-out");
          }
          stage.classList.toggle("vinyl-spinning", playing);
          btn.setAttribute("aria-pressed", String(playing));
          btn.textContent = playing ? "Ⅱ  Jeda" : "▶  Putar Vinyl";
          say(
            playing
              ? "Sedang diputar · Smoking Kills"
              : d.isBuffering
                ? "Memuat audio…"
                : ended
                  ? "Lagu selesai"
                  : d.position > 0
                    ? "Dijeda · Smoking Kills"
                    : "Siap diputar · Smoking Kills",
          );
        });
      },
    );
  };
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.onerror = fallback;
  document.head.append(script);
})();
