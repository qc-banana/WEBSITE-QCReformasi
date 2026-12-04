// =========================================
// INCOMING BY HAND
// KONFIGURASI
// =========================================

const INCOMING_HAND_TABLE = "incoming_by_hand_data";

let incomingHandHeaders = [];
let incomingHandHeaderGroups = [];

function incomingHandEl(id) {
  return document.getElementById(id);
}

function incomingHandEscapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function incomingHandNormalizePG(value) {
  const text = String(value ?? "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");

  const match = text.match(/^PG(\d+)(?:[-/]\d+)?$/);

  return match ? `PG ${Number(match[1])}` : text;
}

// =========================================
// MEMBACA HEADER DAN DATA EXCEL
// =========================================

function incomingHandBuildExcelRows(sheet) {
  const sheetRows = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: "",
    raw: true,
    blankrows: true
  });

  if (sheetRows.length < 4) {
    throw new Error("Data Excel tidak ditemukan.");
  }

  const groupRow = sheetRows[1] || [];
  const labelRow = sheetRows[2] || [];

  const startColumn = 1; // Kolom B
  const totalColumns = 75; // B sampai BX

  const groupByColumn = {};

  (sheet["!merges"] || []).forEach(merge => {
    if (merge.s.r === 1 && merge.e.r === 1) {
      const groupName = String(
        groupRow[merge.s.c] ?? ""
      ).trim();

      for (let col = merge.s.c; col <= merge.e.c; col++) {
        groupByColumn[col] = groupName;
      }
    }
  });

  const headers = [];
  const groups = [];

  for (
    let col = startColumn;
    col < startColumn + totalColumns;
    col++
  ) {
    const group = String(
      groupByColumn[col] ?? groupRow[col] ?? ""
    ).trim();

    const label = String(labelRow[col] ?? "").trim();

    const subHeader =
      label || `Kolom ${col + 1}`;

    const key = group && label
      ? `${group} - ${label}`
      : subHeader;

    headers.push(key);

    groups.push({
      group,
      label: subHeader
    });
  }

  const importedRows = [];

  for (let rowIndex = 3; rowIndex < sheetRows.length; rowIndex++) {
    const sourceRow = sheetRows[rowIndex] || [];

    const values = sourceRow.slice(
      startColumn,
      startColumn + totalColumns
    );

    const isEmpty = !values.some(value =>
      value !== null &&
      value !== undefined &&
      String(value).trim() !== ""
    );

    if (isEmpty) continue;

    const rowObject = {};

    headers.forEach((header, index) => {
      rowObject[header] = values[index] ?? "";
    });

    rowObject["TANGGAL"] = values[0] ?? "";
    rowObject["WEEK"] = String(values[1] ?? "").trim();
    rowObject["PH"] = String(values[2] ?? "").trim();
    rowObject["PG"] = String(values[3] ?? "").trim().toUpperCase();
    rowObject["LOKASI"] = String(values[4] ?? "").trim();
    rowObject["PRODUCT"] = String(values[5] ?? "").trim();

    importedRows.push(rowObject);
  }

  return {
    headers,
    groups,
    importedRows
  };
}

// =========================================
// SETUP TOMBOL UPLOAD EXCEL
// =========================================

function setupIncomingHandUpload() {
  const uploadBtn = incomingHandEl("uploadExcelBtn");
  const fileInput = incomingHandEl("excelFileInput");

  if (!uploadBtn || !fileInput) {
    console.error("Tombol Upload Excel tidak ditemukan.");
    return;
  }

  if (uploadBtn.dataset.bound === "true") return;

  uploadBtn.dataset.bound = "true";

  uploadBtn.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];

    if (!file) return;

    try {
      await uploadIncomingHandExcel(file);
    } finally {
      fileInput.value = "";
    }
  });
}


// =========================================
// PROSES UPLOAD EXCEL KE SUPABASE
// =========================================

