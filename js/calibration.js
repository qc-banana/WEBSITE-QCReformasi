// =========================================
// CALIBRATION HAND ATAS
// KONFIGURASI DAN FUNGSI DASAR
// =========================================

// PG yang sedang dibuka
const currentPG = document.body.dataset.pg || "PG 1";

// Mapping PH berdasarkan PG
const phByPG = {
  "PG 1": ["PH 8", "PH 12", "PH 14", "PH 40"],
  "PG 2": ["PH 40", "PH 107"],
  "PG 3": ["PH 520", "PH 529", "PH 533", "PH 541", "PH 549", "PH 588"],
  "PG 4": ["PH03", "PH04", "PH05"]
};

// Nama tabel Supabase
const CALIBRATION_TABLE = "calibration_hand_atas";

// Header Excel
const calibrationHeaders = [
  "Wilayah",
  "PG",
  "Clone",
  "Mandor Panen",
  "Lokasi",
  "Status",
  "Tanggal",
  "Week",
  "Bulan",
  "PH",
  "Umur",
  "≤35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "50",
  "≥51",
  "Total"
];

// State data
let calibrationRecords = [];
let calibrationFilteredRecords = [];

let calibrationPGChart = null;
let calibrationPHChart = null;

let calibrationEditingId = null;

let calibrationCurrentPage = 1;
const calibrationPageSize = 50;

// State khusus pagination tabel
let calibrationTableRecords = [];
let calibrationTableTotalRecords = 0;
let calibrationTableLoading = false;


// Helper mengambil elemen HTML
const calibrationEl = (id) => document.getElementById(id);


// =========================================
// NORMALISASI DATA
// =========================================

// Mengubah nilai menjadi format PH
function normalizeCalibrationPH(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  let text = String(value).trim().toUpperCase();

  text = text.replace(/^PH\s*/, "");

  // PH dengan angka nol di depan tetap dipertahankan
  if (/^\d+$/.test(text)) {
    text = String(Number(text)).padStart(
      text.length > 1 && text.startsWith("0") ? 2 : 1,
      "0"
    );
  }

  return `PH ${text}`;
}


// Mengubah nilai menjadi angka
function calibrationNumber(value) {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  const number = Number(
    String(value).replace(/,/g, "").trim()
  );

  return Number.isFinite(number) ? number : 0;
}


// Mengambil isi row_data
function getCalibrationRow(record) {
  if (!record) return {};

  if (record.row_data && typeof record.row_data === "object") {
    return record.row_data;
  }

  return record;
}


// Mengambil tanggal dari data
function parseCalibrationDate(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  // Excel serial date
  if (typeof value === "number") {
    const date = new Date(
      Date.UTC(1899, 11, 30) + value * 86400000
    );

    return Number.isNaN(date.getTime()) ? null : date;
  }

  // Format DD/MM/YYYY
  const text = String(value).trim();
  const match = text.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);

  if (match) {
    const day = Number(match[1]);
    const month = Number(match[2]) - 1;
    const year = Number(match[3]);

    const date = new Date(year, month, day);

    return Number.isNaN(date.getTime()) ? null : date;
  }

  const date = new Date(text);

  return Number.isNaN(date.getTime()) ? null : date;
}


// Mengambil tahun dari tanggal
function getCalibrationYear(row) {
  const date = parseCalibrationDate(row["Tanggal"]);

  return date ? String(date.getFullYear()) : "";
}


// Mengambil nomor minggu
function getCalibrationWeek(row) {
  const value = row["Week"];

  if (value !== null && value !== undefined && value !== "") {
    const match = String(value).match(/\d+/);
    if (match) return Number(match[0]);
  }

  return 0;
}


// Mengambil PG dari data

function normalizeCalibrationPH(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  let text = String(value)
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");

  text = text.replace(/^PH/, "");

  // PG 4: pertahankan angka nol di depan
  if (["03", "04", "05"].includes(text)) {
    return `PH${text}`;
  }

  // PG lainnya
  if (/^\d+$/.test(text)) {
    return `PH ${Number(text)}`;
  }

  return `PH${text}`;
}

function normalizeCalibrationPG(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const text = String(value)
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");

  const match = text.match(/^PG(\d+)$/);

  return match ? `PG ${Number(match[1])}` : "";
}

function getCalibrationPG(row) {
  return normalizeCalibrationPG(row["PG"]);
}


 // =========================================
 // AMBIL DATA DARI SUPABASE
 // =========================================




async function loadCalibrationData() {
  try {
    if (!qcSupabase) {
      throw new Error("Koneksi Supabase belum tersedia.");
    }

    const targetPG = normalizeCalibrationPG(currentPG);
    const batchSize = 1000;

    let allData = [];
    let from = 0;
    let finished = false;

    while (!finished) {
      const { data, error } = await qcSupabase
        .from(CALIBRATION_TABLE)
        .select("id, row_data, headers, created_at")
        .eq("pg_normalized", targetPG)
        .order("id", { ascending: true })
        .range(from, from + batchSize - 1);

      if (error) throw error;

      const batch = data || [];
      allData = allData.concat(batch);

      if (batch.length < batchSize) {
        finished = true;
      } else {
        from += batchSize;
      }
    }

    // Data lengkap untuk grafik
    calibrationRecords = allData;

    // Data untuk tabel dan filter tabel lama
    calibrationFilteredRecords = [...allData];

    calibrationCurrentPage = 1;

    console.log("========== DATA CALIBRATION ==========");
    console.log("PG aktif:", targetPG);
    console.log("Total data:", allData.length);
    console.log("======================================");

    return calibrationRecords;

  } catch (error) {
    console.error("Gagal mengambil data Calibration:", error);
    throw error;
  }
}



