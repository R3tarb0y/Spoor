import React from "react";
export default function Community(){
return (<>
        <section
          id="komunitas"
          className="border-t border-paperLight/15 bg-[#11151B]/92 backdrop-blur-md py-16 sm:py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">

              <div id="spoorter" className="lg:col-span-5">
                <div
                  className="rounded-md border border-butterscotch/40 bg-[#171C23] p-6 sm:p-7 shadow-2xl relative overflow-hidden"
                >
                  <div
                    className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-signalRed/15 blur-xl pointer-events-none"
                    aria-hidden="true"
                  ></div>
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch mb-2"
                  >
                    06A / NEWSLETTER
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-paperLight"
                  >
                    Become a Spoorter<span className="text-signalRed">!</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-paperLight/75">
                    Masuk daftar dalam untuk info rilis lagu baru, jadwal
                    manggung rahasia di Jabodetabek, dan akses awal
                    <em>merch drop</em> sebelum ludes. Tanpa spam korporat.
                  </p>


                  <form id="spoorterForm" className="mt-6 space-y-3.5" noValidate>
                    <div>
                      <label
                        htmlFor="spoorterName"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/65 mb-1"
                        >Nama Panggilan</label
                      >
                      <input
                        id="spoorterName" maxLength={48}
                        type="text"
                        placeholder="Mis. Dimas / Anak Bekasi"
                        className="w-full rounded border border-paperLight/20 bg-[#0F1318] px-3.5 py-2.5 text-sm text-paperLight placeholder:text-paperLight/35 focus:border-butterscotch focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="spoorterEmail"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/65 mb-1"
                        >Email *</label
                      >
                      <input
                        id="spoorterEmail"
                        type="email"
                        required
                        placeholder="kamu@email.com"
                        className="w-full rounded border border-paperLight/20 bg-[#0F1318] px-3.5 py-2.5 text-sm text-paperLight placeholder:text-paperLight/35 focus:border-butterscotch focus:outline-none"
                      />
                    </div>
                    <p
                      id="spoorterError"
                      className="hidden text-xs font-medium text-signalRed"
                    ></p>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-butterscotch py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-slateInk hover:bg-butterscotch/90 transition-colors"
                    >
                      Gabung Jadi Spoorter →
                    </button>
                  </form>


                  <div
                    id="spoorterPassBox"
                    className="hidden mt-6 rounded border border-butterscotch/50 bg-[#0F1318] p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-butterscotch"
                        >OFFICIAL SPOORTER PASS</span
                      >
                      <span
                        id="spoorterPassCode"
                        className="rounded bg-signalRed/20 px-2 py-0.5 font-mono text-[10px] text-signalRed"
                        >#SPR-2026</span
                      >
                    </div>
                    <p
                      id="spoorterPassInfo"
                      className="text-sm font-medium text-paperLight"
                    ></p>
                    <p className="mt-1 text-xs">
                      Demo lokal: data hanya tersimpan di browser ini. Tidak ada
                      email yang dikirim.
                    </p>
                    <button
                      id="spoorterResetBtn"
                      type="button"
                      className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-paperLight/60 underline hover:text-butterscotch"
                    >
                      Ganti email
                    </button>
                  </div>
                </div>
              </div>


              <div className="lg:col-span-7">
                <div className="rebel-panel rounded-md p-6 sm:p-7 shadow-2xl">
                  <div
                    className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-paperLight/20 pb-4"
                  >
                    <div>
                      <p
                        className="font-mono text-[11px] uppercase tracking-[0.18em] text-signalRed mb-1"
                      >
                        06B / FAN WALL
                      </p>
                      <h3
                        className="font-display text-2xl sm:text-3xl font-bold text-paperLight"
                      >
                        Kolom Komentar
                      </h3>
                    </div>
                    <span
                      id="commentCountBadge"
                      className="rounded-full border border-paperLight/20 px-3 py-1 font-mono text-[11px] text-butterscotch"
                      >1 catatan</span
                    >
                  </div>


                  <form id="commentForm" className="space-y-3 mb-6" noValidate>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        id="commentAuthor" maxLength={48}
                        type="text"
                        required
                        placeholder="Nama kamu *"
                        className="w-full rounded border border-paperLight/20 bg-[#0F1318] px-3.5 py-2.5 text-sm text-paperLight placeholder:text-paperLight/35 focus:border-signalRed focus:outline-none"
                      />
                      <select
                        id="commentMood"
                        className="w-full rounded border border-paperLight/20 bg-[#0F1318] px-3.5 py-2.5 text-sm text-paperLight focus:border-signalRed focus:outline-none"
                      >
                        <option value="🔥 Smoking Kills">
                          🔥 Smoking Kills
                        </option>
                        <option value="🎸 Request Gig">🎸 Request Gig</option>
                        <option value="💀 Organized Chaos">
                          💀 Organized Chaos
                        </option>
                        <option value="⚡ Spoorter Note">
                          ⚡ Spoorter Note
                        </option>
                      </select>
                    </div>
                    <textarea
                      id="commentText" maxLength={450}
                      rows="2"
                      required
                      placeholder="Tulis komentar, kesan lagu, atau request kota manggung... *"
                      className="w-full rounded border border-paperLight/20 bg-[#0F1318] px-3.5 py-2.5 text-sm text-paperLight placeholder:text-paperLight/35 focus:border-signalRed focus:outline-none resize-none"
                    ></textarea>
                    <p
                      id="commentError"
                      className="hidden text-xs font-medium text-signalRed"
                    ></p>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] text-paperLight/50"
                        >Komentar tampil langsung &amp; tersimpan lokal</span
                      >
                      <button
                        type="submit"
                        className="rounded-full bg-signalRed px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
                      >
                        Kirim Komentar
                      </button>
                    </div>
                  </form>


                  <div
                    id="commentsList"
                    className="space-y-3 max-h-[380px] overflow-y-auto custom-scroll pr-1"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </section>
</>);
}