async function uploadIncomingHandExcel(file) {
  try {
    if (!qcSupabase) {
      throw new Error("Koneksi Supabase belum tersedia.");
    }

    if (typeof XLSX === "undefined") {
      throw new Error("Library Excel belum dimuat.");
    }

    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      throw new Error("File harus berformat Excel .xlsx atau .xls.");
    }

    // Periksa login Petugas
    const { data: sessionData, error: sessionError } =
      await qcSupabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (!sessionData.session?.user) {
      throw new Error("Silakan login sebagai Petugas terlebih dahulu.");
    }

    if (
      typeof STAFF_UID !== "undefined" &&
      STAFF_UID &&
      sessionData.session.user.id !== STAFF_UID
    ) {
      throw new Error("Akun ini bukan akun Petugas.");
    }

    // Baca file Excel
    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array",
      cellDates: false
    });

    const sheetName = workbook.SheetNames.includes("DataBase")
      ? "DataBase"
      : workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
      throw new Error("Sheet DataBase tidak ditemukan.");
    }

    const {
      headers,
      groups,
      importedRows
    } = incomingHandBuildExcelRows(sheet);

    if (!importedRows.length) {
      throw new Error("Tidak ada data yang bisa diupload.");
    }

    const confirmed = confirm(
      `Ditemukan ${importedRows.length.toLocaleString("id-ID")} baris data.\n\n` +
      "Data Incoming by Hand yang lama akan diganti.\n\n" +
      "Apakah kamu ingin melanjutkan upload?"
    );

    if (!confirmed) return;

    // =========================================
// HAPUS DATA LAMA BERTAHAP
// =========================================

const deleteChunkSize = 500;
let totalDeleted = 0;

while (true) {
  // Ambil maksimal 500 ID
  const { data: oldRows, error: selectError } = await qcSupabase
    .from(INCOMING_HAND_TABLE)
    .select("id")
    .order("id", { ascending: true })
    .limit(deleteChunkSize);

  if (selectError) throw selectError;

  // Berhenti jika data lama sudah habis
  if (!oldRows || oldRows.length === 0) break;

  const ids = oldRows.map(row => row.id);

  // Hapus hanya ID yang sudah diambil
  const { data: deletedRows, error: deleteError } = await qcSupabase
    .from(INCOMING_HAND_TABLE)
    .delete()
    .in("id", ids)
    .select("id");

  if (deleteError) throw deleteError;

  if (!deletedRows || deletedRows.length === 0) {
    throw new Error(
      "Data lama tidak berhasil dihapus. Periksa izin DELETE Supabase."
    );
  }

  totalDeleted += deletedRows.length;

  console.log(
    `Menghapus data lama: ${totalDeleted.toLocaleString("id-ID")} baris`
  );
}

console.log("Semua data lama berhasil dihapus.");
    // Upload bertahap 500 baris
    const chunkSize = 500;

    for (
      let i = 0;
      i < importedRows.length;
      i += chunkSize
    ) {
      const chunk = importedRows.slice(i, i + chunkSize);

      const payload = chunk.map(row => ({
        row_data: row,
        headers
      }));

      const { error: insertError } = await qcSupabase
        .from(INCOMING_HAND_TABLE)
        .insert(payload);

      if (insertError) {
        throw new Error(
          `Gagal upload baris ${i + 1}–${i + chunk.length}: ` +
          insertError.message
        );
      }

      console.log(
        `Upload Incoming: ${Math.min(i + chunkSize, importedRows.length).toLocaleString("id-ID")} / ${importedRows.length.toLocaleString("id-ID")}`
      );
    }

    incomingHandHeaders = headers;
    incomingHandHeaderGroups = groups;
    await qcSupabase.rpc("refresh_kebersihan_summary");

    alert(
    `Upload berhasil!\n\n` +
    `${importedRows.length.toLocaleString("id-ID")} baris berhasil disimpan.`
    );

    await loadIncomingHandData();

  } catch (error) {
    console.error("Upload Incoming by Hand gagal:", error);

    alert(
      "Upload Incoming by Hand gagal!\n\n" +
      (error.message || "Terjadi kesalahan.")
    );
  }
}