async function loadCalibrationTablePage() {
  try {
    if (!qcSupabase) {
      throw new Error("Koneksi Supabase belum tersedia.");
    }

    calibrationTableLoading = true;

    const from = (calibrationCurrentPage - 1) * calibrationPageSize;
    const to = from + calibrationPageSize - 1;

    const { data, count, error } = await qcSupabase
      .from(CALIBRATION_TABLE)
      .select("id, row_data, headers, created_at", {
        count: "exact"
      })
      .eq(
        "pg_normalized",
        normalizeCalibrationPG(currentPG)
      )
      .order("id", { ascending: true })
      .range(from, to);

    if (error) throw error;

    calibrationTableRecords = data || [];
    calibrationTableTotalRecords = count || 0;

    console.log("Tabel Calibration:", {
      pg: currentPG,
      halaman: calibrationCurrentPage,
      dataDiambil: calibrationTableRecords.length,
      totalData: calibrationTableTotalRecords
    });

    return calibrationTableRecords;

  } catch (error) {
    console.error("Gagal mengambil halaman tabel Calibration:", error);
    throw error;

  } finally {
    calibrationTableLoading = false;
  }
}


// =========================================
// INISIALISASI HALAMAN CALIBRATION
// =========================================


async function setupCalibration() {
  console.log("Memulai halaman Calibration:", currentPG);

  if (typeof qcSupabase === "undefined" || !qcSupabase) {
    console.error("Supabase belum terhubung.");
    return;
  }

  try {
    await loadCalibrationData();
   
    setupCalibrationChartFilters();
    setupCalibrationTableFilters();
    setupCalibrationUpload();


    console.log("Tabel Calibration berhasil ditampilkan.");

  } catch (error) {
    console.error("Gagal menyiapkan halaman Calibration:", error);
  }
}


// =========================================
// TAHAP 3 - FILTER GRAFIK TAHUN DAN PH
// =========================================


function setupCalibrationChartFilters() {
  const yearSelect = calibrationEl("calibrationChartYearFilter");
  const phSelect = calibrationEl("calibrationChartPHSelect");

  if (!yearSelect || !phSelect) {
    console.error("Elemen filter grafik tidak ditemukan.");
    return;
  }

  // Isi pilihan tahun
  const years = [
    ...new Set(
      calibrationRecords
        .map(record =>
          getCalibrationYear(getCalibrationRow(record))
        )
        .filter(Boolean)
    )
  ].sort((a, b) => Number(b) - Number(a));

  yearSelect.innerHTML = `
    <option value="all">Semua Tahun</option>
    ${years.map(year => `
      <option value="${year}">${year}</option>
    `).join("")}
  `;

  // Isi pilihan PH sesuai PG aktif
  const phOptions = phByPG[currentPG] || [];

  phSelect.innerHTML = phOptions.map(ph => `
    <option value="${ph}">${ph}</option>
  `).join("");

  if (phOptions.length) {
    phSelect.value = phOptions[0];
  }

  // Hindari pemasangan event berulang
  if (yearSelect.dataset.bound !== "true") {
    yearSelect.dataset.bound = "true";

    yearSelect.addEventListener("change", () => {
      updateCalibrationChartFilterInfo();
      refreshCalibrationCharts();

      refreshCalibrationTableFilterOptions();
      applyCalibrationTableFilters();
    });
  }

  if (phSelect.dataset.bound !== "true") {
    phSelect.dataset.bound = "true";

    phSelect.addEventListener("change", () => {
      updateCalibrationChartFilterInfo();
      renderCalibrationPHChart();

      refreshCalibrationTableFilterOptions();
      applyCalibrationTableFilters();
    });
  }

  const resetButton = calibrationEl("calibrationChartReset");

  if (resetButton && resetButton.dataset.bound !== "true") {
    resetButton.dataset.bound = "true";

    resetButton.addEventListener("click", () => {
      yearSelect.value = "all";

      if (phOptions.length) {
        phSelect.value = phOptions[0];
      }

      updateCalibrationChartFilterInfo();
      refreshCalibrationCharts();
      refreshCalibrationTableFilterOptions();
      applyCalibrationTableFilters();
    });
  }

  updateCalibrationChartFilterInfo();

  // Tampilkan grafik pertama kali
  refreshCalibrationCharts();
}


// =========================================
// FILTER TABEL CALIBRATION
// =========================================

// Mengambil nilai filter dari sebuah baris
function getCalibrationTableValue(record, field) {
  const row = getCalibrationRow(record);

  if (field === "PH") {
    return getCalibrationPH(row);
  }

  if (field === "Week") {
    const week = getCalibrationWeek(row);
    return week ? String(week) : "";
  }

  return String(row[field] ?? "").trim();
}


// Mengisi pilihan dropdown
function fillCalibrationTableSelect(id, values, defaultLabel) {
  const select = calibrationEl(id);
  if (!select) return;

  const previousValue = select.value || "all";

  const uniqueValues = [...new Set(
    values.filter(value => value !== "")
  )].sort((a, b) => {
    if (id === "calibrationWeekFilter") {
      return Number(a) - Number(b);
    }

    return String(a).localeCompare(String(b), "id", {
      numeric: true,
      sensitivity: "base"
    });
  });

  select.innerHTML = `
    <option value="all">${defaultLabel}</option>
    ${uniqueValues.map(value => `
      <option value="${escapeCalibrationHTML(value)}">
        ${id === "calibrationWeekFilter"
          ? `Week ${value}`
          : escapeCalibrationHTML(value)}
      </option>
    `).join("")}
  `;

  // Pertahankan pilihan jika masih tersedia
  select.value = uniqueValues.includes(previousValue)
    ? previousValue
    : "all";
}


