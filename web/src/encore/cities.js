  const TOP_CITIES = [
    { city: "Bekasi, ID", listeners: 8, freq: "98.4 MHz", pos: 16 },
    { city: "Jakarta, ID", listeners: 7, freq: "101.2 MHz", pos: 38 },
    { city: "Jakarta Barat, ID", listeners: 7, freq: "103.6 MHz", pos: 56 },
    { city: "Jakarta Pusat, ID", listeners: 7, freq: "105.0 MHz", pos: 72 },
    { city: "Tangerang, ID", listeners: 5, freq: "107.3 MHz", pos: 88 },
  ];

export function initCities(){
  let selectedCityIdx = 0;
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
                <div class="h-full rounded-full ${barColor} transition-all duration-500" data-bar="${pct}"></div>
              </div>
            </button>
          `;
    }).join("");

    container.querySelectorAll("[data-bar]").forEach(bar=>bar.style.width=bar.dataset.bar+"%");const active = TOP_CITIES[selectedCityIdx];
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

renderCitiesChart();}
