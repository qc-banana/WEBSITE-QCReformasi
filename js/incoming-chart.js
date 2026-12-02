// =========================================
// GRAFIK BAD & GOOD INCOMING PER PG
// =========================================
(() => {
  const JUMLAH_WEEK = 5;
  const PGS = ["PG1", "PG2", "PG3", "PG4"];
  const COLORS = { PG1: "#4472c4", PG2: "#c0504d", PG3: "#9bbb59", PG4: "#4bacc6" };

  const el = id => document.getElementById(id);
  const toPG = v => {
    const m = String(v ?? "").toUpperCase().replace(/\s+/g, "").match(/^PG([1-4])/);
    return m ? `PG${m[1]}` : null;
  };
  const parseWeek = v => {               // "26' 2" = tahun' week
    const m = String(v ?? "").trim().match(/^(\d{2})\s*['’`]\s*(\d{1,2})$/);
    return m ? { year: 2000 + Number(m[1]), week: Number(m[2]) } : null;
  };
  const weekKey = w => w.year * 100 + w.week;
  const weekLabel = key => `${String(Math.floor(key / 100)).slice(-2)}' ${key % 100}`;
  const formatPct = v => v === null || v === undefined ? "-" : `${v.toFixed(1).replace(".", ",")}%`;

  let data = null;       // Map "PG|weekKey" -> {total, bad, good}
  const charts = {};

  async function load() {
    const { data: rows, error } = await qcSupabase.rpc("get_incoming_week_summary");
    if (error) throw error;
    data = new Map();
    rows.forEach(r => {
      const pg = toPG(r.pg), w = parseWeek(r.week);
      if (!pg || !w) return;
      data.set(`${pg}|${weekKey(w)}`, {
        total: Number(r.total) || 0, bad: Number(r.bad) || 0, good: Number(r.good) || 0
      });
    });
  }

  function render() {
    if (!data) return;

    const yearValue = el("incomingHandYearFilter")?.value || "all";
    const pgValue = el("incomingHandPGFilter")?.value || "all";
    const pgSelected = pgValue === "all" ? null : toPG(pgValue);
    const series = pgSelected ? [pgSelected] : PGS;

    const weeks = [...new Set([...data.entries()]
      .filter(([, v]) => v.total > 0)
      .map(([k]) => Number(k.split("|")[1]))
      .filter(k => yearValue === "all" || Math.floor(k / 100) === Number(yearValue))
    )].sort((a, b) => a - b).slice(-JUMLAH_WEEK);

    const info = el("incomingHandChartFilterInfo");
    if (info) info.textContent =
      `${yearValue === "all" ? "Semua Tahun" : yearValue} • ${pgSelected || "Semua PG"}`;

    [["Bad", "bad"], ["Good", "good"]].forEach(([name, field]) => {
      const canvas = el(`incoming${name}Chart`);
      if (!canvas) return;

      const datasets = series.map(pg => ({
        label: pg,
        backgroundColor: COLORS[pg],
        data: weeks.map(w => {
          const v = data.get(`${pg}|${w}`);
          return v && v.total > 0 ? v[field] / v.total * 100 : null;
        })
      }));

      charts[name]?.destroy();
      charts[name] = new Chart(canvas, {
        type: "bar",
        data: { labels: weeks.map(weekLabel), datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            datalabels: { display: false },
            legend: { position: "bottom" },
            tooltip: { callbacks: { label: c => `${c.dataset.label}: ${formatPct(c.raw)}` } }
          },
          scales: { y: { min: 0, max: 100, ticks: { callback: v => `${v}%` } } }
        }
      });
    });
  }

  async function init() {
    if (!el("incomingBadChart") && !el("incomingGoodChart")) return;
    try {
      if (!qcSupabase) throw new Error("Supabase belum terhubung.");
      await load();
      render();
    } catch (error) {
      console.error("Gagal memuat grafik Incoming:", error);
    }

    // Ikut filter Tahun dan PG yang juga dipakai tabel
    ["incomingHandYearFilter", "incomingHandPGFilter"].forEach(id =>
      el(id)?.addEventListener("change", render));

    el("incomingHandChartReset")?.addEventListener("click", () => {
      const year = el("incomingHandYearFilter"), pg = el("incomingHandPGFilter");
      if (year) year.value = "all";
      if (pg) pg.value = "all";
      year?.dispatchEvent(new Event("change"));   // memperbarui tabel dan grafik
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();