// Data dasar tabel mengikuti filter utama Tahun dan PH
function getCalibrationTableBaseRecords() {
  const selectedYear =
    calibrationEl("calibrationChartYearFilter")?.value || "all";

  const selectedPH =
    calibrationEl("calibrationChartPHSelect")?.value || "all";

  return calibrationRecords.filter(record => {
    const row = getCalibrationRow(record);

    const yearMatch =
      selectedYear === "all" ||
      getCalibrationYear(row) === selectedYear;

    const phMatch =
      selectedPH === "all" ||
      getCalibrationPH(row) === selectedPH;

    return yearMatch && phMatch;
  });
}


// Mengatur pilihan dropdown secara bertingkat
function refreshCalibrationTableFilterOptions() {
  const wilayah =
    calibrationEl("calibrationWilayahFilter")?.value || "all";

  const lokasi =
    calibrationEl("calibrationLokasiFilter")?.value || "all";

  const status =
    calibrationEl("calibrationStatusFilter")?.value || "all";

  const ph =
    calibrationEl("calibrationPHFilter")?.value || "all";

  const baseRecords = getCalibrationTableBaseRecords();

  // 1. Wilayah
  fillCalibrationTableSelect(
    "calibrationWilayahFilter",
    baseRecords.map(record =>
      getCalibrationTableValue(record, "Wilayah")
    ),
    "Semua Wilayah"
  );

  const selectedWilayah =
    calibrationEl("calibrationWilayahFilter").value;

  // 2. Lokasi mengikuti Wilayah
  const wilayahRecords = baseRecords.filter(record =>
    selectedWilayah === "all" ||
    getCalibrationTableValue(record, "Wilayah") === selectedWilayah
  );

  fillCalibrationTableSelect(
    "calibrationLokasiFilter",
    wilayahRecords.map(record =>
      getCalibrationTableValue(record, "Lokasi")
    ),
    "Semua Lokasi"
  );

  const selectedLokasi =
    calibrationEl("calibrationLokasiFilter").value;

  // 3. Status mengikuti Wilayah dan Lokasi
  const lokasiRecords = wilayahRecords.filter(record =>
    selectedLokasi === "all" ||
    getCalibrationTableValue(record, "Lokasi") === selectedLokasi
  );

  fillCalibrationTableSelect(
    "calibrationStatusFilter",
    lokasiRecords.map(record =>
      getCalibrationTableValue(record, "Status")
    ),
    "Semua Status"
  );

  const selectedStatus =
    calibrationEl("calibrationStatusFilter").value;

  // 4. PH mengikuti Wilayah, Lokasi, dan Status
  const statusRecords = lokasiRecords.filter(record =>
    selectedStatus === "all" ||
    getCalibrationTableValue(record, "Status") === selectedStatus
  );

  fillCalibrationTableSelect(
    "calibrationPHFilter",
    statusRecords.map(record =>
      getCalibrationTableValue(record, "PH")
    ),
    "Semua PH"
  );

  const selectedPH =
    calibrationEl("calibrationPHFilter").value;

  // 5. Week mengikuti seluruh filter sebelumnya
  const phRecords = statusRecords.filter(record =>
    selectedPH === "all" ||
    getCalibrationTableValue(record, "PH") === selectedPH
  );

  fillCalibrationTableSelect(
    "calibrationWeekFilter",
    phRecords.map(record =>
      getCalibrationTableValue(record, "Week")
    ),
    "Semua Week"
  );
}


// Menerapkan semua filter tabel
function applyCalibrationTableFilters() {
  const wilayah =
    calibrationEl("calibrationWilayahFilter")?.value || "all";

  const lokasi =
    calibrationEl("calibrationLokasiFilter")?.value || "all";

  const status =
    calibrationEl("calibrationStatusFilter")?.value || "all";

  const ph =
    calibrationEl("calibrationPHFilter")?.value || "all";

  const week =
    calibrationEl("calibrationWeekFilter")?.value || "all";

  const baseRecords = getCalibrationTableBaseRecords();

  calibrationFilteredRecords = baseRecords.filter(record => {
    const matchWilayah =
      wilayah === "all" ||
      getCalibrationTableValue(record, "Wilayah") === wilayah;

    const matchLokasi =
      lokasi === "all" ||
      getCalibrationTableValue(record, "Lokasi") === lokasi;

    const matchStatus =
      status === "all" ||
      getCalibrationTableValue(record, "Status") === status;

    const matchPH =
      ph === "all" ||
      getCalibrationTableValue(record, "PH") === ph;

    const matchWeek =
      week === "all" ||
      getCalibrationTableValue(record, "Week") === week;

    return (
      matchWilayah &&
      matchLokasi &&
      matchStatus &&
      matchPH &&
      matchWeek
    );
  });

  calibrationCurrentPage = 1;

  renderCalibrationTable();
}


