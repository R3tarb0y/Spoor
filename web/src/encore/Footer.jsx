import React from "react";
export default function Footer(){
return (<>
    <footer
      className="border-t border-paperLight/15 bg-[#0E1115]/95 text-paperLight py-12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p
              className="font-mono text-xs uppercase tracking-[0.16em] text-paperLight/75"
            >
              © 2026 Spoor · ℗ 2026 Netrilis Music · Jakarta, ID
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.14em]"
          >
            <a
              href="https://open.spotify.com/artist/1N3I8swNljC6MYZBbGiAvt?si=ygTFFyjfQzC9D2XjznyFQA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-butterscotch transition-colors"
              >Spotify</a
            >
            <a
              href="https://instagram.com/spoor.wav"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-butterscotch transition-colors"
              >Instagram</a
            >
            <a
              href="https://tiktok.com/@spoor.wav"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-butterscotch transition-colors"
              >TikTok</a
            >
          </div>
        </div>

        <div
          className="mt-8 zine-rule-light pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <button
            id="trainJokeBtn"
            type="button"
            className="text-left font-mono text-[11px] text-paperLight/70 hover:text-butterscotch transition-colors"
          >
            <span id="trainJokeText"
              >“And no, the name has nothing to do with trains. It just looked
              cute, okay?”</span
            >
            <span className="ml-2 underline decoration-dotted text-butterscotch/80"
              >[klik lagi]</span
            >
          </button>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/45"
          >
            Rebel Graffiti Zine · Press “C” for Chaos Mode
          </span>
        </div>
      </div>
    </footer>
</>);
}
