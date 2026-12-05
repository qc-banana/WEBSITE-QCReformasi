// =========================================
// PROGRESS POTENSI & ACTUAL RECOVERY A
// =========================================
(() => {
  const SELISIH_WEEK = 2;   // Buah 10 MG: week aktual + 2
  const JUMLAH_WEEK = 6;
  const PGS = ["PG1", "PG2", "PG3", "PG4"];

  const toPG = value => {
    const m = String(value ?? "").toUpperCase().replace(/\s+/g, "").match(/^PG([1-4])/);
    return m ? `PG${m[1]}` : null;
  };

  const weeksInYear = year => {
    const day = new Date(Date.UTC(year, 0, 1)).getUTCDay();
    const leap = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1;
    return day === 4 || (leap && day === 3) ? 53 : 52;
  };

  const parseBuahWeek = v => {          // "2'26" = week'tahun
    const m = String(v ?? "").trim().match(/^(\d{1,2})\s*['’`]\s*(\d{2})$/);
    return m ? { week: Number(m[1]), year: 2000 + Number(m[2]) } : null;
  };
  const parseIncomingWeek = v => {      // "26' 2" = tahun' week
    const m = String(v ?? "").trim().match(/^(\d{2})\s*['’`]\s*(\d{1,2})$/);
    return m ? { week: Number(m[2]), year: 2000 + Number(m[1]) } : null;
  };

  const addWeeks = ({ week, year }, add) => {
    week += add;
    while (week > weeksInYear(year)) { week -= weeksInYear(year); year += 1; }
    return { week, year };
  };

  const weekKey = ({ week, year }) => year * 100 + week;
  const weekLabel = key => `${String(Math.floor(key / 100)).slice(-2)}' ${key % 100}`;
  const formatPct = v => v === null || v === undefined ? "-" : `${v.toFixed(1).replace(".", ",")}%`;
  const ratio = (a, b) => b > 0 ? a / b * 100 : null;

  async function loadData() {
    const { data, error } = await qcSupabase.rpc("get_recovery_summary");
    if (error) throw error;

    const incoming = new Map(), buah = new Map(), produksi = new Map();
    let skipped = 0;
    const n = v => Number(v) || 0;

    data.forEach(r => {
      const pg = toPG(r.pg);
      if (!pg) return skipped++;

      if (r.src === "incoming") {
        const w = parseIncomingWeek(r.week);
        if (!w) return skipped++;
        incoming.set(`${pg}|${weekKey(w)}`, {
          total: n(r.v1), good: n(r.v2), handling: n(r.v3), plant: n(r.v4), other: n(r.v5)
        });
      } else if (r.src === "buah") {
        const w = parseBuahWeek(r.week);
        if (!w) return skipped++;
        buah.set(`${pg}|${weekKey(addWeeks(w, SELISIH_WEEK))}`, { part: n(r.v2), total: n(r.v1) });
      } else if (r.src === "produksi") {
        produksi.set(`${pg}|${r.week}`, Number(r.v1));
      }
    });

    console.log("Recovery A: kelompok dilewati (week/PG tidak terbaca):", skipped);
    return { incoming, buah, produksi };
  }

  function summarize({ incoming, buah, produksi }) {
    const weeks = [...new Set(
      [...incoming.keys()]
        .filter(id => incoming.get(id).total > 0)
        .map(id => Number(id.split("|")[1]))
    )].sort((a, b) => a - b).slice(-JUMLAH_WEEK);

    const result = PGS.map(pg => {
      const rows = weeks.map(w => {
        const i = incoming.get(`${pg}|${w}`);
        const b = buah.get(`${pg}|${w}`);
        const a = produksi.get(`${pg}|${w}`);
        const good = i ? ratio(i.good, i.total) : null;
        const handling = i ? ratio(i.handling, i.total) : null;
        return {
          good,
          handling,
          plant: i ? ratio(i.plant, i.total) : null,
          other: i ? ratio(i.other, i.total) : null,
          potensi: good === null ? null : good + handling,
          buah: b ? ratio(b.part, b.total) : null,
          actual: a === undefined || Number.isNaN(a) ? null : a
        };
      });
      return { pg, rows };
    });
    return { weeks, result };
  }

  function renderTables({ weeks, result }) {
    result.forEach(({ pg, rows }) => {
      const body = document.getElementById(`recoveryBody${pg}`);
      if (!body) return;
      body.innerHTML = rows.map((r, n) => `
        <tr>
          <td class="rc-week">${weekLabel(weeks[n])}</td>
          <td>${formatPct(r.good)}</td>
          <td>${formatPct(r.handling)}</td>
          <td>${formatPct(r.plant)}</td>
          <td>${formatPct(r.other)}</td>
          <td>${formatPct(r.potensi)}</td>
          <td>${formatPct(r.buah)}</td>
          <td>${formatPct(r.actual)}</td>
        </tr>`).join("");
    });
  }

  function renderCharts({ weeks, result }) {
    result.forEach(({ pg, rows }) => {
      const canvas = document.getElementById(`recoveryChart${pg}`);
      if (!canvas) return;

      const bar = (label, key, color) => ({
        type: "bar", label, data: rows.map(r => r[key]),
        backgroundColor: color, stack: "bars", order: 2
      });
      const line = (label, key, color) => ({
        type: "line", label, data: rows.map(r => r[key]),
        borderColor: color, backgroundColor: color, borderWidth: 3,
        pointRadius: 2, tension: 0.3, spanGaps: false,
        stack: `garis-${key}`, order: 1   // stack berbeda agar garis tidak ditumpuk
      });

      new Chart(canvas, {
        data: {
          labels: weeks.map(weekLabel),
          datasets: [
            bar("Good Fruit Incoming", "good", "#00c000"),
            bar("Defect Handling", "handling", "#ffff00"),
            bar("Defect Plantation", "plant", "#ff0000"),
            bar("Defect Others", "other", "#000000"),
            line("Potensi Recovery A", "potensi", "#4472c4"),
            line("Buah 10mg", "buah", "#70ad47"),
            line("Actual Recovery A", "actual", "#7030a0")
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            datalabels: { display: false },   // dashboard memuat plugin label; matikan di sini
            legend: { position: "bottom", labels: { boxWidth: 14 } },
            tooltip: { callbacks: { label: c => `${c.dataset.label}: ${formatPct(c.raw)}` } }
          },
          scales: {
            x: { stacked: true },
            y: { stacked: true, min: 0, max: 100, ticks: { callback: v => `${v}%` } }
          }
        }
      });
    });
  }

  // ---------- Tabel persentase Mayor Defect (hanya dashboard) ----------
  const DEFECT_GROUPS = [
    { name: "HANDLING", size: 10, cls: "rc-g-handling" },
    { name: "PLANTATION", size: 13, cls: "rc-g-plant" },
    { name: "OTHERS", size: 10, cls: "rc-g-other" }
  ];
  const DEFECT_TOTAL_COLUMNS = new Set([9, 22, 32]);   // kolom "Total" tiap kelompok

  async function loadDefects() {
    if (!document.getElementById("recoveryDefectPG1")) return null;   // bukan dashboard
    try {
      const { data, error } = await qcSupabase.rpc("get_incoming_defect_summary");
      if (error) throw error;

      const map = new Map();
      (data.rows || []).forEach(r => {
        const pg = toPG(r.pg), w = parseIncomingWeek(r.week);
        if (!pg || !w || !Array.isArray(r.d)) return;
        map.set(`${pg}|${weekKey(w)}`, { total: Number(r.total) || 0, d: r.d.map(Number) });
      });
      return { labels: (data.labels || []).map(l => /^Kolom \d+$/.test(l) ? "" : l), map };
    } catch (error) {
      console.error("Gagal memuat tabel Mayor Defect:", error);
      PGS.forEach(pg => {
        const box = document.getElementById(`recoveryDefect${pg}`);
        if (box) box.innerHTML = '<div class="cal-empty">Tabel defect belum bisa dimuat. Jalankan recovery-defect.sql di Supabase.</div>';
      });
      return null;
    }
  }

  function defectPct(v) {
    if (v === null || v === undefined) return "";
    return `${v.toFixed(1).replace(".", ",")}%`;
  }

  function renderDefectTables(weeks, defects) {
    if (!defects) return;
    const cols = defects.labels.length || 33;

    PGS.forEach(pg => {
      const box = document.getElementById(`recoveryDefect${pg}`);
      if (!box) return;

      const group = DEFECT_GROUPS.map(g =>
        `<th colspan="${g.size}" class="${g.cls}">${g.name}</th>`).join("");
      const labels = Array.from({ length: cols }, (_, i) =>
        `<th class="${DEFECT_TOTAL_COLUMNS.has(i) ? "rc-d-total" : ""}">${defects.labels[i] ?? ""}</th>`).join("");

      const body = weeks.map(w => {
        const item = defects.map.get(`${pg}|${w}`);
        const cells = Array.from({ length: cols }, (_, i) => {
          const v = item ? ratio(item.d[i] ?? 0, item.total) : null;
          const cls = [DEFECT_TOTAL_COLUMNS.has(i) ? "rc-d-total" : "", v === 0 ? "rc-d-zero" : ""].join(" ").trim();
          return `<td class="${cls}">${defectPct(v)}</td>`;
        }).join("");
        return `<tr><td class="rc-d-week">${weekLabel(w)}</td>${cells}</tr>`;
      }).join("");

      box.innerHTML = `
        <div class="rc-defect-wrap">
          <table class="rc-defect-table">
            <thead>
              <tr><th rowspan="2" class="rc-d-week">Week</th>${group}</tr>
              <tr>${labels}</tr>
            </thead>
            <tbody>${body}</tbody>
          </table>
        </div>`;
    });
  }

  function showMessage(text) {
    PGS.forEach(pg => {
      const body = document.getElementById(`recoveryBody${pg}`);
      if (body) body.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;">${text}</td></tr>`;
    });
  }

  async function init() {
    try {
      if (!qcSupabase) throw new Error("Supabase belum terhubung.");
      const [data, defects] = await Promise.all([loadData(), loadDefects()]);
      const summary = summarize(data);
      if (!summary.weeks.length) return showMessage("Belum ada data Incoming.");
      renderTables(summary);
      renderCharts(summary);
      renderDefectTables(summary.weeks, defects);
    } catch (error) {
      console.error("Gagal memuat Recovery A:", error);
      showMessage("Gagal memuat data. Periksa Console (F12).");
    }
  }

  init();
})();