// Memasang event filter tabel
function setupCalibrationTableFilters() {
  const filterIds = [
    "calibrationWilayahFilter",
    "calibrationLokasiFilter",
    "calibrationStatusFilter",
    "calibrationPHFilter",
    "calibrationWeekFilter"
  ];

  filterIds.forEach(id => {
    const select = calibrationEl(id);

    if (!select || select.dataset.bound === "true") return;

    select.dataset.bound = "true";

    select.addEventListener("change", () => {
      refreshCalibrationTableFilterOptions();
      applyCalibrationTableFilters();
    });
  });

  // Reset hanya filter tabel
  const resetButton = calibrationEl("calibrationTableReset");

  if (resetButton && resetButton.dataset.bound !== "true") {
    resetButton.dataset.bound = "true";

    resetButton.addEventListener("click", () => {
      filterIds.forEach(id => {
        const select = calibrationEl(id);
        if (select) select.value = "all";
      });

      refreshCalibrationTableFilterOptions();
      applyCalibrationTableFilters();
    });
  }

  refreshCalibrationTableFilterOptions();
  applyCalibrationTableFilters();
}


// =========================================
// INFORMASI FILTER GRAFIK
// =========================================

function updateCalibrationChartFilterInfo() {
  const year = calibrationEl("calibrationChartYearFilter")?.value || "all";
  const ph = calibrationEl("calibrationChartPHSelect")?.value || "";

  const yearText = year === "all"
    ? "Semua Tahun"
    : `Tahun ${year}`;

  const pgInfo = calibrationEl("calibrationPGFilterInfo");
  const phInfo = calibrationEl("calibrationPHFilterInfo");

  if (pgInfo) {
    pgInfo.textContent = yearText;
  }

  if (phInfo) {
    phInfo.textContent = `${yearText} • ${ph || "Semua PH"}`;
  }
}


// Mengambil PH dari data
function getCalibrationPH(row) {
  return normalizeCalibrationPH(row["PH"]);
}


// Menghitung total ukuran hand
function getCalibrationSizeTotal(row) {
  const sizeColumns = calibrationHeaders.slice(11, 28);

  return sizeColumns.reduce((total, column) => {
    return total + calibrationNumber(row[column]);
  }, 0);
}


// =========================================
// TAHAP 4 - PERHITUNGAN KATEGORI HAND
// =========================================

function calculateCalibrationCategories(row) {
  const ucColumns = [
    "≤35", "36", "37", "38",
    "39", "40", "41", "42"
  ];

  const goodCallColumns = [
    "43", "44", "45", "46"
  ];

  const ocColumns = [
    "47", "48", "49", "50", "≥51"
  ];

  function sumColumns(columns) {
    return columns.reduce((total, column) => {
      return total + calibrationNumber(row[column]);
    }, 0);
  }

  const uc = sumColumns(ucColumns);
  const goodCall = sumColumns(goodCallColumns);
  const oc = sumColumns(ocColumns);

  const total = uc + goodCall + oc;

  if (total === 0) {
    return {
      uc: 0,
      goodCall: 0,
      oc: 0
    };
  }

  return {
    uc: (uc / total) * 100,
    goodCall: (goodCall / total) * 100,
    oc: (oc / total) * 100
  };
}


// =========================================
// REKAP KATEGORI DARI BEBERAPA DATA
// =========================================

function summarizeCalibrationCategories(records) {
  const totals = {
    uc: 0,
    goodCall: 0,
    oc: 0
  };

  records.forEach(record => {
    const row = getCalibrationRow(record);

    const categories = calculateCalibrationCategories(row);

    // Ambil jumlah asli, bukan rata-rata persentase per baris
    const ucColumns = [
      "≤35", "36", "37", "38",
      "39", "40", "41", "42"
    ];

    const goodCallColumns = ["43", "44", "45", "46"];

    const ocColumns = ["47", "48", "49", "50", "≥51"];

    totals.uc += ucColumns.reduce(
      (sum, key) => sum + calibrationNumber(row[key]), 0
    );

    totals.goodCall += goodCallColumns.reduce(
      (sum, key) => sum + calibrationNumber(row[key]), 0
    );

    totals.oc += ocColumns.reduce(
      (sum, key) => sum + calibrationNumber(row[key]), 0
    );
  });

  const total = totals.uc + totals.goodCall + totals.oc;

  return {
    uc: total ? (totals.uc / total) * 100 : 0,
    goodCall: total ? (totals.goodCall / total) * 100 : 0,
    oc: total ? (totals.oc / total) * 100 : 0
  };
}


// =========================================
// TAHAP 7 - DATA GRAFIK CALIBRATION
// =========================================

// Mengelompokkan data berdasarkan Week
function getCalibrationWeeklyData(records) {
  const weeklyTotals = {};

  const ucColumns = [
    "≤35", "36", "37", "38",
    "39", "40", "41", "42"
  ];

  const goodCallColumns = ["43", "44", "45", "46"];

  const ocColumns = ["47", "48", "49", "50", "≥51"];

  records.forEach(record => {
    const row = getCalibrationRow(record);
    const week = getCalibrationWeek(row);

    if (!week) return;

    if (!weeklyTotals[week]) {
      weeklyTotals[week] = {
        uc: 0,
        goodCall: 0,
        oc: 0
      };
    }

    ucColumns.forEach(column => {
      weeklyTotals[week].uc += calibrationNumber(row[column]);
    });

    goodCallColumns.forEach(column => {
      weeklyTotals[week].goodCall += calibrationNumber(row[column]);
    });

    ocColumns.forEach(column => {
      weeklyTotals[week].oc += calibrationNumber(row[column]);
    });
  });

  return Object.keys(weeklyTotals)
  .map(Number)
  .sort((a, b) => a - b)
  .map(week => {
    const totals = weeklyTotals[week];
    const total = totals.uc + totals.goodCall + totals.oc;

    return {
      week,
      uc: total ? (totals.uc / total) * 100 : 0,
      goodCall: total ? (totals.goodCall / total) * 100 : 0,
      oc: total ? (totals.oc / total) * 100 : 0
    };
  })
  .slice(-5);
}


