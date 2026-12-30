import React from "react";
import Booking from "./Booking.jsx";
export default function Contact(){
return (<>
        <section
          id="booking"
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 scroll-mt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch mb-2"
                >
                  07 / LIVE &amp; BOOKING
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-paperLight drop-shadow"
                >
                  Ajak SPOOR Main
                </h2>
                <p
                  className="mt-3 text-sm sm:text-base leading-relaxed text-paperLight/80"
                >
                  Terbuka untuk <em>gig</em> kampus, panggung komunitas,
                  kolaborasi konten, dan liputan media di area Jakarta, Bekasi,
                  Tangerang, dan sekitarnya.
                </p>

                <div className="rebel-panel mt-6 rounded-md p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span
                        className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signalRed opacity-60"
                      ></span>
                      <span
                        className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signalRed"
                      ></span>
                    </span>
                    <span
                      className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paperLight"
                      >Status: Open for Gigs</span
                    >
                  </div>
                  <p className="mt-2 text-xs text-paperLight/75 leading-relaxed">
                    Jadwal manggung terbaru juga diumumkan lewat Instagram dan
                    TikTok
                    <a
                      href="https://instagram.com/spoor.wav"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-butterscotch font-medium"
                      >@spoor.wav</a
                    >.
                  </p>
                </div>
              </div>

              <div className="rebel-panel rounded-md border-dashed p-5">
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-butterscotch font-semibold"
                >
                  Electronic Press Kit (EPK)
                </p>
                <p
                  className="mt-1.5 text-xs sm:text-sm text-paperLight/75 leading-relaxed"
                >
                  Lihat daftar aset siap pakai untuk promotor &amp; media (bio
                  resmi, tautan rilis, dan foto band &amp; personel).
                </p>
                <button
                  id="openPressModalBtn"
                  type="button"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-butterscotch bg-transparent px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-butterscotch hover:bg-butterscotch hover:text-slateInk transition-colors"
                >
                  Lihat Checklist EPK
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                id="bookingPaper"
                className="rounded-md border border-paperLight/20 bg-paperLight text-slateInk p-6 sm:p-8 shadow-2xl"
              >
                <div className="mb-5 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slateInk">
                    Hubungi SPOOR
                  </h3>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateDeep/70"
                    >Booking &amp; kolaborasi</span
                  >
                </div>
<Booking/>
              </div>
            </div>
          </div>
        </section>
</>);
}
