import React from "react";
export default function Soundcheck(){
return (<>
        <section
          id="soundcheck"
          className="border-b border-paperLight/10 bg-[#101318]/92 backdrop-blur-md text-paperLight py-16 sm:py-20 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div
              className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-signalRed mb-2"
                >
                  02 / LIVE RHYTHM STAGE &amp; SOUNDCHECK
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">
                  Crawling Back Home
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-paperLight/75">
                  Mainkan lima jalur instrumen, coba pedal efek, atau masuk
                  dengan rekaman sendiri.
                </p>
              </div>
              <button
                type="button"
                id="stageToggle"
                aria-expanded="false"
                aria-controls="studio"
              >
                Buka panggung ＋
              </button>
            </div>
            <div id="studio" hidden>
              <div className="mb-6 flex flex-wrap items-center gap-2.5">
                <button
                  id="jamToggleBtn"
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-signalRed px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
                >
                  <span id="jamIcon">▶</span>
                  <span id="jamLabel">Mulai Jam Loop</span>
                </button>
                <button
                  id="muteAudioBtn"
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-paperLight/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight/85 hover:bg-paperLight/10 transition-colors"
                >
                  <span id="muteLabel">Audio: ON</span>
                </button>
              </div>


              <div
                className="mb-8 rounded-md border border-butterscotch/35 bg-[#0C0F14] p-4 sm:p-5 shadow-2xl"
              >

                <div
                  className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-paperLight/15 pb-4"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      id="rgPlayBtn"
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full bg-butterscotch px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
                    >
                      <span id="rgPlayIcon">▶</span>
                      <span id="rgPlayLabel">Full Play</span>
                    </button>
                    <button
                      id="rgRestartBtn"
                      type="button"
                      className="rounded-full border border-paperLight/25 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight/80 hover:border-butterscotch transition-colors"
                    >
                      ↺ Ulang
                    </button>
                    <label
                      htmlFor="rgAudioFileInput"
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-signalRed/70 bg-signalRed/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.11em] text-paperLight hover:bg-signalRed/30 transition-colors"
                    >
                      <span>🎵 Muat WAV / MP3 Asli</span>
                      <input
                        id="rgAudioFileInput"
                        type="file"
                        accept="audio/*"
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      id="rgAutoBtn"
                      type="button"
                      aria-pressed="true"
                      className="rounded-full bg-moss px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paperLight transition-colors"
                    >
                      Auto-Play: ON
                    </button>
                    <button
                      id="rgPolishBtn"
                      type="button"
                      aria-pressed="true"
                      className="rounded-full border border-butterscotch/50 bg-butterscotch/15 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-butterscotch transition-colors"
                    >
                      Smooth Polish: ON
                    </button>
                  </div>
                </div>


                <div
                  className="mb-4 rounded border border-paperLight/15 bg-[#11161E] p-3.5"
                >
                  <div
                    className="mb-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-butterscotch"
                        >MULTI-STEM DECK</span
                      >
                      <span
                        id="stemCountBadge"
                        className="rounded bg-paperLight/10 px-2 py-0.5 font-mono text-[10px] text-paperLight/75"
                        >0/4 Stem Dimuat</span
                      >
                      <span
                        className="hidden sm:inline font-mono text-[10px] text-paperLight/45"
                        >· Miss di Manual = Volume stem drop ala Guitar
                        Hero</span
                      >
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="rgMultiStemBatchInput"
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-butterscotch/60 bg-butterscotch/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-butterscotch hover:bg-butterscotch/25 transition-colors"
                      >
                        <span>📂 Muat 4 Stem Sekaligus</span>
                        <input
                          id="rgMultiStemBatchInput"
                          type="file"
                          accept="audio/*"
                          multiple
                          className="hidden"
                        />
                      </label>
                      <button
                        id="rgMissDropBtn"
                        type="button"
                        aria-pressed="true"
                        className="rounded-full border border-signalRed/60 bg-signalRed/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-paperLight hover:bg-signalRed/35 transition-colors"
                      >
                        Miss Drop: ON
                      </button>
                      <button
                        id="rgClearStemsBtn"
                        type="button"
                        className="hidden rounded-full border border-paperLight/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-paperLight/70 hover:text-paperLight transition-colors"
                      >
                        Reset Stem
                      </button>
                    </div>
                  </div>

                  <div
                    id="stemRackGrid"
                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
                  >

                    <div
                      data-stem-card="vocals"
                      className="rounded border border-paperLight/15 bg-[#0B0E14] p-2.5 transition-colors"
                    >
                      <div
                        className="flex items-center justify-between gap-2 mb-1.5"
                      >
                        <div className="min-w-0">
                          <span
                            className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-butterscotch"
                            >VOCALS</span
                          >
                          <span
                            className="block font-mono text-[9px] text-paperLight/50 truncate"
                            >Erlangga · Lane [2]</span
                          >
                        </div>
                        <label
                          className="cursor-pointer shrink-0 rounded border border-paperLight/20 bg-paperLight/5 px-2 py-0.5 font-mono text-[9px] uppercase text-paperLight/85 hover:border-butterscotch transition-colors"
                        >
                          <span data-stem-upload-label="vocals">+ File</span>
                          <input
                            type="file"
                            accept="audio/*"
                            data-stem-input="vocals"
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          data-stem-file="vocals"
                          className="font-mono text-[9px] text-paperLight/45 truncate"
                          >Belum dimuat (Synth)</span
                        >
                        <span
                          data-stem-state="vocals"
                          className="shrink-0 font-mono text-[9px] font-bold text-paperLight/60"
                          >100%</span
                        >
                      </div>
                      <div
                        className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-paperLight/10"
                      >
                        <div
                          data-stem-bar="vocals"
                          className="h-full w-full rounded-full bg-butterscotch transition-all duration-100"
                        ></div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          data-stem-mute="vocals"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-signalRed transition-colors"
                        >
                          M
                        </button>
                        <button
                          type="button"
                          data-stem-solo="vocals"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-butterscotch transition-colors"
                        >
                          S
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="100"
                          data-stem-vol="vocals"
                          aria-label="Volume stem Vocals"
                          className="flex-1 accent-butterscotch cursor-pointer h-1"
                        />
                      </div>
                    </div>


                    <div
                      data-stem-card="guitar"
                      className="rounded border border-paperLight/15 bg-[#0B0E14] p-2.5 transition-colors"
                    >
                      <div
                        className="flex items-center justify-between gap-2 mb-1.5"
                      >
                        <div className="min-w-0">
                          <span
                            className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-signalRed"
                            >GUITAR</span
                          >
                          <span
                            className="block font-mono text-[9px] text-paperLight/50 truncate"
                            >Vito &amp; Robin · Lane [1][3]</span
                          >
                        </div>
                        <label
                          className="cursor-pointer shrink-0 rounded border border-paperLight/20 bg-paperLight/5 px-2 py-0.5 font-mono text-[9px] uppercase text-paperLight/85 hover:border-signalRed transition-colors"
                        >
                          <span data-stem-upload-label="guitar">+ File</span>
                          <input
                            type="file"
                            accept="audio/*"
                            data-stem-input="guitar"
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          data-stem-file="guitar"
                          className="font-mono text-[9px] text-paperLight/45 truncate"
                          >Belum dimuat (Synth)</span
                        >
                        <span
                          data-stem-state="guitar"
                          className="shrink-0 font-mono text-[9px] font-bold text-paperLight/60"
                          >100%</span
                        >
                      </div>
                      <div
                        className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-paperLight/10"
                      >
                        <div
                          data-stem-bar="guitar"
                          className="h-full w-full rounded-full bg-signalRed transition-all duration-100"
                        ></div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          data-stem-mute="guitar"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-signalRed transition-colors"
                        >
                          M
                        </button>
                        <button
                          type="button"
                          data-stem-solo="guitar"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-butterscotch transition-colors"
                        >
                          S
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="100"
                          data-stem-vol="guitar"
                          aria-label="Volume stem Guitar"
                          className="flex-1 accent-signalRed cursor-pointer h-1"
                        />
                      </div>
                    </div>


                    <div
                      data-stem-card="bass"
                      className="rounded border border-paperLight/15 bg-[#0B0E14] p-2.5 transition-colors"
                    >
                      <div
                        className="flex items-center justify-between gap-2 mb-1.5"
                      >
                        <div className="min-w-0">
                          <span
                            className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B9BD5]"
                            >BASS</span
                          >
                          <span
                            className="block font-mono text-[9px] text-paperLight/50 truncate"
                            >Jacky · Lane [4]</span
                          >
                        </div>
                        <label
                          className="cursor-pointer shrink-0 rounded border border-paperLight/20 bg-paperLight/5 px-2 py-0.5 font-mono text-[9px] uppercase text-paperLight/85 hover:border-[#5B9BD5] transition-colors"
                        >
                          <span data-stem-upload-label="bass">+ File</span>
                          <input
                            type="file"
                            accept="audio/*"
                            data-stem-input="bass"
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          data-stem-file="bass"
                          className="font-mono text-[9px] text-paperLight/45 truncate"
                          >Belum dimuat (Synth)</span
                        >
                        <span
                          data-stem-state="bass"
                          className="shrink-0 font-mono text-[9px] font-bold text-paperLight/60"
                          >100%</span
                        >
                      </div>
                      <div
                        className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-paperLight/10"
                      >
                        <div
                          data-stem-bar="bass"
                          className="h-full w-full rounded-full bg-[#2B6CB0] transition-all duration-100"
                        ></div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          data-stem-mute="bass"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-signalRed transition-colors"
                        >
                          M
                        </button>
                        <button
                          type="button"
                          data-stem-solo="bass"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-butterscotch transition-colors"
                        >
                          S
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="100"
                          data-stem-vol="bass"
                          aria-label="Volume stem Bass"
                          className="flex-1 accent-cobalt cursor-pointer h-1"
                        />
                      </div>
                    </div>


                    <div
                      data-stem-card="drums"
                      className="rounded border border-paperLight/15 bg-[#0B0E14] p-2.5 transition-colors"
                    >
                      <div
                        className="flex items-center justify-between gap-2 mb-1.5"
                      >
                        <div className="min-w-0">
                          <span
                            className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#D49B54]"
                            >DRUMS</span
                          >
                          <span
                            className="block font-mono text-[9px] text-paperLight/50 truncate"
                            >Rifki · Lane [5]</span
                          >
                        </div>
                        <label
                          className="cursor-pointer shrink-0 rounded border border-paperLight/20 bg-paperLight/5 px-2 py-0.5 font-mono text-[9px] uppercase text-paperLight/85 hover:border-[#D49B54] transition-colors"
                        >
                          <span data-stem-upload-label="drums">+ File</span>
                          <input
                            type="file"
                            accept="audio/*"
                            data-stem-input="drums"
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          data-stem-file="drums"
                          className="font-mono text-[9px] text-paperLight/45 truncate"
                          >Belum dimuat (Synth)</span
                        >
                        <span
                          data-stem-state="drums"
                          className="shrink-0 font-mono text-[9px] font-bold text-paperLight/60"
                          >100%</span
                        >
                      </div>
                      <div
                        className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-paperLight/10"
                      >
                        <div
                          data-stem-bar="drums"
                          className="h-full w-full rounded-full bg-[#B87B32] transition-all duration-100"
                        ></div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          data-stem-mute="drums"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-signalRed transition-colors"
                        >
                          M
                        </button>
                        <button
                          type="button"
                          data-stem-solo="drums"
                          className="rounded border border-paperLight/20 px-2 py-0.5 font-mono text-[9px] font-bold text-paperLight/75 hover:border-butterscotch transition-colors"
                        >
                          S
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="100"
                          data-stem-vol="drums"
                          aria-label="Volume stem Drums"
                          className="flex-1 accent-butterscotch cursor-pointer h-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>


                <div
                  className="mb-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 font-mono text-[11px]"
                >
                  <div
                    className="rounded bg-[#141921] px-3 py-2 border border-paperLight/10"
                  >
                    <span
                      className="block text-[9px] uppercase tracking-widest text-paperLight/50"
                      >Sumber Audio</span
                    >
                    <span
                      id="rgSourceBadge"
                      className="font-semibold text-butterscotch truncate block"
                      >Synth Demo (132 BPM)</span
                    >
                  </div>
                  <div
                    className="rounded bg-[#141921] px-3 py-2 border border-paperLight/10"
                  >
                    <span
                      className="block text-[9px] uppercase tracking-widest text-paperLight/50"
                      >Bagian Lagu</span
                    >
                    <span
                      id="rgSectionBadge"
                      className="font-semibold text-paperLight truncate block"
                      >00:00 · Intro Riff</span
                    >
                  </div>
                  <div
                    className="rounded bg-[#141921] px-3 py-2 border border-paperLight/10"
                  >
                    <span
                      className="block text-[9px] uppercase tracking-widest text-paperLight/50"
                      >Skor / Combo</span
                    >
                    <span
                      id="rgScoreBadge"
                      className="font-semibold text-paperLight"
                      >0 · 0x</span
                    >
                  </div>
                  <div
                    className="rounded bg-[#141921] px-3 py-2 border border-paperLight/10"
                  >
                    <span
                      className="block text-[9px] uppercase tracking-widest text-paperLight/50"
                      >Timing</span
                    >
                    <span
                      id="rgJudgeBadge"
                      className="font-semibold text-butterscotch"
                      >SIAP MAIN</span
                    >
                  </div>
                </div>


                <div
                  className="rg-highway-3d relative h-72 sm:h-80 w-full overflow-hidden rounded border border-paperLight/15 bg-[#080A0E]"
                >
                  <canvas id="rgCanvas" className="h-full w-full block"></canvas>

                  <div
                    id="rgLyricCue"
                    className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-slateInk/85 border border-paperLight/15 px-4 py-1 font-mono text-[11px] text-paperLight/90 backdrop-blur-sm whitespace-nowrap max-w-[92%] truncate"
                  >
                    Tekan “Full Play” atau muat CRAWLING BACK HOME FIX.wav
                  </div>
                </div>


                <div
                  className="mt-3 flex items-center gap-3 font-mono text-[10px] text-paperLight/65"
                >
                  <span id="rgTimeCur">00:00</span>
                  <input
                    id="rgScrub"
                    type="range"
                    min="0"
                    max="263"
                    defaultValue="0"
                    step="0.5"
                    className="flex-1 accent-butterscotch cursor-pointer"
                    aria-label="Posisi lagu Crawling Back Home"
                  />
                  <span id="rgTimeDur">04:23</span>
                </div>

                <div className="mt-3 grid grid-cols-5 gap-2">
                  <button
                    type="button"
                    data-rg-lane="0"
                    className="rg-tap-pad rounded bg-signalRed/25 border border-signalRed/60 py-2 font-mono text-[10px] font-bold text-paperLight active:scale-95 transition-transform"
                  >
                    [1] VITO
                  </button>
                  <button
                    type="button"
                    data-rg-lane="1"
                    className="rg-tap-pad rounded bg-butterscotch/25 border border-butterscotch/60 py-2 font-mono text-[10px] font-bold text-paperLight active:scale-95 transition-transform"
                  >
                    [2] ERL
                  </button>
                  <button
                    type="button"
                    data-rg-lane="2"
                    className="rg-tap-pad rounded bg-moss/40 border border-moss py-2 font-mono text-[10px] font-bold text-paperLight active:scale-95 transition-transform"
                  >
                    [3] ROBIN
                  </button>
                  <button
                    type="button"
                    data-rg-lane="3"
                    className="rg-tap-pad rounded bg-cobalt/30 border border-cobalt py-2 font-mono text-[10px] font-bold text-paperLight active:scale-95 transition-transform"
                  >
                    [4] JACKY
                  </button>
                  <button
                    type="button"
                    data-rg-lane="4"
                    className="rg-tap-pad rounded bg-[#7A5423]/40 border border-[#B07A35] py-2 font-mono text-[10px] font-bold text-paperLight active:scale-95 transition-transform"
                  >
                    [5] RIFKI
                  </button>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div
                  className="lg:col-span-8 rounded-md border border-paperLight/15 bg-[#0B0E11] p-3 relative overflow-hidden"
                >
                  <div
                    className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/55"
                  >
                    <span>LIVE ANALOG OSCILLOSCOPE</span>
                    <span id="audioStatusText" className="text-butterscotch"
                      >STANDBY — KLIK PEDAL</span
                    >
                  </div>
                  <div className="relative h-28 w-full">
                    <canvas
                      id="oscCanvas"
                      className="h-full w-full block rounded bg-[#080A0D]"
                    ></canvas>
                  </div>
                </div>

                <div
                  className="lg:col-span-4 rounded-md border border-paperLight/15 bg-slateDeep/90 p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div
                      className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight/80 mb-1.5"
                    >
                      <label htmlFor="bpmSlider">Tempo (BPM)</label>
                      <span
                        id="bpmReadout"
                        className="text-butterscotch font-semibold"
                        >118 BPM</span
                      >
                    </div>
                    <input
                      id="bpmSlider"
                      type="range"
                      min="90"
                      max="155"
                      defaultValue="118"
                      className="w-full accent-butterscotch cursor-pointer"
                    />
                  </div>
                  <div>
                    <div
                      className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight/80 mb-1.5"
                    >
                      <label htmlFor="fuzzSlider">Fuzz / Grit</label>
                      <span
                        id="fuzzReadout"
                        className="text-signalRed font-semibold"
                        >65%</span
                      >
                    </div>
                    <input
                      id="fuzzSlider"
                      type="range"
                      min="10"
                      max="100"
                      defaultValue="65"
                      className="w-full accent-signalRed cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div
                className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded border border-paperLight/10 bg-[#0C0F14]/90 px-3.5 py-2 font-mono text-[10px]"
              >
                <div className="flex items-center gap-2">
                  <span
                    id="pedalModeDot"
                    className="h-2 w-2 rounded-full bg-butterscotch"
                  ></span>
                  <span
                    id="pedalModeBadge"
                    className="uppercase tracking-[0.12em] text-paperLight/80"
                    >PEDALBOARD: MODE SYNTH STOMPBOX (KLIK UNTUK
                    SOUNDCHECK)</span
                  >
                </div>
                <span id="pedalStemHint" className="text-paperLight/50"
                  >Muat stem di atas agar pedal mengontrol Mute/Aktif stem
                  asli</span
                >
              </div>
              <div
                id="pedalBoardGrid"
                className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5"
              ></div>
            </div>
          </div>
        </section>
</>);
}