// Mengambil data berdasarkan tahun
function getCalibrationRecordsByYear() {
  const year = calibrationEl("calibrationChartYearFilter")?.value || "all";

  if (year === "all") {
    return calibrationRecords;
  }

  return calibrationRecords.filter(record => {
    const row = getCalibrationRow(record);
    return getCalibrationYear(row) === year;
  });
}


// =========================================
// KONFIGURASI TAMPILAN GRAFIK
// =========================================

// Angka persentase di atas batang / titik grafik (tanpa plugin tambahan)
function calibrationValueLabels(options = {}) {
  const rotate = !!options.rotate;
  const size = options.size || 11;
  const fmt = v => `${Number(v).toFixed(1).replace(".", ",")}%`;

  return {
    id: "calibrationValueLabels",
    afterDatasetsDraw(chart) {
      const ctx = chart.ctx;
      ctx.save();
      ctx.font = `600 ${size}px sans-serif`;

      chart.data.datasets.forEach((dataset, i) => {
        if (!chart.isDatasetVisible(i)) return;
        const isLine = chart.getDatasetMeta(i).type === "line";

        chart.getDatasetMeta(i).data.forEach((item, index) => {
          const value = dataset.data[index];
          if (value === null || value === undefined || isNaN(value)) return;

          const { x, y } = item.getProps(["x", "y"], true);
          ctx.fillStyle = isLine ? dataset.borderColor : "#2d3b33";

          if (rotate) {
            ctx.save();
            ctx.translate(x, y - 5);
            ctx.rotate(-Math.PI / 2);
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(fmt(value), 0, 0);
            ctx.restore();
          } else {
            ctx.textAlign = "center";
            ctx.textBaseline = "bottom";
            ctx.fillText(fmt(value), x, y - 5);
          }
        });
      });

      ctx.restore();
    }
  };
}

function getCalibrationChartConfig(weeklyData) {
  return {
    type: "bar",

    data: {
      labels: weeklyData.map(item => `Week ${item.week}`),

      datasets: [
        {
          label: "UC",
          data: weeklyData.map(item => item.uc),
          backgroundColor: "#e9bf50",
          borderRadius: 6,
          borderSkipped: false
        },
        {
          label: "Good Call",
          data: weeklyData.map(item => item.goodCall),
          backgroundColor: "#247447",
          borderRadius: 6,
          borderSkipped: false
        },
        {
          label: "OC",
          data: weeklyData.map(item => item.oc),
          backgroundColor: "#e53935",
          borderRadius: 6,
          borderSkipped: false
        }
      ]
    },

    plugins: [calibrationValueLabels()],

    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 20 } },

      interaction: {
        mode: "index",
        intersect: false
      },

      plugins: {
        datalabels: { display: false },

        legend: {
          display: true,
          position: "top"
        },

        tooltip: {
          callbacks: {
            label: context => {
              return `${context.dataset.label}: ${context.parsed.y.toFixed(2)}%`;
            }
          }
        }
      },

      scales: {
        x: {
          title: {
            display: false
          },
          grid: {
            display: false
          }
        },

        y: {
          beginAtZero: true,
          min: 0,
          max: 100,

          title: {
            display: true,
            text: "Persentase (%)"
          },

          ticks: {
            stepSize: 20,
            callback: value => `${value}%`
          }
        }
      }
    }
  };
}


// =========================================
// TAHAP 8 - GRAFIK CALIBRATION PG
// =========================================

function renderCalibrationPGChart() {
  const canvas = calibrationEl("calibrationPGChart");
  const empty = calibrationEl("calibrationPGEmpty");

  if (!canvas || typeof Chart === "undefined") return;

  // Semua PH dalam PG aktif
  const records = getCalibrationRecordsByYear();

  const weeklyData = getCalibrationWeeklyData(records);

  if (calibrationPGChart) {
    calibrationPGChart.destroy();
    calibrationPGChart = null;
  }

  if (!weeklyData.length) {
    if (empty) empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";

  calibrationPGChart = new Chart(
    canvas,
    getCalibrationChartConfig(weeklyData)
  );
}


// =========================================
// TAHAP 9 - GRAFIK CALIBRATION PH
// =========================================

function renderCalibrationPHChart() {
  const canvas = calibrationEl("calibrationPHChart");
  const empty = calibrationEl("calibrationPHEmpty");
  const title = calibrationEl("calibrationPHChartTitle");

  if (!canvas || typeof Chart === "undefined") return;

  const selectedPH =
    calibrationEl("calibrationChartPHSelect")?.value || "";

  // Filter PH yang dipilih
  const records = getCalibrationRecordsByYear().filter(record => {
    const row = getCalibrationRow(record);

    return getCalibrationPH(row) === selectedPH;
  });

  const weeklyData = getCalibrationWeeklyData(records);

  if (calibrationPHChart) {
    calibrationPHChart.destroy();
    calibrationPHChart = null;
  }

  if (title) {
    title.textContent = `Persentase Calibration ${selectedPH}`;
  }

  if (!weeklyData.length) {
    if (empty) empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";

  calibrationPHChart = new Chart(
    canvas,
    getCalibrationChartConfig(weeklyData)
  );
}


// =========================================
// REFRESH KEDUA GRAFIK
// =========================================

function refreshCalibrationCharts() {
  renderCalibrationPGChart();
  renderCalibrationPHChart();
}


// =========================================
// TAHAP 5 - UPLOAD EXCEL SEMUA PG
// =========================================

function setupCalibrationUpload() {
  const uploadBtn = calibrationEl("calibrationUploadBtn");
  const fileInput = calibrationEl("calibrationExcelInput");

  if (!uploadBtn || !fileInput) {
    console.error("Tombol upload atau input Excel tidak ditemukan.");
    return;
  }

  // Mencegah event terpasang lebih dari sekali
  if (uploadBtn.dataset.bound === "true") return;
  uploadBtn.dataset.bound = "true";

  uploadBtn.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];

    if (!file) return;

    try {
      await uploadCalibrationExcel(file);
    } finally {
      fileInput.value = "";
    }
  });
}


