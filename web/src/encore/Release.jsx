import React, { useState, useRef, useEffect } from "react";
import { track, isPlaying, loadSpotify } from "../record.mjs";
export default function Release() {
  const [playing, setPlaying] = useState(false),
    [status, setStatus] = useState(""),
    [loaded, setLoaded] = useState(false);
  const api = useRef(null),
    slot = useRef(null),
    timer = useRef(null),
    active = useRef(false);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      api.current?.destroy?.();
    },
    [],
  );
  function toggle() {
    if (api.current) {
      if (playing) api.current.pause();
      else api.current.play();
      return;
    }
    if (active.current) return;
    active.current = true;
    setLoaded(true);
    setStatus("Menghubungkan ke Spotify…");
    const fallback = () =>
      setStatus(
        "Spotify belum tersedia. Buka lagu langsung melalui tautan di bawah.",
      );
    timer.current = setTimeout(fallback, 12000);
    loadSpotify()
      .then((sdk) => {
        if (!slot.current) return;
        const mount = document.createElement("div");
        slot.current.replaceChildren(mount);
        sdk.createController(
          mount,
          { width: "100%", height: 152, uri: "spotify:track:" + track },
          (controller) => {
            controller.addListener("ready", () => {
              clearTimeout(timer.current);
              api.current = controller;
              setStatus("Tekan play di Spotify jika lagu belum mulai.");
              controller.play();
            });
            controller.addListener("playback_update", ({ data }) => {
              const on = isPlaying(data);
              setPlaying(on);
              setStatus(
                on
                  ? "Sedang diputar"
                  : data.isBuffering
                    ? "Memuat…"
                    : data.position
                      ? "Dijeda"
                      : "Siap diputar",
              );
            });
          },
        );
      })
      .catch(fallback);
  }
