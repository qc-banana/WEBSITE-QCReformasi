// =========================================
// KEBERSIHAN BUAH 10 MG vs INCOMING
// =========================================
(() => {
  const SELISIH_WEEK = 2;
  const JUMLAH_WEEK = 5;
  const PGS = ["PG1", "PG2", "PG3", "PG4"];

  // ---------- Pembantu ----------
  const toPG = value => {
    const match = String(value ?? "").toUpperCase().replace(/\s+/g, "").match(/^PG([1-4])/);
    return match ? `PG${match[1]}` : null;
  };

  // Jumlah minggu dalam setahun (52 atau 53, standar ISO)
  const weeksInYear = year => {
    const day = new Date(Date.UTC(year, 0, 1)).getUTCDay();
    const leap = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1;
    return day === 4 || (leap && day === 3) ? 53 : 52;
  };

  // Buah 10 MG: "2'26" = week'tahun
  const parseBuahWeek = value => {
    const m = String(value ?? "").trim().match(/^(\d{1,2})\s*['’`]\s*(\d{2})$/);
    return m ? { week: Number(m[1]), year: 2000 + Number(m[2]) } : null;
  };

  // Incoming: "26' 2" = tahun' week
  const parseIncomingWeek = value => {
    const m = String(value ?? "").trim().match(/^(\d{2})\s*['’`]\s*(\d{1,2})$/);
    return m ? { week: Number(m[2]), year: 2000 + Number(m[1]) } : null;
  };

  const addWeeks = ({ week, year }, add) => {
    week += add;
    while (week > weeksInYear(year)) {
      week -= weeksInYear(year);
      year += 1;
    }
    return { week, year };
  };

  const weekKey = ({ week, year }) => year * 100 + week;
  const weekLabel = key => `${String(Math.floor(key / 100)).slice(-2)}' ${key % 100}`;
  const formatPct = v => v === null ? "-" : `${v.toFixed(1).replace(".", ",")}%`;

  // ---------- Ambil data ----------
  function add(map, pg, key, part, total) {
    const id = `${pg}|${key}`;
    const item = map.get(id) || { part: 0, total: 0 };
    item.part += part;
    item.total += total;
    map.set(id, item);
  }

  async function loadData() {
    // Supabase sudah menjumlahkan per week dan PG (lihat kebersihan.sql)
    const { data, error } = await qcSupabase.rpc("get_kebersihan_summary");
    if (error) throw error;

    const buah = new Map();
    const incoming = new Map();
    let skippedBuah = 0;
    let skippedIncoming = 0;

    data.forEach(r => {
      const isBuah = r.src === "buah";
      let week = isBuah ? parseBuahWeek(r.week) : parseIncomingWeek(r.week);
      const pg = toPG(r.pg);
      if (!week || !pg) return isBuah ? skippedBuah++ : skippedIncoming++;
      if (isBuah) week = addWeeks(week, SELISIH_WEEK);
      add(isBuah ? buah : incoming, pg, weekKey(week), Number(r.part), Number(r.total));
    });

    console.log("Kebersihan: kelompok dilewati (week/PG tidak terbaca)",
                { buah: skippedBuah, incoming: skippedIncoming });

    return { buah, incoming };
  }

  // ---------- Hitung 5 week terakhir ----------
  function summarize({ buah, incoming }) {
    // Hanya week yang punya data Buah DAN Incoming
    const weeks = [...new Set(
      [...buah.keys()]
        .filter(id => buah.get(id).total > 0 && incoming.get(id)?.total > 0)
        .map(id => Number(id.split("|")[1]))
    )].sort((a, b) => a - b).slice(-JUMLAH_WEEK);

    const percent = item => item && item.total > 0 ? item.part / item.total * 100 : null;

    const result = PGS.map(pg => {
      const b = weeks.map(w => percent(buah.get(`${pg}|${w}`)));
      const i = weeks.map(w => percent(incoming.get(`${pg}|${w}`)));
      const v = b.map((x, n) => x === null || i[n] === null ? null : x - i[n]);
      return { pg, buah: b, incoming: i, variance: v };
    });

    return { weeks, result };
  }

  // ---------- Grafik ----------
  function renderCharts({ weeks, result }) {
    result.forEach(item => {
      const canvas = document.getElementById(`kebersihanChart${item.pg}`);
      if (!canvas) return;

      const bar = (label, data, color) => ({
        type: "bar", label, data, backgroundColor: color,
        yAxisID: "y", order: 2, datalabels: { display: false }
      });

      new Chart(canvas, {
        data: {
          labels: weeks.map(weekLabel),
          datasets: [
            bar("Buah 10 MG", item.buah, "#4472c4"),
            bar("Incoming", item.incoming, "#ed7d31"),
            {
              type: "line", label: "Variance", data: item.variance,
              borderColor: "#7f7f7f", backgroundColor: "#7f7f7f",
              yAxisID: "y", order: 1,
              datalabels: {
                display: ctx => ctx.dataset.data[ctx.dataIndex] !== null,
                formatter: formatPct,
                align: "top", color: "#111", backgroundColor: "#fff",
                borderColor: "#70ad47", borderWidth: 2, padding: 3,
                font: { weight: "bold", size: 11 }
              }
            }
          ]
        },
        plugins: window.ChartDataLabels ? [window.ChartDataLabels] : [],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 10 } },
          plugins: {
            legend: { position: "bottom" },
            tooltip: { callbacks: { label: c => `${c.dataset.label}: ${formatPct(c.raw)}` } }
          },
          scales: {
            y: { min: 0, max: 100, ticks: { callback: v => `${v}%` } }
          }
        }
      });
    });
  }

  // ---------- Tabel ----------
  function renderTable({ weeks, result }) {
    const head = document.getElementById("kebersihanTableHead");
    const body = document.getElementById("kebersihanTableBody");
    if (!head || !body) return;   // dashboard tidak punya tabel

    head.innerHTML =
      `<tr><th>PG</th><th>Parameter</th>${weeks.map(w => `<th>${weekLabel(w)}</th>`).join("")}</tr>`;

    const cells = values => values.map(v => `<td>${formatPct(v)}</td>`).join("");

    body.innerHTML = result.map(item => `
      <tr><td rowspan="3" class="kb-pg"><b>${item.pg}</b></td><td>Buah 10 MG</td>${cells(item.buah)}</tr>
      <tr><td>Incoming</td>${cells(item.incoming)}</tr>
      <tr class="kb-variance"><td>Variance</td>${cells(item.variance)}</tr>
    `).join("");
  }

  function showMessage(text) {
    const body = document.getElementById("kebersihanTableBody");
    if (body) body.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;">${text}</td></tr>`;
  }

  async function init() {
    try {
      if (!qcSupabase) throw new Error("Supabase belum terhubung.");
      const summary = summarize(await loadData());
      if (!summary.weeks.length) {
        return showMessage("Belum ada week yang punya data Buah 10 MG dan Incoming.");
      }
      renderTable(summary);
      renderCharts(summary);
    } catch (error) {
      console.error("Gagal memuat analisis kebersihan:", error);
      showMessage("Gagal memuat data. Periksa Console (F12).");
    }
  }

  init();
})();