// =========================================
// PROSES MEMBACA DAN MEMVALIDASI EXCEL
// =========================================


async function uploadCalibrationExcel(file) {
  try {
    if (!file) return;

    if (!qcSupabase) {
      throw new Error("Supabase belum terhubung.");
    }

    // Pastikan hanya Petugas yang bisa upload
    const { data: sessionData, error: sessionError } =
      await qcSupabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session?.user?.id !== STAFF_UID) {
      throw new Error("Silakan login sebagai Petugas terlebih dahulu.");
    }

    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      throw new Error("File harus berformat Excel .xlsx atau .xls");
    }

    if (typeof XLSX === "undefined") {
      throw new Error("Library Excel belum dimuat.");
    }

    // Baca Excel
    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array"
    });

    const firstSheet =
      workbook.Sheets[workbook.SheetNames[0]];

    if (!firstSheet) {
      throw new Error("Sheet pertama tidak ditemukan.");
    }

    const sheetRows = XLSX.utils.sheet_to_json(firstSheet, {
      header: 1,
      defval: "",
      raw: true
    }).map(row => row.slice(0, calibrationHeaders.length));

    if (!sheetRows.length) {
      throw new Error("Excel tidak memiliki data.");
    }

    // Validasi header
    const excelHeaders = sheetRows[0].map(value =>
      String(value ?? "").trim()
    );

    const headerValid =
      excelHeaders.length === calibrationHeaders.length &&
      calibrationHeaders.every((header, index) =>
        excelHeaders[index] === header
      );

    if (!headerValid) {
      throw new Error(
        "Header Excel tidak sesuai. Pastikan 29 kolom dan urutannya sama dengan template."
      );
    }

    // Ubah baris Excel menjadi objek
    const importedRows = sheetRows.slice(1)
      .filter(row =>
        row.some(value =>
          value !== null &&
          value !== undefined &&
          String(value).trim() !== ""
        )
      )
      .map(row => {
        const obj = {};

        calibrationHeaders.forEach((header, index) => {
          obj[header] = row[index] ?? "";
        });

        return obj;
      });

    if (!importedRows.length) {
      throw new Error("Tidak ada data untuk diupload.");
    }

    // Validasi PG
    const allowedPG = ["PG 1", "PG 2", "PG 3", "PG 4"];

    const invalidPG = importedRows.filter(row =>
      !allowedPG.includes(getCalibrationPG(row))
    );

    if (invalidPG.length) {
      throw new Error(
        `Ada ${invalidPG.length} baris dengan PG tidak valid.`
      );
    }

    // Validasi tanggal
    const invalidDates = importedRows.filter(row =>
      !parseCalibrationDate(row["Tanggal"])
    );

    if (invalidDates.length) {
      throw new Error(
        `Ada ${invalidDates.length} baris dengan tanggal tidak valid.`
      );
    }

    // Validasi PH berdasarkan PG
    const invalidPH = importedRows.filter(row => {
      const pg = getCalibrationPG(row);
      const ph = getCalibrationPH(row);

      return !(phByPG[pg] || []).includes(ph);
    });

    if (invalidPH.length) {
      console.table(invalidPH);

      throw new Error(
        `Ada ${invalidPH.length} baris dengan kombinasi PG dan PH tidak sesuai. Periksa Console (F12).`
      );
    }

    // Konfirmasi penggantian data
    const confirmed = confirm(
      `Ditemukan ${importedRows.length} baris data Calibration.\n\n` +
      "Seluruh data lama PG 1–4 akan diganti.\n\n" +
      "Lanjutkan upload?"
    );

    if (!confirmed) return;

    // Hapus data lama
    console.log("Menghapus data Calibration lama...");

    const { error: deleteError } = await qcSupabase
      .from(CALIBRATION_TABLE)
      .delete()
      .not("id", "is", null);

    if (deleteError) throw deleteError;

    // Upload bertahap seperti Propping
    const chunkSize = 500;

    for (let i = 0; i < importedRows.length; i += chunkSize) {
      const chunk = importedRows.slice(i, i + chunkSize);

      const payload = chunk.map(row => ({
        row_data: row,
        headers: calibrationHeaders
      }));

      console.log(
        `Upload Calibration ${i + 1} - ${i + chunk.length} dari ${importedRows.length}`
      );

      const { error: insertError } = await qcSupabase
        .from(CALIBRATION_TABLE)
        .insert(payload);

      if (insertError) {
        throw new Error(
          `Gagal upload data ke-${i + 1} sampai ${i + chunk.length}: ${insertError.message}`
        );
      }
    }

    // Perbarui ringkasan untuk dashboard
    try { await qcSupabase.rpc("refresh_kebersihan_summary"); } catch (e) { console.error(e); }

    // Muat ulang data halaman
    await loadCalibrationData();

    refreshCalibrationYearOptions();

    calibrationCurrentPage = 1;
    renderCalibrationTable();

    setupCalibrationChartFilters();

    alert(
      "Upload Calibration berhasil!\n\n" +
      `${importedRows.length} baris data berhasil disimpan.\n` +
      "PG 1, PG 2, PG 3, dan PG 4 sudah diperbarui."
    );

    console.log("Upload Calibration berhasil:", {
      file: file.name,
      total: importedRows.length
    });

  } catch (error) {
    console.error("Upload Calibration gagal:", error);

    alert(
      "Upload Calibration gagal!\n\n" +
      (error.message || "Terjadi kesalahan saat upload.")
    );
  }
}