// =========================================
// FILTER INCOMING BY HAND
// PAGINATION LANGSUNG DARI SUPABASE
// =========================================

const INCOMING_HAND_PAGE_SIZE = 50;

let incomingHandCurrentPage = 1;
let incomingHandTotalPages = 1;
let incomingHandTotalRecords = 0;


// =========================================
// AMBIL ELEMEN
// =========================================

function getIncomingHandFilters() {
  return {
    year: incomingHandEl("incomingHandYearFilter")?.value || "all",
    pg: incomingHandEl("incomingHandPGFilter")?.value || "all",
    ph: incomingHandEl("incomingHandPHFilter")?.value || "all",
    location: incomingHandEl("incomingHandLocationFilter")?.value || "all",
    week: incomingHandEl("incomingHandWeekFilter")?.value || "all"
  };
}


// =========================================
// FILTER DROPDOWN PH, LOKASI, WEEK
// MENGGUNAKAN SUPABASE RPC
// =========================================

function setIncomingHandOptions(id, values, label) {
  const select = incomingHandEl(id);
  if (!select) return;

  const previousValue = select.value;

  select.innerHTML = `
    <option value="all">Semua ${label}</option>
    ${values.map(value => `
      <option value="${incomingHandEscapeHTML(value)}">
        ${incomingHandEscapeHTML(value)}
      </option>
    `).join("")}
  `;

  select.value = values.includes(previousValue)
    ? previousValue
    : "all";
}


function sortIncomingHandValues(values) {
  return [...new Set(values)].sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);

    if (Number.isFinite(na) && Number.isFinite(nb)) {
      return na - nb;
    }

    return String(a).localeCompare(String(b), "id");
  });
}


async function refreshIncomingHandTableFilterOptions() {
  const filters = getIncomingHandFilters();

  const { data, error } = await qcSupabase.rpc(
    "get_incoming_hand_filter_options",
    {
      p_year: filters.year === "all"
        ? null
        : Number(filters.year),

      p_pg: filters.pg === "all"
        ? null
        : incomingHandNormalizePG(filters.pg),

      p_ph: filters.ph === "all"
        ? null
        : filters.ph,

      p_lokasi: filters.location === "all"
        ? null
        : filters.location
    }
  );

  if (error) throw error;

  setIncomingHandOptions(
    "incomingHandPHFilter",
    sortIncomingHandValues(data?.ph || []),
    "PH"
  );

  setIncomingHandOptions(
    "incomingHandLocationFilter",
    sortIncomingHandValues(data?.lokasi || []),
    "Lokasi"
  );

  setIncomingHandOptions(
    "incomingHandWeekFilter",
    sortIncomingHandValues(data?.week || []),
    "Week"
  );
}


// =========================================
// LOAD TABEL DARI SUPABASE
// HANYA 50 BARIS
// =========================================

