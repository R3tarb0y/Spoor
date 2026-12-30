import React from "react";
export default function Navigation(){
return (<>

    <div className="graffiti-bg-layer" aria-hidden="true">
      <img src="/assets/media/2d9e889226f38d.jpg" alt="" />
    </div>
    <div className="graffiti-scrim" aria-hidden="true"></div>
    <canvas id="spoor3dLayer" aria-hidden="true"></canvas>
    <div className="grain-overlay" aria-hidden="true"></div>


    <header
      className="sticky top-0 z-40 border-b border-paperLight/15 bg-[#12151A]/85 backdrop-blur-md"
    >
      <div
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8"
      >
        <a
          href="#/"
          data-route="home"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Kembali ke halaman utama"
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-signalRed group-hover:bg-butterscotch transition-colors"
          ></span>
          <span
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-paperLight/90 group-hover:text-butterscotch transition-colors"
            >JKT · 2026</span
          >
        </a>

        <nav
          className="hidden lg:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.13em] text-paperLight/80"
        >
          <a
            href="#/"
            data-route="home"
            className="nav-route-link text-butterscotch font-semibold hover:text-butterscotch transition-colors"
            >Home</a
          >
          <a
            href="#rilisan"
            data-home-anchor="rilisan"
            className="hover:text-butterscotch transition-colors"
            >Rilisan</a
          >
          <a
            href="#soundcheck"
            data-home-anchor="soundcheck"
            className="hover:text-butterscotch transition-colors"
            >Stage</a
          >
          <a
            href="#personel"
            data-home-anchor="personel"
            className="hover:text-butterscotch transition-colors"
            >Personel</a
          >
          <a
            href="#/merch"
            data-route="merch"
            className="nav-route-link hover:text-butterscotch transition-colors"
            >Merch</a
          >
          <a
            href="#/galeri"
            data-route="galeri"
            className="nav-route-link hover:text-butterscotch transition-colors"
            >Galeri</a
          >
          <a
            href="#booking"
            data-home-anchor="booking"
            className="hover:text-butterscotch transition-colors"
            >Booking</a
          >
        </nav>

        <div className="flex items-center gap-2">

          <button
            id="openBagBtn"
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-paperLight/25 bg-slateDeep/90 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
          >
            <span>Tas</span>
            <span
              id="bagCountBadge"
              className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-butterscotch px-1 font-bold text-slateInk text-[10px]"
              >0</span
            >
          </button>


          <button id="chaosModeBtn" type="button" aria-pressed="false" aria-label="Chaos Mode"
            aria-keyshortcuts="C" title="Aktifkan Chaos Mode (C)">
            <span id="chaosDot" className="chaos-meter" aria-hidden="true"><i/><i/><i/><i/><i/></span>
            <span id="chaosLabel">Chaos: OFF</span>
          </button>

          <a
            href="#rilisan"
            id="navPlayBtn" aria-label="Musik"
            className="inline-flex items-center gap-1.5 rounded-full bg-signalRed px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
          >
            <svg
              className="h-3.5 w-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Musik</span>
          </a>

          <button
            id="mobileMenuToggle"
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-paperLight/25 text-paperLight hover:bg-paperLight/10 transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          </button>
        </div>
      </div>


      <div
        id="mobileMenu"
        className="hidden lg:hidden border-t border-paperLight/15 bg-[#15191F] px-5 py-4"
      >
        <div
          className="flex flex-col gap-3 font-mono text-xs uppercase tracking-[0.14em] text-paperLight/90"
        >
          <a
            href="#/"
            data-route="home"
            className="mobile-nav-link py-1 text-butterscotch font-semibold"
            >Home — Halaman Utama</a
          >
          <a
            href="#rilisan"
            data-home-anchor="rilisan"
            className="mobile-nav-link py-1 hover:text-butterscotch"
            >01 / Rilisan — Smoking Kills</a
          >
          <a
            href="#soundcheck"
            data-home-anchor="soundcheck"
            className="mobile-nav-link py-1 hover:text-butterscotch"
            >02 / Live Rhythm Stage</a
          >
          <a
            href="#personel"
            data-home-anchor="personel"
            className="mobile-nav-link py-1 hover:text-butterscotch"
            >03 / Personel (Contact Sheet)</a
          >
          <a
            href="#/merch"
            data-route="merch"
            className="mobile-nav-link py-1 text-butterscotch hover:underline"
            >→ Halaman Merch Store (Drop 01)</a
          >
          <a
            href="#/galeri"
            data-route="galeri"
            className="mobile-nav-link py-1 text-butterscotch hover:underline"
            >→ Halaman Galeri &amp; Arsip Visual</a
          >
          <a
            href="#komunitas"
            data-home-anchor="komunitas"
            className="mobile-nav-link py-1 hover:text-butterscotch"
            >04 / Become a Spoorter &amp; Komentar</a
          >
          <a
            href="#booking"
            data-home-anchor="booking"
            className="mobile-nav-link py-1 hover:text-butterscotch"
            >05 / Booking &amp; EPK</a
          >
        </div>
      </div>
    </header>
</>);
}