function refreshCalibrationYearOptions() {
  const yearSelect = calibrationEl("calibrationChartYearFilter");
  if (!yearSelect) return;

  const selectedYear = yearSelect.value || "all";

  const years = [
    ...new Set(
      calibrationRecords
        .map(record => getCalibrationYear(getCalibrationRow(record)))
        .filter(Boolean)
    )
  ].sort((a, b) => Number(b) - Number(a));

  yearSelect.innerHTML = `
    <option value="all">Semua Tahun</option>
    ${years.map(year =>
      `<option value="${year}">${year}</option>`
    ).join("")}
  `;

  yearSelect.value = years.includes(selectedYear)
    ? selectedYear
    : "all";

  updateCalibrationChartFilterInfo();
}


// =========================================
// TAHAP 6 - RENDER TABEL CALIBRATION
// =========================================

function renderCalibrationTable() {
  const tbody = calibrationEl("calibrationTableBody");
  const countEl = calibrationEl("calibrationRecordCount");
  const pagination = calibrationEl("calibrationPagination");

  if (!tbody) {
    console.error("calibrationTableBody tidak ditemukan.");
    return;
  }

  const totalRecords = calibrationFilteredRecords.length;
  const totalPages = Math.ceil(totalRecords / calibrationPageSize);

  // Pastikan halaman tetap valid
  if (totalPages > 0 && calibrationCurrentPage > totalPages) {
    calibrationCurrentPage = totalPages;
  }

  if (calibrationCurrentPage < 1) {
    calibrationCurrentPage = 1;
  }

  // Informasi jumlah data
  if (countEl) {
    countEl.textContent = totalRecords.toLocaleString("id-ID");
  }

  // Jika tidak ada data
  if (totalRecords === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="30" style="text-align:center;padding:30px;">
          Tidak ada data Calibration Hand Atas.
        </td>
      </tr>
    `;

    if (pagination) pagination.innerHTML = "";
    return;
  }

  // Ambil data sesuai halaman
  const startIndex = (calibrationCurrentPage - 1) * calibrationPageSize;
  const pageRecords = calibrationFilteredRecords.slice(
    startIndex,
    startIndex + calibrationPageSize
  );

  // Kolom tabel
  const columns = calibrationHeaders;

  tbody.innerHTML = pageRecords.map(record => {
    const row = getCalibrationRow(record);

    const cells = columns.map(header => {
      let value = row[header];

      if (value === null || value === undefined || value === "") {
        value = "-";
      }

      if (header === "Tanggal") {
        const date = parseCalibrationDate(value);

        if (date) {
          value = date.toLocaleDateString("id-ID");
        }
      }

      return `<td>${escapeCalibrationHTML(value)}</td>`;
    }).join("");

    return `
      <tr>
        ${cells}
        <td>
          <div class="table-actions">
            <button
              type="button"
              class="btn btn-light btn-sm"
              onclick="editCalibrationData(${Number(record.id)})">
              ✏️
            </button>

            <button
              type="button"
              class="btn btn-danger btn-sm"
              onclick="deleteCalibrationData(${Number(record.id)})">
              🗑️
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  renderCalibrationPagination();
}


// =========================================
// ESCAPE HTML
// =========================================

function escapeCalibrationHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


// =========================================
// PAGINATION TABEL
// =========================================

function renderCalibrationPagination() {
  const pagination = calibrationEl("calibrationPagination");

  if (!pagination) return;

  const totalRecords = calibrationFilteredRecords.length;
  const totalPages = Math.ceil(totalRecords / calibrationPageSize);

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  pagination.innerHTML = `
    <button
      class="btn filter-reset"
      ${calibrationCurrentPage === 1 ? "disabled" : ""}
      onclick="changeCalibrationPage(${calibrationCurrentPage - 1})">
      ← Sebelumnya
    </button>

    <span>
      Halaman ${calibrationCurrentPage} dari ${totalPages}
    </span>

    <button
      class="btn filter-reset"
      ${calibrationCurrentPage === totalPages ? "disabled" : ""}
      onclick="changeCalibrationPage(${calibrationCurrentPage + 1})">
      Berikutnya →
    </button>
  `;
}


// =========================================
// PINDAH HALAMAN
// =========================================

function changeCalibrationPage(page) {
  const totalPages = Math.ceil(
    calibrationFilteredRecords.length / calibrationPageSize
  );

  if (page < 1 || page > totalPages) return;

  calibrationCurrentPage = page;
  renderCalibrationTable();
}


// =========================================
// DASHBOARD - GRAFIK CALIBRATION PER PG DAN PH
// Data diringkas di Supabase (calibration-dashboard.sql)
// =========================================

let dashboardCalibrationRows = [];
let dashboardCalibrationYear = null;
const dashboardCalibrationCharts = {};
const DASHBOARD_CALIBRATION_PGS = ["PG 1", "PG 2", "PG 3", "PG 4"];

function dashboardCalibrationId(pg) {
  return pg.replace(/\D/g, "");   // "PG 1" -> "1"
}

// Ubah ringkasan menjadi data mingguan (persen) untuk satu PG dan PH
function dashboardCalibrationWeekly(pg, ph = null) {
  const totals = {};

  dashboardCalibrationRows.forEach(row => {
    if (row.yr !== dashboardCalibrationYear) return;
    if (row.pg !== pg) return;
    if (ph !== null && row.ph !== ph) return;

    totals[row.wk] ??= { uc: 0, goodCall: 0, oc: 0 };
    totals[row.wk].uc += row.uc;
    totals[row.wk].goodCall += row.good;
    totals[row.wk].oc += row.oc;
  });

  return Object.keys(totals)
    .map(Number)
    .sort((a, b) => a - b)
    .map(week => {
      const t = totals[week];
      const total = t.uc + t.goodCall + t.oc;

      return {
        week,
        uc: total ? (t.uc / total) * 100 : 0,
        goodCall: total ? (t.goodCall / total) * 100 : 0,
        oc: total ? (t.oc / total) * 100 : 0
      };
    })
    .slice(-5);
}

function dashboardCalibrationDraw(chartKey, canvasId, weeklyData) {
  const canvas = document.getElementById(canvasId);
  const empty = document.getElementById(`${canvasId}Empty`);
  if (!canvas) return;

  dashboardCalibrationCharts[chartKey]?.destroy();
  delete dashboardCalibrationCharts[chartKey];

  if (!weeklyData.length) {
    canvas.style.display = "none";
    if (empty) empty.style.display = "block";
    return;
  }

  canvas.style.display = "";
  if (empty) empty.style.display = "none";

  // Tampilan sama dengan halaman PG; matikan label angka dari plugin dashboard
  const config = getCalibrationChartConfig(weeklyData);
  config.options.plugins.datalabels = { display: false };

  dashboardCalibrationCharts[chartKey] = new Chart(canvas, config);
}

function dashboardCalibrationDrawPH(pg) {
  const id = dashboardCalibrationId(pg);
  const select = document.getElementById(`dashboardCalPHSelect${id}`);
  const title = document.getElementById(`dashboardCalPHTitle${id}`);
  const ph = select?.value || "";

  if (title) title.textContent = `Persentase Calibration ${ph || "PH"}`;

  dashboardCalibrationDraw(
    `ph-${id}`,
    `dashboardCalPH${id}`,
    ph ? dashboardCalibrationWeekly(pg, ph) : []
  );
}

async function renderDashboardCalibration() {
  if (!document.getElementById("dashboardCalibrationGrid")) return;

  try {
    if (!qcSupabase) throw new Error("Supabase belum terhubung.");

    const { data, error } = await qcSupabase.rpc("get_calibration_summary");
    if (error) throw error;

    dashboardCalibrationRows = (data || []).map(r => ({
      pg: normalizeCalibrationPG(r.pg),
      ph: normalizeCalibrationPH(r.ph),
      yr: Number(r.yr),
      wk: Number(r.wk),
      uc: Number(r.uc) || 0,
      good: Number(r.good) || 0,
      oc: Number(r.oc) || 0
    })).filter(r => r.pg && r.ph);

    dashboardCalibrationYear = dashboardCalibrationRows.length
      ? Math.max(...dashboardCalibrationRows.map(r => r.yr))
      : null;

    const yearEl = document.getElementById("dashboardCalibrationYear");
    if (yearEl) yearEl.textContent = dashboardCalibrationYear ?? "-";

    DASHBOARD_CALIBRATION_PGS.forEach(pg => {
      const id = dashboardCalibrationId(pg);

      // Grafik PG (gabungan semua PH)
      dashboardCalibrationDraw(
        `pg-${id}`, `dashboardCalPG${id}`, dashboardCalibrationWeekly(pg)
      );

      // Pilihan PH dari data PG ini
      const select = document.getElementById(`dashboardCalPHSelect${id}`);
      if (!select) return;

      const phs = [...new Set(
        dashboardCalibrationRows.filter(r => r.pg === pg).map(r => r.ph)
      )].sort((a, b) => a.localeCompare(b, "id", { numeric: true }));

      select.innerHTML = phs.map(ph =>
        `<option value="${escapeCalibrationHTML(ph)}">${escapeCalibrationHTML(ph)}</option>`
      ).join("");

      if (select.dataset.bound !== "true") {
        select.dataset.bound = "true";
        select.addEventListener("change", () => dashboardCalibrationDrawPH(pg));
      }

      dashboardCalibrationDrawPH(pg);
    });
  } catch (error) {
    console.error("Gagal memuat grafik Calibration dashboard:", error);
  }
}

// Berjalan otomatis hanya jika dashboard punya bagian Calibration
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderDashboardCalibration);
} else {
  renderDashboardCalibration();
}