async function loadIncomingHandData(page = 1) {
  try {
    if (!qcSupabase) {
      throw new Error("Koneksi Supabase belum tersedia.");
    }

    const filters = getIncomingHandFilters();

    const from = (page - 1) * INCOMING_HAND_PAGE_SIZE;
    const to = from + INCOMING_HAND_PAGE_SIZE - 1;

    let query = qcSupabase
      .from(INCOMING_HAND_TABLE)
      .select("id,row_data,headers", {
        count: "exact"
      })
      .order("id", { ascending: true });

    // Filter Tahun
    if (filters.year !== "all") {
      query = query.eq(
        "tanggal_year",
        Number(filters.year)
      );
    }

    // Filter PG
    if (filters.pg !== "all") {
      query = query.eq(
        "pg_filter",
        incomingHandNormalizePG(filters.pg)
      );
    }

    // Filter PH
    if (filters.ph !== "all") {
      query = query.eq("ph_filter", filters.ph);
    }

    // Filter Lokasi
    if (filters.location !== "all") {
      query = query.eq("lokasi_filter", filters.location);
    }

    // Filter Week
    if (filters.week !== "all") {
      query = query.eq("week_filter", filters.week);
    }

    const { data, error, count } = await query.range(from, to);

    if (error) throw error;

    incomingHandTotalRecords = count || 0;

    incomingHandTotalPages = Math.max(
      1,
      Math.ceil(
        incomingHandTotalRecords / INCOMING_HAND_PAGE_SIZE
      )
    );

    incomingHandCurrentPage = Math.min(
      page,
      incomingHandTotalPages
    );

    if (data?.length) {
      incomingHandHeaders = data[0].headers || incomingHandHeaders;
    }

    renderIncomingHandTable(data || []);
    renderIncomingHandTablePageInfo(data || []);
  } catch (error) {
    console.error("Gagal memuat Incoming:", error);

    const tbody = incomingHandEl("incomingHandTableBody");

    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="75" style="text-align:center;padding:30px;">
            Gagal memuat data. Silakan periksa koneksi.
          </td>
        </tr>
      `;
    }

    const countEl = incomingHandEl("incomingHandRecordCount");
    if (countEl) countEl.textContent = "Gagal memuat data.";

    throw error;
  }
}


// =========================================
// FORMAT TANGGAL
// =========================================

function parseIncomingHandDate(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  if (typeof value === "number") {
    const date = new Date(
      Date.UTC(1899, 11, 30) + value * 86400000
    );

    return Number.isNaN(date.getTime()) ? null : date;
  }

  const text = String(value).trim();

  const match = text.match(
    /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/
  );

  if (match) {
    return new Date(Date.UTC(
      Number(match[3]),
      Number(match[2]) - 1,
      Number(match[1])
    ));
  }

  const date = new Date(text);

  return Number.isNaN(date.getTime()) ? null : date;
}


function incomingHandFormatValue(value, columnIndex) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  if (columnIndex === 0) {
    const date = parseIncomingHandDate(value);

    if (date) {
      const day = String(date.getUTCDate()).padStart(2, "0");
      const month = String(date.getUTCMonth() + 1).padStart(2, "0");

      return `${day}/${month}/${date.getUTCFullYear()}`;
    }
  }

  return String(value);
}


// =========================================
// RENDER TABEL
// =========================================

function renderIncomingHandTable(rows) {
  const tbody = incomingHandEl("incomingHandTableBody");

  if (!tbody) return;

  if (!rows.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="75" style="text-align:center;padding:30px;">
          Tidak ada data yang sesuai filter.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = rows.map(item => {
    const row = item.row_data || {};

    const cells = incomingHandHeaders.map((header, index) => {
      const value = incomingHandFormatValue(row[header], index);

      return `<td>${incomingHandEscapeHTML(value)}</td>`;
    }).join("");

    return `<tr>${cells}</tr>`;
  }).join("");
}


// =========================================
// INFORMASI JUMLAH DATA
// =========================================

function renderIncomingHandTablePageInfo(rows) {
  const countEl = incomingHandEl("incomingHandRecordCount");

  const from = (incomingHandCurrentPage - 1) *
    INCOMING_HAND_PAGE_SIZE;

  if (countEl) {
    const first = incomingHandTotalRecords === 0 ? 0 : from + 1;
    const last = Math.min(
      from + rows.length,
      incomingHandTotalRecords
    );

    countEl.textContent =
      `${first.toLocaleString("id-ID")}–${last.toLocaleString("id-ID")} dari ${incomingHandTotalRecords.toLocaleString("id-ID")}`;
  }

  renderIncomingHandPagination();
}


// =========================================
// PAGINATION
// =========================================

function renderIncomingHandPagination() {
  const container = incomingHandEl("incomingHandPagination");

  if (!container) return;

  if (incomingHandTotalRecords === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <button
      class="btn btn-light"
      id="incomingHandPrevBtn"
      ${incomingHandCurrentPage <= 1 ? "disabled" : ""}>
      ← Sebelumnya
    </button>

    <span style="margin:0 12px;">
      Halaman ${incomingHandCurrentPage}
      dari ${incomingHandTotalPages}
    </span>

    <button
      class="btn btn-light"
      id="incomingHandNextBtn"
      ${incomingHandCurrentPage >= incomingHandTotalPages ? "disabled" : ""}>
      Berikutnya →
    </button>
  `;

  incomingHandEl("incomingHandPrevBtn")?.addEventListener(
    "click",
    () => {
      if (incomingHandCurrentPage > 1) {
        loadIncomingHandData(incomingHandCurrentPage - 1);
      }
    }
  );

  incomingHandEl("incomingHandNextBtn")?.addEventListener(
    "click",
    () => {
      if (incomingHandCurrentPage < incomingHandTotalPages) {
        loadIncomingHandData(incomingHandCurrentPage + 1);
      }
    }
  );
}


// =========================================
// EVENT FILTER
// =========================================

function setupIncomingHandFilters() {
  const year = incomingHandEl("incomingHandYearFilter");
  const pg = incomingHandEl("incomingHandPGFilter");
  const ph = incomingHandEl("incomingHandPHFilter");
  const location = incomingHandEl("incomingHandLocationFilter");
  const week = incomingHandEl("incomingHandWeekFilter");
  const reset = incomingHandEl("incomingHandTableReset");

  async function updateTable(resetAllChildren = false) {
  if (resetAllChildren) {
    if (ph) ph.value = "all";
    if (location) location.value = "all";
    if (week) week.value = "all";
  }

  incomingHandCurrentPage = 1;

  // Tampilkan tabel terlebih dahulu.
  try {
    await loadIncomingHandData(1);
  } catch (error) {
    console.error("Gagal memuat tabel Incoming:", error);
  }

  // Perbarui dropdown secara terpisah.
  // Jika RPC gagal, tabel tetap bisa ditampilkan.
  try {
    await refreshIncomingHandTableFilterOptions();
  } catch (error) {
    console.error("Gagal memperbarui opsi filter Incoming:", error);
  }
}

  [year, pg].forEach(select => {
    if (!select || select.dataset.bound === "true") return;

    select.dataset.bound = "true";

    select.addEventListener("change", () => {
      if (ph) ph.value = "all";
      if (location) location.value = "all";
      if (week) week.value = "all";

      updateTable();
    });
  });

  if (ph && ph.dataset.bound !== "true") {
    ph.dataset.bound = "true";

    ph.addEventListener("change", () => {
      if (location) location.value = "all";
      if (week) week.value = "all";

      updateTable();
    });
  }

  if (location && location.dataset.bound !== "true") {
    location.dataset.bound = "true";

    location.addEventListener("change", () => {
      if (week) week.value = "all";

      updateTable();
    });
  }

  if (week && week.dataset.bound !== "true") {
    week.dataset.bound = "true";

    week.addEventListener("change", () => {
      updateTable();
    });
  }

  if (reset && reset.dataset.bound !== "true") {
    reset.dataset.bound = "true";

    reset.addEventListener("click", () => {
      if (ph) ph.value = "all";
      if (location) location.value = "all";
      if (week) week.value = "all";

      updateTable();
    });
  }
}


// =========================================
// LOAD ULANG SETELAH UPLOAD
// =========================================

async function setupIncomingHandPage() {
  // Halaman lain (misal dashboard) tidak punya tabel Incoming
  if (!incomingHandEl("incomingHandTableBody")) return;

  setupIncomingHandUpload();
  setupIncomingHandFilters();

  try {
    await loadIncomingHandData(1);
  } catch (error) {
    console.error("Gagal inisialisasi tabel Incoming:", error);
  }

  try {
    await refreshIncomingHandTableFilterOptions();
  } catch (error) {
    console.error("Gagal inisialisasi filter Incoming:", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    setupIncomingHandPage
  );
} else {
  setupIncomingHandPage();
}


// Angka persentase di atas batang / titik grafik (tanpa plugin tambahan)
function incomingValueLabels(options = {}) {
  const rotate = !!options.rotate;
  const size = options.size || 11;
  const fmt = v => `${Number(v).toFixed(1).replace(".", ",")}%`;

  return {
    id: "incomingValueLabels",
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

// =========================================
// DASHBOARD - BAD DAN GOOD INCOMING
// Berjalan hanya jika dashboard punya bagiannya
// =========================================
(() => {
  const INCOMING_WEEKS = 5;
  const PGS = ["PG1", "PG2", "PG3", "PG4"];
  const PG_COLORS = { PG1: "#4472c4", PG2: "#c0504d", PG3: "#9bbb59", PG4: "#4bacc6" };

  const el = id => document.getElementById(id);
  const toPG = v => {
    const m = String(v ?? "").toUpperCase().replace(/\s+/g, "").match(/^PG([1-4])/);
    return m ? `PG${m[1]}` : null;
  };
  const pct = v => v === null || v === undefined ? "-" : `${v.toFixed(1).replace(".", ",")}%`;
  const weekLabel = key => `${String(Math.floor(key / 100)).slice(-2)}' ${key % 100}`;

  const baseOptions = () => ({
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 38 } },
    plugins: {
      datalabels: { display: false },   // label bawaan plugin dimatikan, pakai label sendiri
      legend: { position: "bottom" },
      tooltip: { callbacks: { label: c => `${c.dataset.label}: ${pct(c.raw)}` } }
    },
    scales: { y: { min: 0, max: 100, ticks: { callback: v => `${v}%` } } }
  });


  // ---------- Incoming: Bad dan Good per PG ----------
  async function renderIncoming() {
    if (!el("dashboardIncomingBad") && !el("dashboardIncomingGood")) return;

    const { data, error } = await qcSupabase.rpc("get_incoming_week_summary");
    if (error) throw error;

    const map = new Map();
    (data || []).forEach(r => {
      const pg = toPG(r.pg);
      const m = String(r.week ?? "").trim().match(/^(\d{2})\s*['’`]\s*(\d{1,2})$/);
      if (!pg || !m) return;
      map.set(`${pg}|${(2000 + Number(m[1])) * 100 + Number(m[2])}`, {
        total: Number(r.total) || 0, bad: Number(r.bad) || 0, good: Number(r.good) || 0
      });
    });

    const weeks = [...new Set([...map.entries()]
      .filter(([, v]) => v.total > 0)
      .map(([k]) => Number(k.split("|")[1])))]
      .sort((a, b) => a - b)
      .slice(-INCOMING_WEEKS);

    [["dashboardIncomingBad", "bad"], ["dashboardIncomingGood", "good"]].forEach(([id, field]) => {
      const canvas = el(id);
      if (!canvas) return;

      new Chart(canvas, {
        type: "bar",
        plugins: [incomingValueLabels({ rotate: true, size: 10 })],
        data: {
          labels: weeks.map(weekLabel),
          datasets: PGS.map(pg => ({
            label: pg,
            backgroundColor: PG_COLORS[pg],
            data: weeks.map(w => {
              const v = map.get(`${pg}|${w}`);
              return v && v.total > 0 ? v[field] / v.total * 100 : null;
            })
          }))
        },
        options: baseOptions()
      });
    });
  }

  async function init() {
    if (typeof qcSupabase === "undefined" || !qcSupabase) return;
    try {
      await renderIncoming();
    } catch (error) {
      console.error("Gagal memuat grafik dashboard:", error);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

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
        plugins: [incomingValueLabels({ rotate: true, size: 10 })],
        data: { labels: weeks.map(weekLabel), datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 38 } },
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