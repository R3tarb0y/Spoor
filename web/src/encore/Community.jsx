import React, { useEffect, useState } from "react";
import { api } from "../club/api.js";
export default function Community() {
  const [items, set] = useState([]);
  useEffect(() => {
    api("/api/feed")
      .then((data) => set(data.posts.slice(0, 3)))
      .catch(() => {});
  }, []);
  return (
    <section
      id="komunitas"
      className="border-t border-paperLight/15 bg-[#11151B]/92 backdrop-blur-md py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div id="spoorter" className="lg:col-span-5">
            <p className="font-mono text-xs uppercase text-butterscotch">
              06A / SPOORTER CLUB
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
              Become a Spoorter<span className="text-signalRed">!</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paperLight/75">
              Buat kartu anggota, pilih lagu untuk setlist dan ajak SPOOR ke
              kotamu. Gratis, tanpa kata sandi.
            </p>
            <a className="club-btn" href="/club">
              Gabung / Masuk ↗
            </a>
          </div>
          <div className="rebel-panel rounded-md p-6 lg:col-span-7">
            <p className="font-mono text-xs uppercase text-butterscotch">
              06B / SPOOR SIGNAL
            </p>
            {items.length ? (
              items.map((p) => (
                <a
                  key={p.id}
                  href={"/club#signal-" + p.id}
                  className="block mt-4 font-display font-bold"
                >
                  {p.title} ↗
                </a>
              ))
            ) : (
              <p className="mt-3 text-sm leading-relaxed">
                Kabar rilisan, jadwal konser, dan cerita di balik panggung.
                Pilih topik yang ingin kamu terima lewat email.
              </p>
            )}
            <a href="/club#wall" className="block mt-4 text-butterscotch">
              Buka Spoorter Wall →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
