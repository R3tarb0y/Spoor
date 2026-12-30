import { setupChaos } from './chaosControl.js';
import {MEMBERS,MERCH_ITEMS} from './catalog.js';
import {initCommunity} from './community.js';
import {initCities} from './cities.js';
import {initPhotos} from './photos.js';
import {initStickers} from './stickers.js';
// Mounted once per document. Keep the original WebAudio graph alive across page navigation.
let initialized=false;
export function mountEncore(){
 if(initialized)return;initialized=true;
 const {closeLightbox,move}=initPhotos();
  const SPOTIFY_ALBUM_URL =
    "https://open.spotify.com/album/37Y3qG25896rWczKABldFa";
  const VITO_VOICE_SRC = "/assets/media/09ae3596b9be00.mp3";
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

  const TRAIN_JOKES = [
    "“And no, the name has nothing to do with trains. It just looked cute, okay?”",
    "“Serius, bukan singkatan jadwal KRL Bekasi–Tanah Abang.”",
    "“Kalau ada yang nanya arti SPOOR, jawab aja: SPOOR is SPOOR.”",
  ];

  let currentFilter = "all";
  let currentMerchCat = "all";
  let currentRoute = "home";
  let currentMemberIndex = -1;
  let jokeIdx = 0;
  let chaosMode = false;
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

  const toggleChaos = setupChaos(() => analyser, value => { chaosMode = value; }, showToast);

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
    mobileToggle.setAttribute("aria-expanded", String(!isHidden));mobileToggle.setAttribute("aria-label",isHidden?"Buka menu navigasi":"Tutup menu navigasi");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileToggle.setAttribute("aria-expanded", "false");mobileToggle.setAttribute("aria-label","Buka menu navigasi");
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
        move(-1);
      return;
    }
    if (lightboxOpen && e.key === "ArrowRight") {
        move(1);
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
    if (isTyping || e.target?.isContentEditable || e.isComposing || e.defaultPrevented ||
        e.ctrlKey || e.metaKey || e.altKey || drawerOpen || bagOpen || lightboxOpen || pressOpen) return;
    if (e.key.toLowerCase() === "c") {
      if (!e.repeat) toggleChaos();
    }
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
      if (el.classList.contains('stageLink')) {
        if (studio.hidden) stageToggle.click();
        document.getElementById('rgPlayBtn').focus({preventScroll:true});
      }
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
        if (e.pointerType !== 'mouse' || e.buttons || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

})();

 initCommunity(showToast);initStickers(showToast);initCities();
  renderPedalboard();
  renderMembers();
  renderMerch();
  updateBagUI();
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
if(/^#[a-z]+$/.test(initHash))navigateTo('home',initHash.slice(1));
}