return (<>
        <section
          id="rilisan"
          className="bg-[#13171D]/92 backdrop-blur-md text-paperLight py-16 sm:py-24 scroll-mt-16 overflow-x-clip border-b border-paperLight/10"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div
              className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-paperLight/15 pb-6"
            >
              <div>
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch mb-2"
                >
                  01 / RILISAN TERBARU
                </p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-bold tracking-tight"
                >
                  Smoking Kills
                  <span
                    className="ml-2 inline-flex align-middle rounded border border-paperLight/40 px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-paperLight/90"
                    >E</span
                  >
                </h2>
              </div>
              <p className="font-mono text-xs text-paperLight/70">
                Single · 30 Juni 2026 · 03:15 · ℗ Netrilis Music
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">

              <div className="lg:col-span-5">
                <div
                  id="vinylStage" data-playing={playing}
                  className="vinyl-stage relative mx-auto max-w-sm lg:max-w-none pr-10 sm:pr-14"
                >

                  <div
                    onClick={toggle} className="vinyl-disc absolute top-3 bottom-3 right-3 sm:right-4 aspect-square rounded-full flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div
                      className="vinyl-inner-spin relative h-full w-full rounded-full flex items-center justify-center"
                    >
                      <div
                        className="absolute inset-0 rounded-full"
                        data-art="1"
                      ></div>
                      <div
                        className="relative h-[36%] w-[36%] rounded-full bg-signalRed border-2 border-paperLight/25 flex flex-col items-center justify-center text-center p-1 shadow-inner"
                      >
                        <span
                          className="font-display text-[10px] font-bold tracking-widest text-paperLight"
                          >SPOOR</span
                        >
                        <span
                          className="font-mono text-[7px] uppercase tracking-wider text-paperLight/85"
                          >SIDE A · 03:15</span
                        >
                        <div
                          className="mt-1 h-2.5 w-2.5 rounded-full bg-slateInk border border-paperLight/40"
                        ></div>
                      </div>
                    </div>
                  </div>


                  <div
                    id="vinylSleeve"
                    className="vinyl-sleeve-card relative z-10 rounded-sm border border-paperLight/20 bg-slateDeep p-3 shadow-2xl"
                  >
                    <div
                      className="aspect-square overflow-hidden rounded-[2px] bg-black/40 relative"
                    >
                      <img
                        src="/assets/media/489d7f55f2cd2a.jpg"
                        alt="Ilustrasi pesisir mendung bernuansa biru gelap, hijau lumut, dan rambu merah-putih terinspirasi sampul Smoking Kills"
                        className="h-full w-full object-cover max-w-full"
                      />
                      <div
                        className="absolute top-3 left-3 rounded bg-slateInk/75 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-paperLight backdrop-blur-sm"
                      >
                        SMOKING KILLS
                      </div>
                    </div>
                    <div
                      className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/70"
                    >
                      <span>33⅓ RPM · SIDE A</span>
                      <button
                        id="toggleVinylBtn" aria-pressed={playing} onClick={()=>{document.querySelector('[data-release-tab="player"]')?.click();toggle()}}
                        type="button"
                        className="rounded-full border border-butterscotch/60 px-2.5 py-1 text-[10px] font-semibold text-butterscotch hover:bg-butterscotch hover:text-slateInk transition-colors"
                      >
                        {playing?"Ⅱ Jeda":"▶ Putar Vinyl"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>


              <div className="lg:col-span-7 flex flex-col gap-6">
                <div
                  className="inline-flex w-full sm:w-auto flex-wrap gap-2 rounded-full border border-paperLight/15 bg-slateDeep/80 p-1.5"
                  role="tablist"
                  aria-label="Detail rilisan Smoking Kills"
                >
                  <button
                    type="button"
                    data-release-tab="player"
                    className="release-tab active-tab rounded-full bg-paperLight px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slateInk transition-colors"
                  >
                    Spotify Player
                  </button>
                  <button
                    type="button"
                    data-release-tab="notes"
                    className="release-tab rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paperLight/75 hover:text-paperLight transition-colors"
                  >
                    Catatan Rilis
                  </button>
                  <button
                    type="button"
                    data-release-tab="stats"
                    className="release-tab rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paperLight/75 hover:text-paperLight transition-colors"
                  >
                    Metadata
                  </button>
                </div>

                <div
                  id="tab-player"
                  className="release-panel rounded-md border border-paperLight/15 bg-slateDeep p-4 sm:p-5"
                >
                  <div
                    className="mb-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-paperLight/75"
                    >
                      OFFICIAL SPOTIFY EMBED
                    </p>
                    <a
                      href="https://open.spotify.com/album/37Y3qG25896rWczKABldFa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-butterscotch hover:underline"
                    >
                      Buka di aplikasi Spotify ↗
                    </a>
                  </div>
<div id="spotifySlot" className="spotify-slot" hidden={!loaded} ref={slot}/><p role="status" id="recordStatus">{status||'Tekan Putar Vinyl untuk memuat Spotify. Pemutaran mungkin terbatas pada pratinjau.'}</p>
                </div>

                <div
                  id="tab-notes"
                  className="release-panel hidden rounded-md border border-paperLight/15 bg-slateDeep p-5 sm:p-6"
                >
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-butterscotch mb-3"
                  >
                    EDITORIAL NOTE
                  </p>
                  <blockquote
                    className="text-lg sm:text-xl font-medium leading-relaxed text-paperLight"
                  >
                    “Forget the brooding poses and the ‘too cool to care’
                    aesthetic. We play Alternative Rock, but only because we
                    need a label to put on the posters.”
                  </blockquote>
                  <p className="mt-4 text-sm leading-relaxed text-paperLight/75">
                    <em>Smoking Kills</em> menjadi single debut SPOOR yang
                    dirilis pada 30 Juni 2026 melalui Netrilis Music. Nuansa
                    visual sampulnya memadukan lanskap pesisir mendung berwarna
                    biru-kelabu badai dengan aksen merah-putih tegas — kontras
                    yang pas dengan karakter lagu dan sikap band yang menolak
                    terlalu serius.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span
                      className="rounded-full border border-paperLight/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paperLight/80"
                      >Single #01</span
                    >
                    <span
                      className="rounded-full border border-signalRed/60 bg-signalRed/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paperLight"
                      >Explicit (E)</span
                    >
                    <span
                      className="rounded-full border border-paperLight/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paperLight/80"
                      >Durasi 03:15</span
                    >
                  </div>
                </div>

                <div
                  id="tab-stats"
                  className="release-panel hidden rounded-md border border-paperLight/15 bg-slateDeep p-5 sm:p-6"
                >
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm"
                  >
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Judul</span
                      >
                      <span className="font-medium text-paperLight text-right"
                        >Smoking Kills</span
                      >
                    </div>
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Tipe</span
                      >
                      <span className="font-medium text-paperLight text-right"
                        >Single (1 Track)</span
                      >
                    </div>
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Tanggal Rilis</span
                      >
                      <span className="font-medium text-paperLight text-right"
                        >30 Juni 2026</span
                      >
                    </div>
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Durasi</span
                      >
                      <span className="font-mono text-paperLight text-right"
                        >3:15</span
                      >
                    </div>
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Pemutaran</span
                      >
                      <span className="font-mono text-butterscotch text-right"
                        >3.952 plays</span
                      >
                    </div>
                    <div
                      className="border-b border-paperLight/10 pb-2.5 flex justify-between gap-4"
                    >
                      <span
                        className="font-mono text-[11px] uppercase text-paperLight/55"
                        >Label / ©</span
                      >
                      <span className="font-medium text-paperLight text-right"
                        >Spoor / Netrilis Music</span
                      >
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://open.spotify.com/artist/1N3I8swNljC6MYZBbGiAvt?si=ygTFFyjfQzC9D2XjznyFQA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-butterscotch px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
                  >
                    Ikuti di Spotify
                  </a>
                  <button
                    id="copySpotifyLinkBtn"
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-paperLight/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-paperLight hover:bg-paperLight/10 transition-colors"
                  >
                    Salin Tautan Lagu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
</>);
}
