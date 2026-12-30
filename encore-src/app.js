(function () {
  const SPOTIFY_ALBUM_URL =
    "https://open.spotify.com/album/37Y3qG25896rWczKABldFa";
  const VITO_VOICE_SRC = "media/09ae3596b9be00.mp3";
  let vitoVoiceAudio = null;

  function playVitoVoice() {
    if (isMuted) return;
    try {
      if (!vitoVoiceAudio) {
        vitoVoiceAudio = new Audio(VITO_VOICE_SRC);
      }
      vitoVoiceAudio.currentTime = 0;
      const p = vitoVoiceAudio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
      const lbl = document.getElementById("drawerVoiceLabel");
      if (lbl) {
        lbl.textContent = 'Vito: "Halo!" 🔊';
        setTimeout(() => {
          lbl.textContent = 'Putar Suara Vito ("Halo!")';
        }, 1600);
      }
    } catch (err) {}
  }

  const MEMBERS = [
    {
      id: "vito",
      photo: "media/4a3e8ceb1edb0f.jpg",
      index: "FRAME 01A",
      key: "1",
      name: "Vito Rakatama",
      monogram: "VR",
      category: "guitar",
      instrument: "Guitar · Mastermind",
      pedalName: "INTRUSIVE FUZZ",
      pedalSub: "Vito · Distorted Power Chord",
      pedalColor: "bg-signalRed",
      roleTag: "The Intrusive Thoughts Engine",
      bio: "“At the helm is Vito Rakatama, a guitarist and mastermind whose brain operates exclusively on intrusive thoughts and digital-age absurdity.”",
      accentBg: "bg-slateInk",
      tilt: "-rotate-2",
      icon: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    },
    {
      id: "erlangga",
      photo: "media/8968ed46236698.jpg",
      index: "FRAME 02A",
      key: "2",
      name: "Erlangga",
      monogram: "ER",
      category: "vocals",
      instrument: "Vocals",
      pedalName: "MADNESS VOX",
      pedalSub: "Erlangga · Raw Synth Scream",
      pedalColor: "bg-butterscotch",
      roleTag: "Calm Until The First Note Hits",
      bio: "“On vocals, we have Erlangga, a man who seems perfectly sane until the first note hits, at which point he becomes a vessel for pure, expressive madness.”",
      accentBg: "bg-signalRed",
      tilt: "rotate-1",
      icon: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>',
    },
    {
      id: "robin",
      photo: "media/e172bf65a93134.jpg",
      index: "FRAME 03A",
      key: "3",
      name: "Robin Kenobi",
      monogram: "RK",
      category: "guitar",
      instrument: "Guitar",
      pedalName: "COOL CHORUS",
      pedalSub: "Robin · Shimmer Alt-Chord",
      pedalColor: "bg-moss",
      roleTag: "Designated Anchor of “Cool”",
      bio: "“Robin Kenobi handles the other guitar, serving as the band’s designated anchor of ‘cool.’”",
      accentBg: "bg-moss",
      tilt: "-rotate-1",
      icon: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    },
    {
      id: "jacky",
      photo: "media/c761bbcc1d8953.jpg",
      index: "FRAME 04A",
      key: "4",
      name: "Jacky",
      monogram: "JK",
      category: "rhythm",
      instrument: "Bass",
      pedalName: "YES-MAN SUB",
      pedalSub: "Jacky · Deep Punchy Bass",
      pedalColor: "bg-cobalt",
      roleTag: "Low-End & Ultimate “Yes-Man”",
      bio: "“Jacky keeps the low end alive as the ultimate ‘yes-man,’ always ready to dive headfirst into whatever weird idea Vito cooks up next.”",
      accentBg: "bg-slateDeep",
      tilt: "rotate-2",
      icon: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l3-7 4 14 3-7h6"/></svg>',
    },
    {
      id: "rifki",
      photo: "media/7cdf3ad8a6e46d.jpg",
      index: "FRAME 05A",
      key: "5",
      name: "Rifki",
      monogram: "RF",
      category: "rhythm",
      instrument: "Drums",
      pedalName: "SNARE CRACK",
      pedalSub: "Rifki · Lo-Fi Drum Hit",
      pedalColor: "bg-[#7A5423]",
      roleTag: "Handsome · Jokes Never Land",
      bio: "“Holding it all together is Rifki on drums... the man the public calls ‘handsome,’ and the man the band calls ‘the guy with the jokes that never land.’”",
      accentBg: "bg-[#7A5423]",
      tilt: "-rotate-2",
      icon: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="9"/></svg>',
    },
  ];

  const MERCH_ITEMS = [
    {
      id: "tee-chaos",
      category: "apparel",
      name: "“Organized Chaos” Boxy Tee",
      tag: "DROP 01 · HEAVYWEIGHT",
      price: 245000,
      desc: "Kaos oversized washed charcoal 240gsm dengan sablon neo-ekspresionis distressed merah, krem, dan ochre.",
      sizes: ["S", "M", "L", "XL"],
      photo: "media/c09865c767b1ed.jpg",
    },
    {
      id: "tote-rebel",
      category: "aksesoris",
      name: "“Rebel Canvas” Street Tote",
      tag: "DROP 01 · RAW CANVAS",
      price: 145000,
      desc: "Tote bag kanvas mentah tebal dengan cetak grafis kuas hitam, merah sinyal, dan biru kobalt.",
      sizes: ["All Size"],
      photo: "media/e9e24d8737ac7d.jpg",
    },
    {
      id: "cap-trains",
      category: "aksesoris",
      name: "“Not About Trains” Dad Cap",
      tag: "DROP 01 · EMBROIDERED",
      price: 165000,
      desc: "Topi 6-panel katun washed charcoal dengan patch bordir mahkota-petir kuning & merah.",
      sizes: ["Adjustable"],
      photo: "media/107b2c6702d6b3.jpg",
    },
  ];

  const TOP_CITIES = [
    { city: "Bekasi, ID", listeners: 8, freq: "98.4 MHz", pos: 16 },
    { city: "Jakarta, ID", listeners: 7, freq: "101.2 MHz", pos: 38 },
    { city: "Jakarta Barat, ID", listeners: 7, freq: "103.6 MHz", pos: 56 },
    { city: "Jakarta Pusat, ID", listeners: 7, freq: "105.0 MHz", pos: 72 },
    { city: "Tangerang, ID", listeners: 5, freq: "107.3 MHz", pos: 88 },
  ];

  const TRAIN_JOKES = [
    "“And no, the name has nothing to do with trains. It just looked cute, okay?”",
    "“Serius, bukan singkatan jadwal KRL Bekasi–Tanah Abang.”",
    "“Kalau ada yang nanya arti SPOOR, jawab aja: SPOOR is SPOOR.”",
  ];

  const STICKER_PRESETS = [
    { text: "NOT ABOUT TRAINS", bg: "bg-signalRed text-paperLight", rot: -6 },
    { text: "JKT · 2026", bg: "bg-butterscotch text-slateInk", rot: 5 },
    {
      text: "SMOKING KILLS [E]",
      bg: "bg-slateInk text-paperLight border border-paperLight/40",
      rot: -3,
    },
    {
      text: "ORGANIZED CHAOS",
      bg: "bg-paperLight text-slateInk border border-slateInk",
      rot: 7,
    },
    { text: "SPOOR.WAV", bg: "bg-cobalt text-paperLight", rot: -8 },
    { text: "03:15 LOUD", bg: "bg-signalRed text-paperLight", rot: 4 },
  ];

  let currentFilter = "all";
  let currentMerchCat = "all";
  let currentRoute = "home";
  let currentGalleryFilter = "all";
  let currentMemberIndex = -1;
  let currentLightboxIndex = -1;
  let selectedCityIdx = 0;
  let jokeIdx = 0;
  let chaosMode = false;
  let vinylSpinning = false;
  let stickerCount = 0;
  let toastTimer = null;

  // Merch state
  const selectedSizes = {
    "tee-chaos": "L",
    "tote-rebel": "All Size",
    "cap-trains": "Adjustable",
  };
  const bagKey = "spoor-zine-bag-v1";
  let bag = [];
  try {
    for (const row of JSON.parse(localStorage.getItem(bagKey) || "[]")) {
      const item = MERCH_ITEMS.find((m) => m.id === row?.id);
      if (
        item &&
        item.sizes.includes(row.size) &&
        Number.isSafeInteger(row.qty) &&
        row.qty > 0 &&
        row.qty <= 99
      )
        bag.push({ ...item, size: row.size, qty: row.qty });
    }
  } catch {}

  // Web Audio API State
  let audioCtx = null;
  let analyser = null;
  let masterGain = null;
  let isMuted = false;
  let isJamming = false;
  let jamTimer = null;
  let jamStep = 0;
  let oscAnimId = null;

  function formatIDR(num) {
    return "Rp " + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (err) {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
    document.body.removeChild(ta);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("toast-exit");
    el.classList.add("toast-enter");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("toast-enter");
      el.classList.add("toast-exit");
    }, 2500);
  }

  // 1. CHAOS MODE
  const LOGO_MAIN_SRC = "media/9e335c501b0ea8.png";
  const LOGO_CHAOS_SRC = "media/e9d7c9f25f9840.png";

  function setChaosMode(enabled) {
    chaosMode = enabled;
    document.body.classList.toggle("chaos-mode", chaosMode);
    document.dispatchEvent(new Event("chaoschange"));
    const heroLogoEl = document.getElementById("heroMainLogo");
    if (heroLogoEl) {
      heroLogoEl.src = chaosMode ? LOGO_CHAOS_SRC : LOGO_MAIN_SRC;
    }
    const btn = document.getElementById("chaosModeBtn");
    const dot = document.getElementById("chaosDot");
    const lbl = document.getElementById("chaosLabel");
    btn.setAttribute("aria-pressed", String(chaosMode));
    lbl.textContent = chaosMode ? "Chaos: ON" : "Chaos: OFF";
    dot.className = chaosMode
      ? "h-2 w-2 rounded-full bg-signalRed animate-ping"
      : "h-2 w-2 rounded-full bg-butterscotch";
    showToast(
      chaosMode
        ? "CHAOS MODE AKTIF — Rebel Graffiti Overdrive!"
        : "Kembali ke Mode Normal.",
    );
  }

  document
    .getElementById("chaosModeBtn")
    .addEventListener("click", () => setChaosMode(!chaosMode));

  // 2. DRAGGABLE HERO STICKERS
  const stickerLayer = document.getElementById("stickerLayer");
  document.getElementById("poster").onclick = async () => {
    const img = stickerLayer.previousElementSibling;
    await Promise.all([img.decode(), document.fonts.ready]);
    const w = stickerLayer.clientWidth,
      h = stickerLayer.clientHeight;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = Math.round((1100 * h) / w) + 206;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f2efe9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(50, 50);
    ctx.scale(1100 / w, 1100 / w);
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * scale,
      ih = img.naturalHeight * scale;
    ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
    for (const el of [...stickerLayer.children].sort(
      (a, b) => a.style.zIndex - b.style.zIndex,
    )) {
      const css = getComputedStyle(el),
        x = el.offsetWidth / 2,
        y = el.offsetHeight / 2;
      ctx.save();
      ctx.translate(el.offsetLeft + x, el.offsetTop + y);
      ctx.rotate(
        Math.atan2(
          new DOMMatrix(css.transform).b,
          new DOMMatrix(css.transform).a,
        ),
      );
      ctx.fillStyle = css.backgroundColor;
      ctx.fillRect(-x, -y, x * 2, y * 2);
      ctx.fillStyle = css.color;
      ctx.font = "700 " + css.fontSize + " IBM Plex Mono";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(el.innerText, 0, 0);
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = "#14171a";
    ctx.font = "700 84px Space Grotesk";
    ctx.fillText("SPOOR", 47, canvas.height - 53);
    ctx.textAlign = "right";
    ctx.font = "600 27px IBM Plex Mono";
    ctx.fillText(
      "01 / ORGANIZED CHAOS     JAKARTA, ID",
      1150,
      canvas.height - 65,
    );
    const link = document.createElement("a");
    link.download = "SPOOR-poster.png";
    link.href = canvas.toDataURL();
    link.click();
  };
  function spawnSticker(preset, leftPct, topPct) {
    if (!stickerLayer) return;
    stickerCount += 1;
    const el = document.createElement("div");
    el.className = `zine-sticker absolute px-2.5 py-1 rounded-[2px] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] shadow-md ${preset.bg}`;
    el.textContent = preset.text;
    el.style.left = `${leftPct}%`;
    el.style.top = `${topPct}%`;
    el.style.transform = `rotate(${preset.rot}deg)`;
    el.style.zIndex = String(10 + stickerCount);

    let dragging = false;
    let startX = 0,
      startY = 0,
      origLeft = 0,
      origTop = 0;

    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origLeft = el.offsetLeft;
      origTop = el.offsetTop;
      stickerCount += 1;
      el.style.zIndex = String(10 + stickerCount);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = stickerLayer.getBoundingClientRect();
      const newLeft = Math.max(
        4,
        Math.min(
          rect.width - el.offsetWidth - 4,
          origLeft + (e.clientX - startX),
        ),
      );
      const newTop = Math.max(
        4,
        Math.min(
          rect.height - el.offsetHeight - 4,
          origTop + (e.clientY - startY),
        ),
      );
      el.style.left = `${newLeft}px`;
      el.style.top = `${newTop}px`;
    });
    el.addEventListener("pointerup", () => {
      dragging = false;
    });
    el.addEventListener("pointercancel", () => {
      dragging = false;
    });
    stickerLayer.appendChild(el);
  }

  function initDefaultStickers() {
    if (!stickerLayer) return;
    stickerLayer.innerHTML = "";
    spawnSticker(STICKER_PRESETS[0], 6, 8);
    spawnSticker(STICKER_PRESETS[1], 66, 78);
  }

  document.getElementById("addStickerBtn").addEventListener("click", () => {
    const preset =
      STICKER_PRESETS[Math.floor(Math.random() * STICKER_PRESETS.length)];
    spawnSticker(
      preset,
      8 + Math.floor(Math.random() * 56),
      10 + Math.floor(Math.random() * 66),
    );
  });
  document.getElementById("clearStickersBtn").addEventListener("click", () => {
    initDefaultStickers();
    showToast("Stiker dikembalikan ke posisi awal.");
  });

  // 3. 3D VINYL SLEEVE & SPIN
  const vinylStage = document.getElementById("vinylStage");
  const vinylSleeve = document.getElementById("vinylSleeve");
  const toggleVinylBtn = document.getElementById("toggleVinylBtn");

  vinylStage.addEventListener("mousemove", (e) => {
    const rect = vinylStage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    vinylSleeve.style.transform = `rotateY(${x * 11}deg) rotateX(${-y * 11}deg)`;
  });
  vinylStage.addEventListener("mouseleave", () => {
    vinylSleeve.style.transform = "rotateY(0deg) rotateX(0deg)";
  });

  // 4. WEB AUDIO SOUNDCHECK PEDALBOARD + OSCILLOSCOPE
  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.42;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
      startOscilloscope();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function makeDistortionCurve(amount) {
    const samples = 256;
    const curve = new Float32Array(samples);
    const k = amount * 1.4;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] =
        ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  function getFuzzLevel() {
    const el = document.getElementById("fuzzSlider");
    return el ? Number(el.value) : 65;
  }

  function triggerPedalSound(memberId) {
    ensureAudio();
    const now = audioCtx.currentTime;
    const fuzz = getFuzzLevel();

    const pedalEl = document.querySelector(`[data-pedal-id="${memberId}"]`);
    if (pedalEl) {
      pedalEl.classList.add("pedal-active");
      setTimeout(() => pedalEl.classList.remove("pedal-active"), 220);
    }

    const statusEl = document.getElementById("audioStatusText");
    const m = MEMBERS.find((x) => x.id === memberId);
    if (statusEl && m) statusEl.textContent = `ACTIVE: ${m.pedalName}`;

    if (memberId === "vito") {
      const freqs = [110, 164.81, 220];
      const shaper = audioCtx.createWaveShaper();
      shaper.curve = makeDistortionCurve(fuzz);
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1900, now);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      freqs.forEach((f) => {
        const osc = audioCtx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        osc.connect(shaper);
        osc.start(now);
        osc.stop(now + 0.58);
      });
      shaper.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
    } else if (memberId === "erlangga") {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(329.63, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.42);
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.Q.value = 4.5;
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.38, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.48);
    } else if (memberId === "robin") {
      const freqs = [220, 261.63, 329.63, 392.0, 493.88];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + idx * 0.015);
        g.gain.setValueAtTime(0.001, now + idx * 0.015);
        g.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.015 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(now + idx * 0.015);
        osc.stop(now + 0.75);
      });
    } else if (memberId === "jacky") {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(82.41, now);
      osc.frequency.exponentialRampToValueAtTime(55.0, now + 0.34);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.55, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.44);
    } else if (memberId === "rifki") {
      const bufferSize = audioCtx.sampleRate * 0.18;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 900;
      const ng = audioCtx.createGain();
      ng.gain.setValueAtTime(0.36, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(masterGain);
      noise.start(now);

      const kick = audioCtx.createOscillator();
      const kg = audioCtx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(140, now);
      kick.frequency.exponentialRampToValueAtTime(42, now + 0.12);
      kg.gain.setValueAtTime(0.55, now);
      kg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      kick.connect(kg);
      kg.connect(masterGain);
      kick.start(now);
      kick.stop(now + 0.17);
    }
  }

  function renderPedalboard() {
    const grid = document.getElementById("pedalBoardGrid");
    if (!grid) return;
    grid.innerHTML = MEMBERS.map(
      (m) => `
          <button
            type="button"
            data-pedal-id="${m.id}"
            class="stomp-pedal group relative flex flex-col justify-between rounded-md border border-paperLight/20 ${m.pedalColor} p-3.5 text-left text-paperLight focus:outline-none focus:ring-2 focus:ring-butterscotch"
          >
            <div class="flex items-center justify-between w-full">
              <span class="font-mono text-[10px] font-bold tracking-[0.14em] opacity-85">KEY [${m.key}]</span>
              <span class="pedal-led h-2.5 w-2.5 rounded-full bg-black/45 border border-paperLight/30"></span>
            </div>
            <div class="my-4">
              <p class="font-display text-base sm:text-lg font-bold leading-tight">${m.pedalName}</p>
              <p class="mt-0.5 font-mono text-[10px] opacity-85">${m.pedalSub}</p>
            </div>
            <div class="flex items-center justify-center pt-1">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-paperLight/50 bg-black/25 font-mono text-[10px] font-bold">●</span>
            </div>
          </button>
        `,
    ).join("");

    grid.querySelectorAll("[data-pedal-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-pedal-id");
        if (
          typeof handlePedalStemToggle === "function" &&
          handlePedalStemToggle(pid)
        ) {
          return;
        }
        triggerPedalSound(pid);
      });
    });
  }

  const JAM_PATTERN = [
    ["jacky", "vito"],
    ["rifki"],
    ["jacky"],
    ["rifki", "robin"],
    ["jacky", "vito"],
    ["rifki"],
    ["erlangga"],
    ["rifki", "jacky"],
  ];

  function startJam() {
    ensureAudio();
    if (jamTimer) clearInterval(jamTimer);
    isJamming = true;
    document.getElementById("jamIcon").textContent = "■";
    document.getElementById("jamLabel").textContent = "Stop Jam Loop";
    const bpm = Number(document.getElementById("bpmSlider").value) || 118;
    const stepMs = Math.round(60000 / bpm / 2);
    const runStep = () => {
      JAM_PATTERN[jamStep % JAM_PATTERN.length].forEach((id) =>
        triggerPedalSound(id),
      );
      jamStep += 1;
    };
    runStep();
    jamTimer = setInterval(runStep, stepMs);
  }

  function stopJam() {
    isJamming = false;
    if (jamTimer) {
      clearInterval(jamTimer);
      jamTimer = null;
    }
    document.getElementById("jamIcon").textContent = "▶";
    document.getElementById("jamLabel").textContent = "Mulai Jam Loop";
    const statusEl = document.getElementById("audioStatusText");
    if (statusEl) statusEl.textContent = "STANDBY — KLIK PEDAL";
  }

  document
    .getElementById("jamToggleBtn")
    .addEventListener("click", () => (isJamming ? stopJam() : startJam()));
  document.getElementById("muteAudioBtn").addEventListener("click", () => {
    isMuted = !isMuted;
    if (masterGain && audioCtx)
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.42, audioCtx.currentTime);
    document.getElementById("muteLabel").textContent = isMuted
      ? "Audio: MUTE"
      : "Audio: ON";
  });
  document.getElementById("bpmSlider").addEventListener("input", (e) => {
    document.getElementById("bpmReadout").textContent = `${e.target.value} BPM`;
    if (isJamming) startJam();
  });
  document.getElementById("fuzzSlider").addEventListener("input", (e) => {
    document.getElementById("fuzzReadout").textContent = `${e.target.value}%`;
  });

  function drawStaticOsc() {
    const canvas = document.getElementById("oscCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = Math.max(96, Math.floor(rect.height));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#080A0D";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(242, 239, 233, 0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
  }

  function startOscilloscope() {
    if (oscAnimId) cancelAnimationFrame(oscAnimId);
    const canvas = document.getElementById("oscCanvas");
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d");
    const bufferLen = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLen);
    const render = () => {
      oscAnimId = requestAnimationFrame(render);
      const rect = canvas.getBoundingClientRect();
      if (
        canvas.width !== Math.floor(rect.width) ||
        canvas.height !== Math.floor(rect.height)
      ) {
        canvas.width = Math.max(300, Math.floor(rect.width));
        canvas.height = Math.max(96, Math.floor(rect.height));
      }
      analyser.getByteTimeDomainData(dataArray);
      ctx.fillStyle = "#080A0D";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(242, 239, 233, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      ctx.lineWidth = 2.2;
      ctx.strokeStyle = chaosMode ? "#D1342C" : "#E2A33E";
      ctx.beginPath();
      const sliceWidth = canvas.width / bufferLen;
      let x = 0;
      for (let i = 0; i < bufferLen; i++) {
        const y = ((dataArray[i] / 128.0) * canvas.height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
    };
    render();
  }

  // 5. MEMBERS 35MM CONTACT SHEET
  function renderMembers() {
    const grid = document.getElementById("membersGrid");
    if (!grid) return;
    const filtered =
      currentFilter === "all"
        ? MEMBERS
        : MEMBERS.filter((m) => m.category === currentFilter);
    grid.innerHTML = filtered
      .map(
        (member) => `
          <button
            type="button"
            data-member-id="${member.id}" aria-description="${member.instrument}"
            class="polaroid-card polaroid-tilt group relative flex flex-col justify-between text-left rounded-sm border border-paperLight/15 bg-paperLight text-slateInk p-3 shadow-md ${member.tilt} focus:outline-none focus:ring-2 focus:ring-signalRed"
          >



            <div>
              <div class="${member.accentBg} aspect-[4/5] w-full rounded-[2px] relative overflow-hidden">
                <img src="${member.photo}" alt="${member.name} — ${member.instrument} SPOOR" class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                <div class="absolute inset-0 bg-gradient-to-t from-slateInk/85 via-slateInk/10 to-slateInk/35"></div>




                <div class="absolute bottom-2.5 left-2.5 right-2.5">
                  <span class="inline-block rounded bg-slateInk/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paperLight backdrop-blur-[2px]">${member.instrument}</span>
                </div>
              </div>
              <div class="mt-3 px-0.5">
                <h3 class="font-display text-lg font-bold text-slateInk leading-tight group-hover:text-signalRed transition-colors">${member.name}</h3>
                <p class="mt-1 text-xs text-slateDeep/75 line-clamp-2">${member.roleTag}</p>
              </div>
            </div>




          </button>
        `,
      )
      .join("");

    grid.querySelectorAll("[data-member-id]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openMemberDrawer(btn.getAttribute("data-member-id")),
      );
    });
  }

  // 6. MERCH DROP RENDER & PRE-ORDER BAG
  function renderMerch() {
    const grid = document.getElementById("merchGrid");
    if (!grid) return;
    const list =
      currentMerchCat === "all"
        ? MERCH_ITEMS
        : MERCH_ITEMS.filter((m) => m.category === currentMerchCat);
    grid.innerHTML = list
      .map((item) => {
        const activeSize = selectedSizes[item.id] || item.sizes[0];
        const sizeButtons = item.sizes
          .map((sz) => {
            const isSel = sz === activeSize;
            return `<button type="button" data-merch-size="${item.id}" data-size-val="${sz}" class="rounded px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${isSel ? "bg-butterscotch text-slateInk" : "border border-paperLight/25 text-paperLight/80 hover:border-butterscotch"}">${sz}</button>`;
          })
          .join("");

        return `
            <article class="flex flex-col justify-between rounded-sm border border-paperLight/20 bg-[#181D24] p-4 shadow-xl transition-transform hover:-translate-y-1">
              <div>
                <div class="relative aspect-square overflow-hidden rounded-[2px] bg-slateInk mb-4">
                  <img src="${item.photo}" alt="${item.name}" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                  <span class="absolute top-2.5 left-2.5 rounded bg-slateInk/85 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-butterscotch backdrop-blur-sm">${item.tag}</span>
                </div>
                <div class="flex items-start justify-between gap-3">
                  <h3 class="font-display text-xl font-bold text-paperLight leading-snug">${item.name}</h3>
                  <span class="shrink-0 font-mono text-sm font-bold text-butterscotch">${formatIDR(item.price)}</span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-paperLight/70">${item.desc}</p>
              </div>

              <div class="mt-5 pt-4 border-t border-dashed border-paperLight/15 space-y-3.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/60">Ukuran:</span>
                  <div class="flex flex-wrap gap-1.5">${sizeButtons}</div>
                </div>
                <button type="button" data-add-merch="${item.id}" class="w-full rounded-full bg-signalRed py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors">
                  + Tambah ke Tas
                </button>
              </div>
            </article>
          `;
      })
      .join("");

    grid.querySelectorAll("[data-merch-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSizes[btn.getAttribute("data-merch-size")] =
          btn.getAttribute("data-size-val");
        renderMerch();
      });
    });

    grid.querySelectorAll("[data-add-merch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-merch");
        const item = MERCH_ITEMS.find((x) => x.id === id);
        if (!item) return;
        const size = selectedSizes[id] || item.sizes[0];
        const existing = bag.find((b) => b.id === id && b.size === size);
        if (existing?.qty >= 99) return showToast("Maksimal 99 per ukuran.");
        if (existing) existing.qty += 1;
        else
          bag.push({
            id: item.id,
            name: item.name,
            price: item.price,
            size,
            qty: 1,
            photo: item.photo,
          });
        updateBagUI();
        showToast(`${item.name} (${size}) masuk ke Tas Pre-Order!`);
      });
    });
  }

  function updateBagUI() {
    try {
      localStorage.setItem(
        bagKey,
        JSON.stringify(bag.map(({ id, size, qty }) => ({ id, size, qty }))),
      );
    } catch {}
    const totalQty = bag.reduce((sum, b) => sum + b.qty, 0);
    const totalPrice = bag.reduce((sum, b) => sum + b.price * b.qty, 0);
    document.getElementById("bagCountBadge").textContent = String(totalQty);
    document.getElementById("merchBagCountInline").textContent =
      String(totalQty);
    document.getElementById("bagTotalPrice").textContent =
      formatIDR(totalPrice);

    const list = document.getElementById("bagItemsList");
    if (!list) return;
    if (bag.length === 0) {
      list.innerHTML = `<div class="rounded border border-dashed border-paperLight/20 p-6 text-center text-sm text-paperLight/60">Tas masih kosong. Pilih merch di bagian Drop 01 untuk mulai simulasi pre-order.</div>`;
      return;
    }
    list.innerHTML = bag
      .map(
        (b, idx) => `
          <div class="flex items-center gap-3.5 rounded border border-paperLight/15 bg-slateDeep/70 p-3">
            <img src="${b.photo}" alt="${b.name}" class="h-16 w-16 shrink-0 rounded object-cover" />
            <div class="flex-1 min-w-0">
              <p class="font-display text-sm font-bold text-paperLight truncate">${b.name}</p>
              <p class="font-mono text-[10px] uppercase text-butterscotch">Size: ${b.size} · ${formatIDR(b.price)}</p>
              <div class="mt-2 flex items-center gap-2">
                <button type="button" data-bag-dec="${idx}" class="h-6 w-6 rounded border border-paperLight/25 font-mono text-xs hover:bg-paperLight/10">−</button>
                <span class="font-mono text-xs font-semibold w-5 text-center">${b.qty}</span>
                <button type="button" data-bag-inc="${idx}" class="h-6 w-6 rounded border border-paperLight/25 font-mono text-xs hover:bg-paperLight/10">+</button>
                <button type="button" data-bag-rm="${idx}" class="ml-auto font-mono text-[10px] uppercase text-paperLight/50 hover:text-signalRed">Hapus</button>
              </div>
            </div>
          </div>
        `,
      )
      .join("");

    list.querySelectorAll("[data-bag-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-bag-dec"));
        if (bag[i].qty > 1) bag[i].qty -= 1;
        else bag.splice(i, 1);
        updateBagUI();
      });
    });
    list.querySelectorAll("[data-bag-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-bag-inc"));
        if (bag[i].qty >= 99) return showToast("Maksimal 99 per ukuran.");
        bag[i].qty += 1;
        updateBagUI();
      });
    });
    list.querySelectorAll("[data-bag-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bag.splice(Number(btn.getAttribute("data-bag-rm")), 1);
        updateBagUI();
      });
    });
  }

  function openBagDrawer() {
    const overlay = document.getElementById("bagDrawerOverlay");
    const backdrop = document.getElementById("bagBackdrop");
    const panel = document.getElementById("bagPanel");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      backdrop.classList.add("opacity-100");
      panel.classList.remove("translate-x-full");
      panel.classList.add("translate-x-0");
    });
  }

  function closeBagDrawer() {
    const overlay = document.getElementById("bagDrawerOverlay");
    const backdrop = document.getElementById("bagBackdrop");
    const panel = document.getElementById("bagPanel");
    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0");
    panel.classList.remove("translate-x-0");
    panel.classList.add("translate-x-full");
    document.body.style.overflow = "";
    setTimeout(() => overlay.classList.add("hidden"), 280);
  }

  document
    .getElementById("openBagBtn")
    .addEventListener("click", openBagDrawer);
  document
    .getElementById("merchViewBagBtn")
    .addEventListener("click", openBagDrawer);
  document
    .getElementById("closeBagBtn")
    .addEventListener("click", closeBagDrawer);
  document
    .getElementById("bagBackdrop")
    .addEventListener("click", closeBagDrawer);
  document.getElementById("clearBagBtn").addEventListener("click", () => {
    bag = [];
    updateBagUI();
    showToast("Tas Pre-Order dikosongkan.");
  });
  document.getElementById("copyOrderBtn").addEventListener("click", () => {
    if (bag.length === 0) {
      showToast("Tambahkan minimal 1 item merch dulu.");
      return;
    }
    const total = bag.reduce((s, b) => s + b.price * b.qty, 0);
    const lines = [
      "Halo SPOOR (@spoor.wav), saya mau pre-order Merch Drop 01:",
      "",
      ...bag.map(
        (b) =>
          `• ${b.name} (${b.size}) × ${b.qty} — ${formatIDR(b.price * b.qty)}`,
      ),
      "",
      `Estimasi Total: ${formatIDR(total)}`,
      "Mohon info ketersediaan & pembayaran ya!",
    ].join("\n");
    copyText(lines, "Draft pesanan pre-order berhasil disalin!");
  });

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

  // 8. SIGNAL TUNER CITIES CHART
  function renderCitiesChart() {
    const container = document.getElementById("citiesChart");
    if (!container) return;
    const maxVal = Math.max(...TOP_CITIES.map((c) => c.listeners), 1);
    container.innerHTML = TOP_CITIES.map((item, idx) => {
      const pct = Math.round((item.listeners / maxVal) * 100);
      const isSelected = idx === selectedCityIdx;
      const barColor = isSelected
        ? "bg-signalRed"
        : idx === 0
          ? "bg-butterscotch"
          : "bg-slateInk";
      return `
            <button type="button" data-city-idx="${idx}" class="w-full text-left rounded p-2 -mx-2 transition-colors ${isSelected ? "bg-khaki/80" : "hover:bg-khaki/40"}">
              <div class="mb-1.5 flex items-baseline justify-between gap-2">
                <span class="text-sm font-semibold text-slateInk flex items-center gap-2">
                  <span class="font-mono text-[10px] text-slateDeep/65">${item.freq}</span>
                  <span>${item.city}</span>
                </span>
                <span class="font-mono text-xs font-semibold ${isSelected ? "text-signalRed" : "text-slateDeep"}">${item.listeners} pendengar</span>
              </div>
              <div class="h-3 w-full overflow-hidden rounded-full bg-khaki">
                <div class="h-full rounded-full ${barColor} transition-all duration-500" style="width: ${pct}%"></div>
              </div>
            </button>
          `;
    }).join("");

    const active = TOP_CITIES[selectedCityIdx];
    document.getElementById("tunerBadge").textContent =
      `${active.freq} · ${active.city.replace(", ID", "")}`;
    document.getElementById("tunerReadoutText").textContent =
      `SIGNAL LOCKED: ${active.city.toUpperCase()} (${active.listeners} PENDENGAR)`;
    document.getElementById("tunerNeedle").style.left = `${active.pos}%`;

    container.querySelectorAll("[data-city-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCityIdx = Number(btn.getAttribute("data-city-idx"));
        renderCitiesChart();
      });
    });
  }

  // 9. MEMBER DRAWER
  function openMemberDrawer(memberId) {
    const idx = MEMBERS.findIndex((m) => m.id === memberId);
    if (idx === -1) return;
    currentMemberIndex = idx;
    updateDrawerContent();
    const overlay = document.getElementById("memberDrawerOverlay");
    const backdrop = document.getElementById("drawerBackdrop");
    const panel = document.getElementById("drawerPanel");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      backdrop.classList.add("opacity-100");
      panel.classList.remove("translate-x-full");
      panel.classList.add("translate-x-0");
    });
  }

  function updateDrawerContent() {
    const m = MEMBERS[currentMemberIndex];
    if (!m) return;
    document.getElementById("drawerIndex").textContent = `${m.index} / 05`;
    document.getElementById("drawerInstrument").textContent = m.instrument;
    document.getElementById("drawerMemberName").textContent = m.name;
    document.getElementById("drawerMonogram").textContent = m.monogram;
    document.getElementById("drawerRoleTag").textContent = m.roleTag;
    document.getElementById("drawerBio").textContent = m.bio;
    const photoEl = document.getElementById("drawerPhoto");
    if (photoEl) {
      photoEl.src = m.photo;
      photoEl.alt = `${m.name} — ${m.instrument} SPOOR`;
    }
    const voiceBtn = document.getElementById("drawerVoiceBtn");
    if (voiceBtn) {
      const isVito = m.id === "vito";
      voiceBtn.classList.toggle("hidden", !isVito);
      if (isVito) playVitoVoice();
    }
  }

  function closeMemberDrawer() {
    const overlay = document.getElementById("memberDrawerOverlay");
    const backdrop = document.getElementById("drawerBackdrop");
    const panel = document.getElementById("drawerPanel");
    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0");
    panel.classList.remove("translate-x-0");
    panel.classList.add("translate-x-full");
    document.body.style.overflow = "";
    setTimeout(() => overlay.classList.add("hidden"), 280);
  }

  document
    .getElementById("drawerPlayPedalBtn")
    .addEventListener("click", () => {
      const m = MEMBERS[currentMemberIndex];
      if (m) triggerPedalSound(m.id);
    });

  // Mobile menu
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  mobileToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    mobileToggle.setAttribute("aria-expanded", String(!isHidden));
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Release Tabs
  function activateReleaseTab(tabName) {
    document.querySelectorAll(".release-tab").forEach((btn) => {
      const isActive = btn.getAttribute("data-release-tab") === tabName;
      btn.classList.toggle("bg-paperLight", isActive);
      btn.classList.toggle("text-slateInk", isActive);
      btn.classList.toggle("font-semibold", isActive);
      btn.classList.toggle("text-paperLight/75", !isActive);
    });
    document.querySelectorAll(".release-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabName}`);
    });
  }

  document.getElementById("heroListenBtn").addEventListener("click", () => {
    activateReleaseTab("player");
    document.getElementById("rilisan").scrollIntoView({ behavior: "smooth" });
  });
  document.querySelectorAll(".release-tab").forEach((btn) => {
    btn.addEventListener("click", () =>
      activateReleaseTab(btn.getAttribute("data-release-tab")),
    );
  });
  document
    .getElementById("copySpotifyLinkBtn")
    .addEventListener("click", () => {
      copyText(SPOTIFY_ALBUM_URL, 'Tautan Spotify "Smoking Kills" disalin!');
    });

  // Member filters
  document.querySelectorAll(".member-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-member-filter");
      document.querySelectorAll(".member-filter").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-butterscotch", active);
        b.classList.toggle("text-slateInk", active);
        b.classList.toggle("font-semibold", active);
        b.classList.toggle("bg-[#15191F]/85", !active);
        b.classList.toggle("text-paperLight", !active);
        b.classList.toggle("border", !active);
        b.classList.toggle("border-paperLight/25", !active);
      });
      renderMembers();
    });
  });

  // Drawer listeners
  document
    .getElementById("closeDrawerBtn")
    .addEventListener("click", closeMemberDrawer);
  document
    .getElementById("drawerBackdrop")
    .addEventListener("click", closeMemberDrawer);
  document.getElementById("prevMemberBtn").addEventListener("click", () => {
    currentMemberIndex =
      (currentMemberIndex - 1 + MEMBERS.length) % MEMBERS.length;
    updateDrawerContent();
  });
  document.getElementById("nextMemberBtn").addEventListener("click", () => {
    currentMemberIndex = (currentMemberIndex + 1) % MEMBERS.length;
    updateDrawerContent();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag =
      e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const isTyping = tag === "input" || tag === "textarea" || tag === "select";
    const drawerOpen = !document
      .getElementById("memberDrawerOverlay")
      .classList.contains("hidden");
    const bagOpen = !document
      .getElementById("bagDrawerOverlay")
      .classList.contains("hidden");
    const lightboxOpen = !document
      .getElementById("lightboxOverlay")
      .classList.contains("hidden");
    const pressOpen = !document
      .getElementById("pressModalOverlay")
      .classList.contains("hidden");

    if (e.key === "Escape") {
      if (drawerOpen) closeMemberDrawer();
      if (bagOpen) closeBagDrawer();
      if (lightboxOpen) closeLightbox();
      if (pressOpen) closePressModal();
      return;
    }
    if (lightboxOpen && e.key === "ArrowLeft") {
      const len = getFilteredGallery().length;
      currentLightboxIndex = (currentLightboxIndex - 1 + len) % len;
      updateLightbox();
      return;
    }
    if (lightboxOpen && e.key === "ArrowRight") {
      const len = getFilteredGallery().length;
      currentLightboxIndex = (currentLightboxIndex + 1) % len;
      updateLightbox();
      return;
    }
    if (drawerOpen && e.key === "ArrowLeft") {
      currentMemberIndex =
        (currentMemberIndex - 1 + MEMBERS.length) % MEMBERS.length;
      updateDrawerContent();
      return;
    }
    if (drawerOpen && e.key === "ArrowRight") {
      currentMemberIndex = (currentMemberIndex + 1) % MEMBERS.length;
      updateDrawerContent();
      return;
    }
    if (isTyping) return;

    if (e.key.toLowerCase() === "c") setChaosMode(!chaosMode);
    else if (["1", "2", "3", "4", "5"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (rgPlaying && !rgAutoPlay) {
        handleRgLaneHit(idx);
      } else if (MEMBERS[idx]) {
        triggerPedalSound(MEMBERS[idx].id);
      }
    }
  });

  // Press Kit Modal
  const pressOverlay = document.getElementById("pressModalOverlay");
  function openPressModal() {
    pressOverlay.classList.remove("hidden");
    pressOverlay.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
  function closePressModal() {
    pressOverlay.classList.add("hidden");
    pressOverlay.classList.remove("flex");
    document.body.style.overflow = "";
  }
  document
    .getElementById("openPressModalBtn")
    .addEventListener("click", openPressModal);
  document
    .getElementById("closePressModalBtn")
    .addEventListener("click", closePressModal);
  document
    .getElementById("dismissPressBtn")
    .addEventListener("click", closePressModal);
  document
    .getElementById("pressBackdrop")
    .addEventListener("click", closePressModal);
  document.getElementById("copyBioBtn").addEventListener("click", () => {
    const shortBio =
      'SPOOR adalah band alternative rock lima personel asal Jakarta (terbentuk 2026) yang terdiri dari Vito Rakatama (gitar), Erlangga (vokal), Robin Kenobi (gitar), Jacky (bass), dan Rifki (drum). Single debut: "Smoking Kills" (Netrilis Music, 2026).';
    copyText(shortBio, "Bio pendek SPOOR disalin!");
  });

  // Booking: keep a copyable DM if delivery cannot be confirmed.
  const bookingForm = document.getElementById("bookingForm");
  const send = document.getElementById("sendBooking");
  const reset = document.getElementById("resetBookingBtn");
  const error = document.getElementById("bookingError");
  const success = document.getElementById("bookingSuccess");
  const draftBox = document.getElementById("bookingDraftBox");
  const draft = document.getElementById("bookingDraftText");
  const fields = {
    name: "Name",
    email: "Email",
    kind: "Type",
    date: "Date",
    location: "Location",
    note: "Note",
    website: "Website",
  };
  function clearBookingStatus() {
    [error, success, draftBox].forEach((el) => el.classList.add("hidden"));
    draft.textContent = "";
    send.disabled = false;
  }
  bookingForm.addEventListener("input", clearBookingStatus);
  reset.onclick = () => {
    bookingForm.reset();
    clearBookingStatus();
  };
  document.getElementById("copyDraftBtn").onclick = () =>
    copyText(draft.textContent, "Teks disalin.");
  bookingForm.onsubmit = async (event) => {
    event.preventDefault();
    if (send.disabled || !bookingForm.reportValidity()) return;
    clearBookingStatus();
    const data = Object.fromEntries(
      Object.entries(fields).map(([key, id]) => [
        key,
        document.getElementById("book" + id).value.trim(),
      ]),
    );
    if (
      !data.name ||
      !data.location ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)
    ) {
      error.textContent = "Periksa nama, lokasi, dan alamat email.";
      error.classList.remove("hidden");
      return;
    }
    const controls = [...bookingForm.elements];
    controls.forEach((el) => (el.disabled = true));
    send.textContent = "Mengirim…";
    let notice =
      "Pengiriman belum terkonfirmasi. Salin pesan untuk DM ke @spoor.wav.";
    try {
      if (location.protocol === "file:") throw Error();
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(18000),
      });
      if (response.status === 429)
        notice = "Terlalu banyak permintaan. Tunggu 10 menit atau gunakan DM.";
      if (response.status === 400)
        notice = "Periksa kembali alamat email dan detail acara.";
      if (response.status !== 202 || (await response.json()).accepted !== true)
        throw Error();
      success.classList.remove("hidden");
    } catch {
      error.textContent = notice;
      error.classList.remove("hidden");
      draft.textContent = [
        `Halo SPOOR, saya ${data.name}.`,
        data.kind,
        `Tanggal: ${data.date || "Fleksibel"}`,
        `Lokasi: ${data.location}`,
        `Email: ${data.email}`,
        data.note,
      ].join("\n");
      draftBox.classList.remove("hidden");
    } finally {
      controls.forEach((el) => (el.disabled = false));
      send.disabled = !success.classList.contains("hidden");
      send.textContent = "Kirim ke SPOOR";
    }
  };

  // Footer easter egg
  document.getElementById("trainJokeBtn").addEventListener("click", () => {
    jokeIdx = (jokeIdx + 1) % TRAIN_JOKES.length;
    document.getElementById("trainJokeText").textContent = TRAIN_JOKES[jokeIdx];
  });

  window.addEventListener("resize", () => {
    if (!analyser) drawStaticOsc();
  });

  const drawerVoiceBtn = document.getElementById("drawerVoiceBtn");
  if (drawerVoiceBtn) {
    drawerVoiceBtn.addEventListener("click", () => playVitoVoice());
  }

  // 10. BECOME A SPOORTER! NEWSLETTER
  const SPOORTER_KEY = "spoor_spoorter_v1";
  const spoorterForm = document.getElementById("spoorterForm");
  const spoorterErr = document.getElementById("spoorterError");
  const spoorterPassBox = document.getElementById("spoorterPassBox");
  const spoorterPassCode = document.getElementById("spoorterPassCode");
  const spoorterPassInfo = document.getElementById("spoorterPassInfo");

  function renderSpoorterState(data) {
    if (!data) {
      spoorterForm.classList.remove("hidden");
      spoorterPassBox.classList.add("hidden");
      return;
    }
    spoorterForm.classList.add("hidden");
    spoorterPassBox.classList.remove("hidden");
    spoorterPassCode.textContent = data.code;
    spoorterPassInfo.textContent = `Selamat datang, ${data.name}! Update akan dikirim ke ${data.email}.`;
  }

  function loadSpoorter() {
    try {
      const raw = localStorage.getItem(SPOORTER_KEY);
      if (raw) renderSpoorterState(JSON.parse(raw));
    } catch (err) {}
  }

  spoorterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name =
      document.getElementById("spoorterName").value.trim() || "Spoorter";
    const email = document.getElementById("spoorterEmail").value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      spoorterErr.textContent = "Masukkan alamat email yang valid ya.";
      spoorterErr.classList.remove("hidden");
      return;
    }
    spoorterErr.classList.add("hidden");
    const code = "#SPR-" + String(Math.floor(100 + Math.random() * 899));
    const record = { name, email, code };
    try {
      localStorage.setItem(SPOORTER_KEY, JSON.stringify(record));
    } catch (err) {}
    renderSpoorterState(record);
    showToast("Resmi jadi Spoorter! Cek kartu keanggotaanmu.");
  });

  document.getElementById("spoorterResetBtn").addEventListener("click", () => {
    try {
      localStorage.removeItem(SPOORTER_KEY);
    } catch (err) {}
    spoorterForm.reset();
    renderSpoorterState(null);
  });

  // 11. KOLOM KOMENTAR (FAN WALL)
  const COMMENTS_KEY = "spoor_comments_v1";
  const DEFAULT_COMMENTS = [
    {
      id: "pinned-spoor",
      author: "SPOOR (@spoor.wav)",
      mood: "⚡ Official Pin",
      text: "Tinggalin jejak, kesan habis dengerin Smoking Kills, atau request kota manggung di sini!",
      time: "Pinned",
      likes: 5,
      liked: false,
      pinned: true,
    },
  ];

  let comments = DEFAULT_COMMENTS.slice();
  try {
    const saved = localStorage.getItem(COMMENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) comments = parsed;
    }
  } catch (err) {}

  function saveComments() {
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
    } catch (err) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderComments() {
    const list = document.getElementById("commentsList");
    const badge = document.getElementById("commentCountBadge");
    if (!list) return;
    if (badge) badge.textContent = `${comments.length} catatan`;

    list.innerHTML = comments
      .map(
        (c) => `
          <div class="rounded border ${c.pinned ? "border-butterscotch/40 bg-butterscotch/10" : "border-paperLight/15 bg-[#0F1318]/90"} p-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-2">
                <span class="font-display text-sm font-bold text-paperLight">${escapeHtml(c.author)}</span>
                <span class="rounded bg-paperLight/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-butterscotch">${escapeHtml(c.mood)}</span>
              </div>
              <span class="font-mono text-[10px] text-paperLight/45">${escapeHtml(c.time)}</span>
            </div>
            <p class="text-xs sm:text-sm text-paperLight/85 leading-relaxed">${escapeHtml(c.text)}</p>
            <div class="mt-2.5 flex items-center justify-between">
              <button type="button" data-like-comment="${c.id}" class="inline-flex items-center gap-1.5 rounded-full border ${c.liked ? "border-signalRed bg-signalRed/20 text-signalRed" : "border-paperLight/15 text-paperLight/65 hover:border-signalRed"} px-2.5 py-0.5 font-mono text-[10px] transition-colors">
                <span>${c.liked ? "♥" : "♡"}</span>
                <span>${c.likes}</span>
              </button>
              ${c.pinned ? "" : `<button type="button" data-del-comment="${c.id}" class="font-mono text-[10px] uppercase text-paperLight/45 hover:text-signalRed transition-colors">Hapus</button>`}
            </div>
          </div>
        `,
      )
      .join("");

    list.querySelectorAll("[data-like-comment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-like-comment");
        const target = comments.find((x) => x.id === id);
        if (!target) return;
        target.liked = !target.liked;
        target.likes += target.liked ? 1 : -1;
        saveComments();
        renderComments();
      });
    });

    list.querySelectorAll("[data-del-comment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-comment");
        comments = comments.filter((x) => x.id !== id);
        saveComments();
        renderComments();
        showToast("Komentar dihapus.");
      });
    });
  }

  const commentForm = document.getElementById("commentForm");
  const commentErr = document.getElementById("commentError");
  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("commentAuthor").value.trim();
    const mood = document.getElementById("commentMood").value;
    const text = document.getElementById("commentText").value.trim();
    if (!author || !text) {
      commentErr.textContent = "Isi nama dan komentar dulu ya.";
      commentErr.classList.remove("hidden");
      return;
    }
    commentErr.classList.add("hidden");
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const newItem = {
      id: "c-" + Date.now(),
      author,
      mood,
      text,
      time: `Baru saja · ${hh}:${mm}`,
      likes: 0,
      liked: false,
      pinned: false,
    };
    // Insert right after pinned note
    comments.splice(1, 0, newItem);
    saveComments();
    renderComments();
    commentForm.reset();
    showToast("Komentarmu sudah nempel di Spoorter Wall!");
  });

  // 12. CRAWLING BACK HOME — 60FPS RHYTHM STAGE + MULTI-STEM ENGINE + GUITAR HERO DROP
  const RG_SONG_DURATION = 263; // 04:23 real duration of Crawling Back Home
  const RG_BPM = 132;
  const RG_BEAT = 60 / RG_BPM;
  const RG_LANES = [
    { key: "1", name: "VITO", color: "#D1342C", id: "vito", stem: "guitar" },
    { key: "2", name: "ERL", color: "#E2A33E", id: "erlangga", stem: "vocals" },
    { key: "3", name: "ROBIN", color: "#4E7A51", id: "robin", stem: "guitar" },
    { key: "4", name: "JACKY", color: "#2B6CB0", id: "jacky", stem: "bass" },
    { key: "5", name: "RIFKI", color: "#B87B32", id: "rifki", stem: "drums" },
  ];
  const STEM_KEYS = ["vocals", "guitar", "bass", "drums"];
  const STEM_LABELS = {
    vocals: "Vocals (Erlangga)",
    guitar: "Guitar (Vito & Robin)",
    bass: "Bass (Jacky)",
    drums: "Drums (Rifki)",
  };
  const MEMBER_TO_STEM = {
    vito: "guitar",
    erlangga: "vocals",
    robin: "guitar",
    jacky: "bass",
    rifki: "drums",
  };

  // Real timestamped sections from CRAWLING BACK HOME FIX.wav
  const RG_SECTIONS = [
    {
      start: 0,
      end: 19,
      label: "Intro — Jangly Build",
      cue: "Intro gitar — bersiap masuk hitungan...",
      density: 1,
    },
    {
      start: 19,
      end: 35,
      label: "“1, 2, 3, GO!” Main Riff",
      cue: "“ONE, TWO, THREE, GO!” — Full band masuk!",
      density: 3,
    },
    {
      start: 35,
      end: 49,
      label: "Verse 1",
      cue: "“I’m waiting for you, I’m waiting for you again...”",
      density: 2,
    },
    {
      start: 49,
      end: 57,
      label: "Riff Break (“GO!”)",
      cue: "“GO!” — Distorsi & snare ketat",
      density: 3,
    },
    {
      start: 57,
      end: 70,
      label: "Verse 1B",
      cue: "“You know I’ll be there somewhere...”",
      density: 2,
    },
    {
      start: 70,
      end: 100,
      label: "Chorus 1 — Crawling Back Home",
      cue: "“And I’m standing still, waiting for love to come...”",
      density: 4,
    },
    {
      start: 100,
      end: 115,
      label: "Post-Chorus Riff",
      cue: "Riff gitar ganda — Vito & Robin",
      density: 3,
    },
    {
      start: 115,
      end: 129,
      label: "Verse 2",
      cue: "“Tell me anything, tell me there’s something...”",
      density: 2,
    },
    {
      start: 129,
      end: 158,
      label: "Chorus 2 — Full Energy",
      cue: "“So I go and let go... I’m crawling right back home!”",
      density: 4,
    },
    {
      start: 158,
      end: 188,
      label: "Guitar Solo",
      cue: "Solo gitar penuh — ledakan alt-rock!",
      density: 4,
    },
    {
      start: 188,
      end: 253,
      label: "Crowd Bridge — “Na-na-na”",
      cue: "“Na-na-na-na-na!” — Semua berdiri & tepuk tangan!",
      density: 3,
    },
    {
      start: 253,
      end: 263,
      label: "Outro & Crowd Cheers",
      cue: "“Thank you everybody! Crawling Back Home!”",
      density: 1,
    },
  ];

  // Generate deterministic beat-locked note chart across the 4:23 song
  const RG_NOTES = [];
  (function buildChart() {
    let idx = 0;
    for (let t = 1.0; t < 254; t += RG_BEAT) {
      const sec =
        RG_SECTIONS.find((sc) => t >= sc.start && t < sc.end) || RG_SECTIONS[0];
      const beatNum = Math.round(t / RG_BEAT);
      if (sec.density === 1) {
        if (beatNum % 2 === 0)
          RG_NOTES.push({
            id: idx++,
            time: t,
            lane: beatNum % 4 === 0 ? 0 : 2,
            hit: false,
            missed: false,
          });
      } else if (sec.density === 2) {
        RG_NOTES.push({
          id: idx++,
          time: t,
          lane: [3, 4, 1, 4][beatNum % 4],
          hit: false,
          missed: false,
        });
      } else if (sec.density === 3) {
        RG_NOTES.push({
          id: idx++,
          time: t,
          lane: [0, 4, 2, 3][beatNum % 4],
          hit: false,
          missed: false,
        });
        if (beatNum % 2 === 1) {
          RG_NOTES.push({
            id: idx++,
            time: t + RG_BEAT * 0.5,
            lane: 4,
            hit: false,
            missed: false,
          });
        }
      } else {
        RG_NOTES.push({
          id: idx++,
          time: t,
          lane: [0, 1, 4, 2][beatNum % 4],
          hit: false,
          missed: false,
        });
        if (beatNum % 2 === 0) {
          RG_NOTES.push({
            id: idx++,
            time: t + RG_BEAT * 0.5,
            lane: 3,
            hit: false,
            missed: false,
          });
        }
      }
    }
  })();

  let rgPlaying = false;
  let rgAutoPlay = true;
  let rgSmoothPolish = true;
  let rgMissDropEnabled = true;
  let rgCurrentTime = 0;
  let rgLastPerf = 0;
  let rgScore = 0;
  let rgCombo = 0;
  let rgAnimId = null;
  let rgLaneFlash = [0, 0, 0, 0, 0];
  let rgLaneMissFlash = [0, 0, 0, 0, 0];
  let rgParticles = [];
  let rgAudioEl = null;
  let rgMediaSource = null;
  let rgSingleGain = null;
  let rgHighpass = null;
  let rgWarmEQ = null;
  let rgCompressor = null;
  let rgHasRealAudio = false;

  // Multi-Stem Engine State
  let rgStemBus = null;
  let rgStemStartAudioTime = 0;
  let rgStemStartOffset = 0;
  const rgStems = {};
  STEM_KEYS.forEach((k) => {
    rgStems[k] = {
      buffer: null,
      fileName: "",
      source: null,
      gainNode: null,
      muted: false,
      solo: false,
      vol: 1.0,
      duckFactor: 1.0,
      dropped: false,
      dropAtPerf: 0,
    };
  });

  function getLoadedStemCount() {
    return STEM_KEYS.filter((k) => Boolean(rgStems[k].buffer)).length;
  }

  function hasMultiStems() {
    return getLoadedStemCount() > 0;
  }

  function getMultiStemDuration() {
    let maxD = 0;
    STEM_KEYS.forEach((k) => {
      if (rgStems[k].buffer && rgStems[k].buffer.duration > maxD) {
        maxD = rgStems[k].buffer.duration;
      }
    });
    return maxD || RG_SONG_DURATION;
  }

  function fmtMMSS(sec) {
    const sVal = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(sVal / 60)).padStart(2, "0");
    const r = String(sVal % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function ensurePolishRack() {
    ensureAudio();
    if (!rgHighpass) {
      rgHighpass = audioCtx.createBiquadFilter();
      rgHighpass.type = "highpass";
      rgHighpass.frequency.value = 35;

      rgWarmEQ = audioCtx.createBiquadFilter();
      rgWarmEQ.type = "peaking";
      rgWarmEQ.frequency.value = 2800;
      rgWarmEQ.Q.value = 1.0;
      rgWarmEQ.gain.value = 2.0;

      rgCompressor = audioCtx.createDynamicsCompressor();
      rgCompressor.threshold.value = -16;
      rgCompressor.knee.value = 14;
      rgCompressor.ratio.value = 2.8;
      rgCompressor.attack.value = 0.012;
      rgCompressor.release.value = 0.18;
    }
    if (!rgStemBus) {
      rgStemBus = audioCtx.createGain();
      rgStemBus.gain.value = 1.0;
      STEM_KEYS.forEach((k) => {
        const g = audioCtx.createGain();
        g.gain.value = 1.0;
        g.connect(rgStemBus);
        rgStems[k].gainNode = g;
      });
    }
  }

  function setupAudioPolishChain() {
    ensurePolishRack();
    if (rgAudioEl && !rgMediaSource) {
      rgMediaSource = audioCtx.createMediaElementSource(rgAudioEl);
      rgSingleGain = audioCtx.createGain();
      rgSingleGain.gain.value = 1.0;
      rgMediaSource.connect(rgSingleGain);
    }
    applyPolishRouting();
  }

  function applyPolishRouting() {
    if (!audioCtx || !masterGain) return;
    ensurePolishRack();
    try {
      if (rgSingleGain) rgSingleGain.disconnect();
    } catch (e) {}
    try {
      if (rgStemBus) rgStemBus.disconnect();
    } catch (e) {}
    try {
      rgHighpass.disconnect();
    } catch (e) {}
    try {
      rgWarmEQ.disconnect();
    } catch (e) {}
    try {
      rgCompressor.disconnect();
    } catch (e) {}

    const dest = rgSmoothPolish ? rgHighpass : masterGain;
    if (rgSingleGain) rgSingleGain.connect(dest);
    if (rgStemBus) rgStemBus.connect(dest);

    if (rgSmoothPolish) {
      rgHighpass.connect(rgWarmEQ);
      rgWarmEQ.connect(rgCompressor);
      rgCompressor.connect(masterGain);
    }
  }

  function computeEffectiveStemGain(stemKey) {
    const st = rgStems[stemKey];
    if (!st) return 1.0;
    const anySolo = STEM_KEYS.some((k) => rgStems[k].solo);
    if (st.muted) return 0.0;
    if (anySolo && !st.solo) return 0.0;
    return Math.max(0, Math.min(1, st.vol * st.duckFactor));
  }

  function syncAllStemGains(smoothSec) {
    const tc = smoothSec || 0.04;
    STEM_KEYS.forEach((k) => {
      const st = rgStems[k];
      const target = computeEffectiveStemGain(k);
      if (st.gainNode && audioCtx) {
        st.gainNode.gain.setTargetAtTime(target, audioCtx.currentTime, tc);
      }
      // Update stem card meter & state UI
      const pct = Math.round(target * 100);
      const barEl = document.querySelector(`[data-stem-bar="${k}"]`);
      const stateEl = document.querySelector(`[data-stem-state="${k}"]`);
      const cardEl = document.querySelector(`[data-stem-card="${k}"]`);
      const muteBtn = document.querySelector(`[data-stem-mute="${k}"]`);
      const soloBtn = document.querySelector(`[data-stem-solo="${k}"]`);
      if (barEl) {
        barEl.style.width = `${pct}%`;
        barEl.style.opacity = st.muted ? "0.25" : "1";
      }
      if (stateEl) {
        if (st.muted) {
          stateEl.textContent = "MUTE";
          stateEl.className =
            "shrink-0 font-mono text-[9px] font-bold text-paperLight/40";
        } else if (st.dropped) {
          stateEl.textContent = `DROP ${pct}%`;
          stateEl.className =
            "shrink-0 font-mono text-[9px] font-bold text-signalRed animate-pulse";
        } else {
          stateEl.textContent = `${pct}%`;
          stateEl.className =
            "shrink-0 font-mono text-[9px] font-bold text-butterscotch";
        }
      }
      if (cardEl) {
        cardEl.classList.toggle("border-signalRed", st.dropped && !st.muted);
        cardEl.classList.toggle(
          "border-paperLight/15",
          !(st.dropped && !st.muted),
        );
      }
      if (muteBtn) {
        muteBtn.classList.toggle("bg-signalRed", st.muted);
        muteBtn.classList.toggle("text-paperLight", st.muted);
        muteBtn.classList.toggle("border-signalRed", st.muted);
      }
      if (soloBtn) {
        soloBtn.classList.toggle("bg-butterscotch", st.solo);
        soloBtn.classList.toggle("text-slateInk", st.solo);
        soloBtn.classList.toggle("border-butterscotch", st.solo);
      }
    });
    syncPedalboardStemVisuals();
  }

  function syncPedalboardStemVisuals() {
    const count = getLoadedStemCount();
    const badge = document.getElementById("pedalModeBadge");
    const dot = document.getElementById("pedalModeDot");
    const hint = document.getElementById("pedalStemHint");
    if (badge && dot && hint) {
      if (count > 0) {
        badge.textContent = `PEDALBOARD: LIVE STEM MIXER (${count}/4 STEM AKTIF)`;
        dot.className = "h-2 w-2 rounded-full bg-signalRed animate-pulse";
        hint.textContent =
          "Klik pedal untuk Mute / Unmute stem instrumen asli secara langsung";
      } else {
        badge.textContent =
          "PEDALBOARD: MODE SYNTH STOMPBOX (KLIK UNTUK SOUNDCHECK)";
        dot.className = "h-2 w-2 rounded-full bg-butterscotch";
        hint.textContent =
          "Muat stem di atas agar pedal mengontrol Mute/Aktif stem asli";
      }
    }
    document.querySelectorAll("[data-pedal-id]").forEach((btn) => {
      const pid = btn.getAttribute("data-pedal-id");
      const sk = MEMBER_TO_STEM[pid];
      const st = rgStems[sk];
      const led = btn.querySelector(".pedal-led");
      if (!st || !st.buffer) {
        btn.style.opacity = "1";
        if (led) {
          led.classList.remove("bg-signalRed", "bg-moss");
          led.classList.add("bg-black/45");
        }
        return;
      }
      const isSilenced =
        st.muted || (STEM_KEYS.some((k) => rgStems[k].solo) && !st.solo);
      btn.style.opacity = isSilenced ? "0.45" : "1";
      if (led) {
        led.classList.remove("bg-black/45", "bg-signalRed", "bg-moss");
        led.classList.add(
          isSilenced ? "bg-black/45" : st.dropped ? "bg-signalRed" : "bg-moss",
        );
      }
    });
  }

  function handlePedalStemToggle(memberId) {
    const sk = MEMBER_TO_STEM[memberId];
    if (!sk || !rgStems[sk] || !rgStems[sk].buffer) return false;
    rgStems[sk].muted = !rgStems[sk].muted;
    syncAllStemGains(0.03);
    const statusEl = document.getElementById("audioStatusText");
    if (statusEl) {
      statusEl.textContent = `STEM ${sk.toUpperCase()}: ${rgStems[sk].muted ? "MUTED" : "ACTIVE"}`;
    }
    showToast(`${STEM_LABELS[sk]}: ${rgStems[sk].muted ? "Muted" : "Aktif"}`);
    return true;
  }

  function triggerStemDrop(stemKey, laneIdx) {
    if (!rgMissDropEnabled) return;
    const st = rgStems[stemKey];
    if (!st) return;
    st.duckFactor = 0.12;
    st.dropped = true;
    st.dropAtPerf = performance.now();
    if (typeof laneIdx === "number") rgLaneMissFlash[laneIdx] = 1.0;
    syncAllStemGains(0.035);
    // Subtle dip if playing single-file audio without stems
    if (!hasMultiStems() && rgHasRealAudio && rgSingleGain && audioCtx) {
      rgSingleGain.gain.setTargetAtTime(0.45, audioCtx.currentTime, 0.03);
    }
  }

  function recoverStemDrop(stemKey) {
    const st = rgStems[stemKey];
    if (!st) return;
    if (st.dropped || st.duckFactor < 0.99) {
      st.duckFactor = 1.0;
      st.dropped = false;
      syncAllStemGains(0.03);
    }
    if (!hasMultiStems() && rgHasRealAudio && rgSingleGain && audioCtx) {
      rgSingleGain.gain.setTargetAtTime(1.0, audioCtx.currentTime, 0.03);
    }
  }

  function recoverAllStems() {
    STEM_KEYS.forEach((k) => {
      rgStems[k].duckFactor = 1.0;
      rgStems[k].dropped = false;
    });
    syncAllStemGains(0.04);
    if (rgSingleGain && audioCtx) {
      rgSingleGain.gain.setTargetAtTime(1.0, audioCtx.currentTime, 0.03);
    }
  }

  function stopStemSources() {
    STEM_KEYS.forEach((k) => {
      if (rgStems[k].source) {
        try {
          rgStems[k].source.stop();
        } catch (e) {}
        try {
          rgStems[k].source.disconnect();
        } catch (e) {}
        rgStems[k].source = null;
      }
    });
  }

  function startStemSourcesAt(offsetSec) {
    ensurePolishRack();
    applyPolishRouting();
    stopStemSources();
    const now = audioCtx.currentTime + 0.02;
    rgStemStartAudioTime = now;
    rgStemStartOffset = Math.max(0, offsetSec);
    STEM_KEYS.forEach((k) => {
      const st = rgStems[k];
      if (!st.buffer || !st.gainNode) return;
      if (rgStemStartOffset >= st.buffer.duration) return;
      const src = audioCtx.createBufferSource();
      src.buffer = st.buffer;
      src.connect(st.gainNode);
      src.start(now, rgStemStartOffset);
      st.source = src;
    });
    syncAllStemGains(0.02);
  }

  function updateMultiStemHeaderUI() {
    const count = getLoadedStemCount();
    const badge = document.getElementById("stemCountBadge");
    const clearBtn = document.getElementById("rgClearStemsBtn");
    if (badge) badge.textContent = `${count}/4 Stem Dimuat`;
    if (clearBtn) clearBtn.classList.toggle("hidden", count === 0);

    if (count > 0) {
      const dur = Math.floor(getMultiStemDuration());
      document.getElementById("rgScrub").max = String(dur);
      document.getElementById("rgTimeDur").textContent = fmtMMSS(dur);
      document.getElementById("rgSourceBadge").textContent =
        `Multi-Stem (${count}/4 Aktif)`;
    } else if (!rgHasRealAudio) {
      document.getElementById("rgScrub").max = String(RG_SONG_DURATION);
      document.getElementById("rgTimeDur").textContent =
        fmtMMSS(RG_SONG_DURATION);
      document.getElementById("rgSourceBadge").textContent =
        "Synth Demo (132 BPM)";
    }
    syncAllStemGains(0.03);
  }

  async function loadStemFile(stemKey, file) {
    if (!file || !rgStems[stemKey]) return;
    ensurePolishRack();
    const fileLabel = document.querySelector(`[data-stem-file="${stemKey}"]`);
    const upLabel = document.querySelector(
      `[data-stem-upload-label="${stemKey}"]`,
    );
    if (fileLabel) fileLabel.textContent = "Memproses audio...";
    try {
      const arrBuf = await file.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arrBuf);
      rgStems[stemKey].buffer = decoded;
      rgStems[stemKey].fileName = file.name;
      rgStems[stemKey].muted = false;
      rgStems[stemKey].duckFactor = 1.0;
      rgStems[stemKey].dropped = false;
      if (fileLabel) {
        fileLabel.textContent = file.name;
        fileLabel.className =
          "font-mono text-[9px] text-paperLight/85 truncate";
      }
      if (upLabel) upLabel.textContent = "Ganti";
      // Pause single-file audio if switching into multi-stem mode
      if (rgAudioEl && !rgAudioEl.paused) rgAudioEl.pause();
      updateMultiStemHeaderUI();
      if (rgPlaying) {
        startStemSourcesAt(rgCurrentTime);
      }
      showToast(
        `Stem ${STEM_LABELS[stemKey]} siap (${fmtMMSS(decoded.duration)})!`,
      );
    } catch (err) {
      if (fileLabel) fileLabel.textContent = "Gagal membaca file audio";
      showToast(
        `Gagal decode ${file.name}. Pastikan format MP3/WAV/OGG valid.`,
      );
    }
  }

  function detectStemKeyFromName(filename) {
    const lower = filename.toLowerCase();
    if (/(vocal|vox|sing|voice|erl)/.test(lower)) return "vocals";
    if (/(guitar|gtr|gitar|vito|robin)/.test(lower)) return "guitar";
    if (/(bass|bas|jacky)/.test(lower)) return "bass";
    if (/(drum|perc|beat|kick|snare|rifki)/.test(lower)) return "drums";
    return null;
  }

  function resetRgNotesFrom(timeSec) {
    for (let i = 0; i < RG_NOTES.length; i++) {
      RG_NOTES[i].hit = RG_NOTES[i].time < timeSec - 0.1;
      RG_NOTES[i].missed = false;
    }
  }

  function spawnHitParticles(laneIdx, color) {
    const canvas = document.getElementById("rgCanvas");
    if (!canvas) return;
    const laneW = canvas.width / 5;
    const cx = laneIdx * laneW + laneW / 2;
    const cy = canvas.height - 46;
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI + Math.random() * Math.PI;
      const spd = 1.8 + Math.random() * 3.8;
      rgParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        life: 1.0,
        color,
      });
    }
  }

  function handleRgLaneHit(laneIdx, isAuto) {
    rgLaneFlash[laneIdx] = 1.0;
    const judgeEl = document.getElementById("rgJudgeBadge");
    const lane = RG_LANES[laneIdx];

    let best = null;
    let bestDiff = 999;
    for (let i = 0; i < RG_NOTES.length; i++) {
      const n = RG_NOTES[i];
      if (n.lane !== laneIdx || n.hit || n.missed) continue;
      const diff = Math.abs(n.time - rgCurrentTime);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = n;
      }
      if (n.time > rgCurrentTime + 0.3) break;
    }

    if (best && bestDiff <= 0.18) {
      best.hit = true;
      const isPerfect = bestDiff <= 0.085;
      rgCombo += 1;
      rgScore +=
        (isPerfect ? 100 : 60) * Math.min(4, 1 + Math.floor(rgCombo / 12));
      spawnHitParticles(laneIdx, lane.color);
      recoverStemDrop(lane.stem);
      if (judgeEl) {
        judgeEl.textContent = isAuto
          ? "AUTO · SYNC"
          : isPerfect
            ? "PERFECT!"
            : "GOOD";
      }
      if (!hasMultiStems() && !rgHasRealAudio) {
        triggerPedalSound(lane.id);
      }
    } else if (!isAuto) {
      rgCombo = 0;
      triggerStemDrop(lane.stem, laneIdx);
      if (judgeEl)
        judgeEl.textContent = `MISS · ${lane.stem.toUpperCase()} DROP`;
      if (!hasMultiStems() && !rgHasRealAudio) triggerPedalSound(lane.id);
    }
    document.getElementById("rgScoreBadge").textContent =
      `${rgScore.toLocaleString("id-ID")} · ${rgCombo}x`;
  }

  function drawRgFrame(nowPerf) {
    const canvas = document.getElementById("rgCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (
      canvas.width !== Math.floor(rect.width) ||
      canvas.height !== Math.floor(rect.height)
    ) {
      canvas.width = Math.max(320, Math.floor(rect.width));
      canvas.height = Math.max(240, Math.floor(rect.height));
    }

    const multiActive = hasMultiStems();
    if (rgPlaying) {
      if (multiActive && audioCtx) {
        rgCurrentTime = Math.max(
          0,
          rgStemStartOffset + (audioCtx.currentTime - rgStemStartAudioTime),
        );
      } else if (rgHasRealAudio && rgAudioEl && !rgAudioEl.paused) {
        rgCurrentTime = rgAudioEl.currentTime;
      } else {
        const dt = Math.min(0.05, (nowPerf - rgLastPerf) / 1000);
        rgCurrentTime += dt;
      }
      rgLastPerf = nowPerf;

      // Auto-recover dropped stems gently after 3.2s if no notes occurred in that lane
      STEM_KEYS.forEach((k) => {
        if (rgStems[k].dropped && nowPerf - rgStems[k].dropAtPerf > 3200) {
          recoverStemDrop(k);
        }
      });

      const dur = multiActive
        ? getMultiStemDuration()
        : rgHasRealAudio && rgAudioEl && rgAudioEl.duration
          ? rgAudioEl.duration
          : RG_SONG_DURATION;
      if (rgCurrentTime >= dur) {
        stopRg();
      }

      document.getElementById("rgTimeCur").textContent = fmtMMSS(rgCurrentTime);
      document.getElementById("rgScrub").value = String(rgCurrentTime);
      const sec = RG_SECTIONS.find(
        (sc) => rgCurrentTime >= sc.start && rgCurrentTime < sc.end,
      );
      if (sec) {
        document.getElementById("rgSectionBadge").textContent =
          `${fmtMMSS(rgCurrentTime)} · ${sec.label}`;
        document.getElementById("rgLyricCue").textContent = sec.cue;
      }

      for (let i = 0; i < RG_NOTES.length; i++) {
        const n = RG_NOTES[i];
        if (n.hit || n.missed) continue;
        if (rgAutoPlay && Math.abs(n.time - rgCurrentTime) <= 0.035) {
          handleRgLaneHit(n.lane, true);
        } else if (!rgAutoPlay && rgCurrentTime - n.time > 0.2) {
          n.missed = true;
          rgCombo = 0;
          const lane = RG_LANES[n.lane];
          triggerStemDrop(lane.stem, n.lane);
          document.getElementById("rgJudgeBadge").textContent =
            `MISS · ${lane.stem.toUpperCase()} DROP`;
          document.getElementById("rgScoreBadge").textContent =
            `${rgScore.toLocaleString("id-ID")} · 0x`;
        }
        if (n.time > rgCurrentTime + 2.2) break;
      }
    }

    // Render 60fps Canvas Highway
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const laneW = W / 5;
    const hitY = H - 46;
    const lookAhead = 1.65;

    ctx.fillStyle = "#080A0E";
    ctx.fillRect(0, 0, W, H);

    for (let l = 0; l < 5; l++) {
      const st = rgStems[RG_LANES[l].stem];
      if (st && st.dropped) {
        ctx.fillStyle = "rgba(209, 52, 44, 0.12)";
        ctx.fillRect(l * laneW, 0, laneW, H);
      }
      if (rgLaneMissFlash[l] > 0.01) {
        ctx.fillStyle = `rgba(209, 52, 44, ${(rgLaneMissFlash[l] * 0.35).toFixed(2)})`;
        ctx.fillRect(l * laneW, 0, laneW, H);
        rgLaneMissFlash[l] *= 0.88;
      }
      if (rgLaneFlash[l] > 0.01) {
        ctx.fillStyle =
          RG_LANES[l].color +
          Math.floor(rgLaneFlash[l] * 55)
            .toString(16)
            .padStart(2, "0");
        ctx.fillRect(l * laneW, 0, laneW, H);
        rgLaneFlash[l] *= 0.84;
      }
      ctx.strokeStyle = "rgba(242, 239, 233, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(l * laneW, 0);
      ctx.lineTo(l * laneW, H);
      ctx.stroke();
    }

    const firstBeat = Math.floor(rgCurrentTime / RG_BEAT);
    ctx.strokeStyle = "rgba(242, 239, 233, 0.07)";
    for (let b = firstBeat; b <= firstBeat + 5; b++) {
      const bt = b * RG_BEAT;
      const frac = (bt - rgCurrentTime) / lookAhead;
      if (frac < -0.1 || frac > 1.05) continue;
      const y = hitY - frac * (hitY - 26);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(226, 163, 62, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, hitY);
    ctx.lineTo(W, hitY);
    ctx.stroke();

    for (let l = 0; l < 5; l++) {
      const cx = l * laneW + laneW / 2;
      const st = rgStems[RG_LANES[l].stem];
      const isDrop = st && st.dropped;
      ctx.beginPath();
      ctx.arc(cx, hitY, 13, 0, Math.PI * 2);
      ctx.fillStyle = isDrop
        ? "rgba(209, 52, 44, 0.45)"
        : rgLaneFlash[l] > 0.15
          ? RG_LANES[l].color
          : "rgba(20, 24, 30, 0.9)";
      ctx.fill();
      ctx.strokeStyle = isDrop ? "#D1342C" : RG_LANES[l].color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#F2EFE9";
      ctx.font = 'bold 10px "IBM Plex Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(RG_LANES[l].key, cx, hitY);

      if (isDrop) {
        ctx.fillStyle = "#FF6B63";
        ctx.font = 'bold 9px "IBM Plex Mono", monospace';
        ctx.fillText("DROP", cx, hitY + 23);
      }
    }

    for (let i = 0; i < RG_NOTES.length; i++) {
      const n = RG_NOTES[i];
      if (n.hit) continue;
      const dt = n.time - rgCurrentTime;
      if (dt < -0.18) continue;
      if (dt > lookAhead) break;
      const frac = dt / lookAhead;
      const y = hitY - frac * (hitY - 26);
      const cx = n.lane * laneW + laneW / 2;
      const col = RG_LANES[n.lane].color;

      ctx.save();
      ctx.shadowColor = col;
      ctx.shadowBlur = 10;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(
        cx - Math.min(28, laneW * 0.34),
        y - 8,
        Math.min(56, laneW * 0.68),
        16,
        6,
      );
      ctx.fill();
      ctx.fillStyle = "rgba(242, 239, 233, 0.85)";
      ctx.fillRect(cx - 10, y - 2, 20, 4);
      ctx.restore();
    }

    for (let p = rgParticles.length - 1; p >= 0; p--) {
      const pt = rgParticles[p];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.15;
      pt.life -= 0.045;
      if (pt.life <= 0) {
        rgParticles.splice(p, 1);
        continue;
      }
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (
      rgPlaying ||
      rgParticles.length > 0 ||
      rgLaneFlash.some((v) => v > 0.02) ||
      rgLaneMissFlash.some((v) => v > 0.02)
    ) {
      rgAnimId = requestAnimationFrame(drawRgFrame);
    } else {
      rgAnimId = null;
    }
  }

  function startRg() {
    ensurePolishRack();
    if (isJamming) stopJam();
    rgPlaying = true;
    rgLastPerf = performance.now();
    document.getElementById("rgPlayIcon").textContent = "❚❚";
    document.getElementById("rgPlayLabel").textContent = "Jeda";
    if (hasMultiStems()) {
      startStemSourcesAt(rgCurrentTime);
    } else if (rgHasRealAudio && rgAudioEl) {
      rgAudioEl.currentTime = rgCurrentTime;
      const p = rgAudioEl.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    if (rgAnimId) cancelAnimationFrame(rgAnimId);
    rgAnimId = requestAnimationFrame(drawRgFrame);
  }

  function stopRg() {
    rgPlaying = false;
    document.getElementById("rgPlayIcon").textContent = "▶";
    document.getElementById("rgPlayLabel").textContent = "Full Play";
    stopStemSources();
    if (rgAudioEl && !rgAudioEl.paused) rgAudioEl.pause();
  }

  document.getElementById("rgPlayBtn").addEventListener("click", () => {
    if (rgPlaying) stopRg();
    else startRg();
  });

  document.getElementById("rgRestartBtn").addEventListener("click", () => {
    rgCurrentTime = 0;
    rgScore = 0;
    rgCombo = 0;
    recoverAllStems();
    resetRgNotesFrom(0);
    if (rgAudioEl) rgAudioEl.currentTime = 0;
    document.getElementById("rgScoreBadge").textContent = "0 · 0x";
    document.getElementById("rgJudgeBadge").textContent = "ULANG";
    document.getElementById("rgTimeCur").textContent = "00:00";
    document.getElementById("rgScrub").value = "0";
    if (rgPlaying) {
      if (hasMultiStems()) startStemSourcesAt(0);
    } else {
      startRg();
    }
  });

  document.getElementById("rgAutoBtn").addEventListener("click", (e) => {
    rgAutoPlay = !rgAutoPlay;
    e.currentTarget.setAttribute("aria-pressed", String(rgAutoPlay));
    e.currentTarget.textContent = rgAutoPlay
      ? "Auto-Play: ON"
      : "Auto-Play: OFF (Manual)";
    e.currentTarget.classList.toggle("bg-moss", rgAutoPlay);
    e.currentTarget.classList.toggle("bg-signalRed", !rgAutoPlay);
    if (rgAutoPlay) recoverAllStems();
    showToast(
      rgAutoPlay
        ? "Mode Auto-Play aktif — semua stem penuh!"
        : "Mode Manual aktif — miss note akan menurunkan volume stem!",
    );
  });

  document.getElementById("rgPolishBtn").addEventListener("click", (e) => {
    rgSmoothPolish = !rgSmoothPolish;
    e.currentTarget.setAttribute("aria-pressed", String(rgSmoothPolish));
    e.currentTarget.textContent = rgSmoothPolish
      ? "Smooth Polish: ON"
      : "Smooth Polish: OFF";
    applyPolishRouting();
    showToast(
      rgSmoothPolish
        ? "Audio Polish ON (High-Pass 35Hz + Warm EQ + Glue Comp)"
        : "Audio Polish OFF (Raw Direct)",
    );
  });

  document.getElementById("rgMissDropBtn").addEventListener("click", (e) => {
    rgMissDropEnabled = !rgMissDropEnabled;
    e.currentTarget.setAttribute("aria-pressed", String(rgMissDropEnabled));
    e.currentTarget.textContent = rgMissDropEnabled
      ? "Miss Drop: ON"
      : "Miss Drop: OFF";
    e.currentTarget.classList.toggle("bg-signalRed/20", rgMissDropEnabled);
    e.currentTarget.classList.toggle("border-signalRed/60", rgMissDropEnabled);
    if (!rgMissDropEnabled) recoverAllStems();
    showToast(
      rgMissDropEnabled
        ? "Guitar Hero Miss Drop aktif — miss menurunkan volume stem!"
        : "Miss Drop dimatikan — volume stem tetap penuh",
    );
  });

  document.getElementById("rgClearStemsBtn").addEventListener("click", () => {
    stopStemSources();
    STEM_KEYS.forEach((k) => {
      rgStems[k].buffer = null;
      rgStems[k].fileName = "";
      rgStems[k].muted = false;
      rgStems[k].solo = false;
      rgStems[k].vol = 1.0;
      rgStems[k].duckFactor = 1.0;
      rgStems[k].dropped = false;
      const fileLabel = document.querySelector(`[data-stem-file="${k}"]`);
      const upLabel = document.querySelector(`[data-stem-upload-label="${k}"]`);
      const volSlider = document.querySelector(`[data-stem-vol="${k}"]`);
      if (fileLabel) {
        fileLabel.textContent = "Belum dimuat (Synth)";
        fileLabel.className =
          "font-mono text-[9px] text-paperLight/45 truncate";
      }
      if (upLabel) upLabel.textContent = "+ File";
      if (volSlider) volSlider.value = "100";
    });
    if (rgPlaying) stopRg();
    updateMultiStemHeaderUI();
    showToast("Semua stem di-reset ke Synth Demo.");
  });

  // Individual stem file inputs
  document.querySelectorAll("[data-stem-input]").forEach((inp) => {
    inp.addEventListener("change", (e) => {
      const sk = inp.getAttribute("data-stem-input");
      const file = e.target.files && e.target.files[0];
      if (file) loadStemFile(sk, file);
    });
  });

  // Batch 4-stem loader with automatic filename detection
  document
    .getElementById("rgMultiStemBatchInput")
    .addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      const used = new Set();
      const assignments = [];
      // First pass: match by keyword
      files.forEach((f) => {
        const k = detectStemKeyFromName(f.name);
        if (k && !used.has(k)) {
          used.add(k);
          assignments.push([k, f]);
        }
      });
      // Second pass: assign remaining files to remaining empty slots
      const unmatched = files.filter(
        (f) => !assignments.some((a) => a[1] === f),
      );
      STEM_KEYS.forEach((k) => {
        if (!used.has(k) && unmatched.length) {
          used.add(k);
          assignments.push([k, unmatched.shift()]);
        }
      });
      for (const [k, f] of assignments) {
        await loadStemFile(k, f);
      }
      e.target.value = "";
    });

  // Per-stem Mute, Solo, Volume controls
  document.querySelectorAll("[data-stem-mute]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sk = btn.getAttribute("data-stem-mute");
      rgStems[sk].muted = !rgStems[sk].muted;
      syncAllStemGains(0.03);
    });
  });
  document.querySelectorAll("[data-stem-solo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sk = btn.getAttribute("data-stem-solo");
      rgStems[sk].solo = !rgStems[sk].solo;
      syncAllStemGains(0.03);
    });
  });
  document.querySelectorAll("[data-stem-vol]").forEach((slider) => {
    slider.addEventListener("input", () => {
      const sk = slider.getAttribute("data-stem-vol");
      rgStems[sk].vol = Number(slider.value) / 100;
      syncAllStemGains(0.02);
    });
  });

  document.getElementById("rgScrub").addEventListener("input", (e) => {
    rgCurrentTime = Number(e.target.value);
    resetRgNotesFrom(rgCurrentTime);
    if (hasMultiStems()) {
      if (rgPlaying) startStemSourcesAt(rgCurrentTime);
    } else if (rgAudioEl) {
      rgAudioEl.currentTime = rgCurrentTime;
    }
    document.getElementById("rgTimeCur").textContent = fmtMMSS(rgCurrentTime);
    if (!rgAnimId) drawRgFrame(performance.now());
  });

  document
    .getElementById("rgAudioFileInput")
    .addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      if (!rgAudioEl) {
        rgAudioEl = new Audio();
        rgAudioEl.crossOrigin = "anonymous";
      }
      rgAudioEl.src = url;
      rgAudioEl.onloadedmetadata = () => {
        rgHasRealAudio = true;
        const dur = Math.floor(rgAudioEl.duration || RG_SONG_DURATION);
        if (!hasMultiStems()) {
          document.getElementById("rgScrub").max = String(dur);
          document.getElementById("rgTimeDur").textContent = fmtMMSS(dur);
          document.getElementById("rgSourceBadge").textContent = file.name;
        }
        setupAudioPolishChain();
        rgCurrentTime = 0;
        resetRgNotesFrom(0);
        showToast(`Audio "${file.name}" dimuat! Klik Full Play.`);
        startRg();
      };
    });

  document.querySelectorAll("[data-rg-lane]").forEach((btn) => {
    btn.addEventListener("pointerdown", () => {
      const laneIdx = Number(btn.getAttribute("data-rg-lane"));
      if (rgPlaying && !rgAutoPlay) handleRgLaneHit(laneIdx, false);
      else triggerPedalSound(RG_LANES[laneIdx].id);
    });
  });

  // 13. CLEAN MULTI-PAGE ROUTER (Home / Merch / Galeri)
  function navigateTo(route, anchorId) {
    const valid = ["home", "merch", "galeri"].includes(route) ? route : "home";
    currentRoute = valid;
    document.querySelectorAll(".page-view").forEach((el) => {
      el.classList.toggle("hidden", el.id !== `page-${valid}`);
    });
    document.querySelectorAll(".nav-route-link").forEach((link) => {
      const isAct = link.getAttribute("data-route") === valid;
      link.classList.toggle("text-butterscotch", isAct);
      link.classList.toggle("font-semibold", isAct);
    });
    if (valid === "home" && anchorId) {
      requestAnimationFrame(() => {
        const target = document.getElementById(anchorId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    // Redraw canvases when returning to home
    if (valid === "home") {
      requestAnimationFrame(() => {
        if (!analyser) drawStaticOsc();
        if (!rgAnimId) drawRgFrame(performance.now());
      });
    }
  }

  document.querySelectorAll("[data-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const r = el.getAttribute("data-route");
      try {
        history.replaceState(null, "", r === "home" ? "#/" : `#/${r}`);
      } catch (err) {}
      navigateTo(r);
    });
  });

  document.querySelectorAll("[data-home-anchor]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const anc = el.getAttribute("data-home-anchor");
      navigateTo("home", anc);
    });
  });

  const navPlayBtn = document.getElementById("navPlayBtn");
  if (navPlayBtn) {
    navPlayBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home", "rilisan");
    });
  }

  // Merch category filter buttons
  document.querySelectorAll(".merch-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMerchCat = btn.getAttribute("data-merch-cat");
      document.querySelectorAll(".merch-cat-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-signalRed", active);
        b.classList.toggle("font-semibold", active);
        b.classList.toggle("bg-[#15191F]/85", !active);
        b.classList.toggle("border", !active);
        b.classList.toggle("border-paperLight/25", !active);
      });
      renderMerch();
    });
  });

  // Size chart toggle
  const toggleSizeBtn = document.getElementById("toggleSizeChartBtn");
  const sizeChartBox = document.getElementById("sizeChartBox");
  if (toggleSizeBtn && sizeChartBox) {
    toggleSizeBtn.addEventListener("click", () => {
      const isHidden = sizeChartBox.classList.toggle("hidden");
      toggleSizeBtn.textContent = isHidden
        ? "Panduan Ukuran"
        : "Tutup Panduan Ukuran";
    });
  }

  // Sync initial hash if any
  const initHash = window.location.hash;
  if (initHash === "#/merch") navigateTo("merch");
  else if (initHash === "#/galeri") navigateTo("galeri");

  // 14. SLEEK THREE.JS 3D STAGE ATMOSPHERE + MULTI-LAYER 3D TILT ENGINE
  (function initSpoor3DEnhancements() {
    function bindTilt(el, maxDeg) {
      if (!el || el.dataset.tilt3dBound) return;
      el.dataset.tilt3dBound = "1";
      el.classList.add("tilt-3d-card");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * (maxDeg * 2);
        const ry = (px - 0.5) * (maxDeg * 2);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    }

    function attachAll3DTilts() {
      const heroBoard = document.getElementById("stickerBoard");
      if (heroBoard) bindTilt(heroBoard, 6);
      document
        .querySelectorAll(".polaroid-card")
        .forEach((el) => bindTilt(el, 8));
      document
        .querySelectorAll("#merchGrid > div, #homeTeaserGrid > div")
        .forEach((el) => bindTilt(el, 6));
    }
    window.addEventListener("load", attachAll3DTilts);
    setTimeout(attachAll3DTilts, 400);

    // Sleek Audio-Reactive Three.js 3D Wireframe Soundwave + Orbital Rings + Embers
    const c3d = document.getElementById("spoor3dLayer");
    if (
      !c3d ||
      typeof THREE === "undefined" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let renderer3d;
    try {
      renderer3d = new THREE.WebGLRenderer({
        canvas: c3d,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (err) {
      return;
    }
    renderer3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer3d.setSize(window.innerWidth, window.innerHeight);

    const scene3d = new THREE.Scene();
    const cam3d = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120,
    );
    cam3d.position.set(0, 3.2, 12);

    const waveGeo = new THREE.PlaneGeometry(46, 26, 36, 20);
    waveGeo.rotateX(-Math.PI / 2.25);
    const wavePosAttr = waveGeo.attributes.position;
    const baseY = new Float32Array(wavePosAttr.count);
    for (let i = 0; i < wavePosAttr.count; i++) baseY[i] = wavePosAttr.getY(i);

    const waveMat = new THREE.MeshBasicMaterial({
      color: 0xe2a33e,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.set(0, -4.4, -8);
    scene3d.add(waveMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(6.2, 0.028, 10, 96),
      new THREE.MeshBasicMaterial({
        color: 0xd1342c,
        transparent: true,
        opacity: 0.3,
      }),
    );
    ring1.position.set(4.5, 0.5, -9);
    ring1.rotation.set(1.1, 0.4, 0);
    scene3d.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.022, 10, 84),
      new THREE.MeshBasicMaterial({
        color: 0x2b6cb0,
        transparent: true,
        opacity: 0.25,
      }),
    );
    ring2.position.set(-5.2, 1.2, -11);
    ring2.rotation.set(0.8, -0.5, 0.3);
    scene3d.add(ring2);

    const pCount = 240;
    const pArr = new Float32Array(pCount * 3);
    const pCols = new Float32Array(pCount * 3);
    const cAmber = new THREE.Color(0xe2a33e);
    const cRed = new THREE.Color(0xd1342c);
    const cIce = new THREE.Color(0xf2efe9);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 34;
      pArr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 26 - 6;
      const col = i % 3 === 0 ? cAmber : i % 3 === 1 ? cRed : cIce;
      pCols[i * 3] = col.r;
      pCols[i * 3 + 1] = col.g;
      pCols[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCols, 3));
    const pMesh = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.095,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
      }),
    );
    scene3d.add(pMesh);

    let mx = 0,
      my = 0,
      smx = 0,
      smy = 0;
    window.addEventListener(
      "mousemove",
      (e) => {
        mx = (e.clientX / window.innerWidth) * 2 - 1;
        my = -(e.clientY / window.innerHeight) * 2 + 1;
      },
      { passive: true },
    );

    window.addEventListener("resize", () => {
      cam3d.aspect = window.innerWidth / window.innerHeight;
      cam3d.updateProjectionMatrix();
      renderer3d.setSize(window.innerWidth, window.innerHeight);
    });

    const freqData3d = new Uint8Array(64);
    function render3dLoop() {
      if (!chaosMode) return;
      frame = requestAnimationFrame(render3dLoop);
      const t = performance.now() * 0.001;
      const isChaos = document.body.classList.contains("chaos-mode");
      const scrollNorm =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      smx += (mx - smx) * 0.05;
      smy += (my - smy) * 0.05;

      cam3d.position.x = smx * 1.6;
      cam3d.position.y = 3.2 - scrollNorm * 2.2 + smy * 0.8;
      cam3d.lookAt(0, -0.6 - scrollNorm * 1.4, -10);

      let audioBoost = 0;
      if (typeof analyser !== "undefined" && analyser) {
        analyser.getByteFrequencyData(freqData3d);
        let sum = 0;
        for (let b = 0; b < 16; b++) sum += freqData3d[b];
        audioBoost = (sum / (16 * 255)) * 1.8;
      }

      const speed = isChaos ? 2.4 : 1.0;
      const amp = (isChaos ? 0.72 : 0.36) + audioBoost * 1.1;
      for (let i = 0; i < wavePosAttr.count; i++) {
        const vx = wavePosAttr.getX(i);
        const vz = wavePosAttr.getZ(i);
        const yOff =
          Math.sin(vx * 0.28 + t * speed) *
          Math.cos(vz * 0.25 + t * speed * 0.8) *
          amp;
        wavePosAttr.setY(i, baseY[i] + yOff);
      }
      wavePosAttr.needsUpdate = true;
      waveMat.color.setHex(isChaos ? 0xd1342c : 0xe2a33e);
      waveMat.opacity = isChaos ? 0.28 : 0.16 + audioBoost * 0.14;

      ring1.rotation.z = t * (isChaos ? 0.45 : 0.15);
      ring1.rotation.x = 1.1 + scrollNorm * 0.9 + smy * 0.2;
      ring2.rotation.z = -t * (isChaos ? 0.38 : 0.12);
      ring2.rotation.y = -0.5 + smx * 0.3;
      pMesh.rotation.y = t * 0.025 + smx * 0.12;
      pMesh.position.y = scrollNorm * 4.0;

      renderer3d.render(scene3d, cam3d);
    }
    let frame;
    document.addEventListener("chaoschange", () => {
      if (chaosMode) frame = requestAnimationFrame(render3dLoop);
      else cancelAnimationFrame(frame);
    });
  })();

  // Initialize all interactive views
  loadSpoorter();
  renderComments();
  initDefaultStickers();
  renderPedalboard();
  renderMembers();
  renderMerch();
  updateBagUI();
  renderGallery();
  renderCitiesChart();
  drawStaticOsc();
  drawRgFrame(performance.now());

  const studio = document.getElementById("studio"),
    stageToggle = document.getElementById("stageToggle");
  stageToggle.onclick = () => {
    studio.hidden = !studio.hidden;
    stageToggle.setAttribute("aria-expanded", String(!studio.hidden));
    stageToggle.textContent = studio.hidden
      ? "Buka panggung ＋"
      : "Tutup panggung −";
    if (studio.hidden) {
      if (rgPlaying) stopRg();
      if (isJamming) stopJam();
    } else {
      drawStaticOsc();
      if (!rgPlaying) drawRgFrame(performance.now());
    }
  };
})();
