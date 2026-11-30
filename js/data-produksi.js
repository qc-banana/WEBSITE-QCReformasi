
/* =====================================================
   DATA PRODUKSI - QC BANANA
   Supabase + Upload Excel + Filter + Tabel
===================================================== */

const DATA_PRODUKSI_TABLE = "data_produksi_data";
const DATA_PRODUKSI_PAGE_SIZE = 50;
const DATA_PRODUKSI_OPTION_PAGE_SIZE = 1000;

const DATA_PRODUKSI_HEADERS = [
  "Tanggal",
  "Hari",
  "Week",
  "Bulan",
  "Lokasi",
  "PG",
  "Wilayah",
  "Packing House",
  "Curah Total (kg)",
  "Total Export",
  "Total Class A",
  "Total Finger",
  "Total Packable",
  "Tonase",
  "BW",
  "Rec. Packable",
  "Rec. Class A",
  "Rec. C3A Export",
  "Rec. Finger",
  "Downtime PH",
  "Downtime Harvest",
  "Total Downtime"
];

let dataProduksiCurrentPage = 1;
let dataProduksiTotalRecords = 0;
let dataProduksiTotalPages = 1;
let dataProduksiLoading = false;


/* =====================================================
   FUNGSI DASAR
===================================================== */

function dataProduksiEl(id) {
  return document.getElementById(id);
}

function dataProduksiEscape(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function dataProduksiNormalizePG(value) {
  const match = String(value ?? "")
    .trim()
    .toUpperCase()
    .match(/^PG\s*([0-9]+)/);

  return match ? `PG ${match[1]}` : "";
}

function dataProduksiGetFilters() {
  return {
    year: dataProduksiEl("dataProduksiYearFilter")?.value || "all",
    pg: dataProduksiEl("dataProduksiPGFilter")?.value || "all",
    week: dataProduksiEl("dataProduksiWeekFilter")?.value || "all",
    lokasi: dataProduksiEl("dataProduksiLokasiFilter")?.value || "all",
    ph: dataProduksiEl("dataProduksiPHFilter")?.value || "all"
  };
}

function dataProduksiApplyMainFilters(query) {
  const filters = dataProduksiGetFilters();

  if (filters.year !== "all") {
    query = query.eq("tanggal_year", Number(filters.year));
  }

  if (filters.pg !== "all") {
    query = query.eq("pg_filter", filters.pg);
  }

  return query;
}

function dataProduksiApplyTableFilters(query) {
  const filters = dataProduksiGetFilters();

  if (filters.week !== "all") {
    query = query.eq("week_filter", filters.week);
  }

  if (filters.lokasi !== "all") {
    query = query.filter("row_data->>Lokasi", "eq", filters.lokasi);
  }

  if (filters.ph !== "all") {
    query = query.eq("packing_house_filter", filters.ph);
  }

  return query;
}


/* =====================================================
   FORMAT TANGGAL
===================================================== */

function dataProduksiFormatDate(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  // Excel serial date
  if (typeof value === "number" && value > 1000) {
    const date = new Date(
      Date.UTC(1899, 11, 30) + Math.round(value) * 86400000
    );

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  // Format ISO atau tanggal biasa
  const text = String(value).trim();
  const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }

  return text;
}


function dataProduksiFormatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const text = String(value).trim();

  // Hanya format nilai yang benar-benar berupa angka
  if (!/^-?\d+(\.\d+)?$/.test(text)) {
    return value;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return value;
  }

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1
  }).format(number);
}


function dataProduksiFormatPercent(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return value;
  }

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1
  }).format(number * 100) + "%";
}

/* =====================================================
   CEK AKSES PETUGAS
===================================================== */

async function dataProduksiCheckStaff() {
  if (!qcSupabase) {
    alert("Koneksi Supabase belum tersedia.");
    return false;
  }

  const { data, error } = await qcSupabase.auth.getSession();

  if (error || !data?.session?.user) {
    alert("Silakan login sebagai Petugas terlebih dahulu.");

    if (typeof openLogin === "function") {
      openLogin();
    }

    return false;
  }

  const user = data.session.user;

  if (
    typeof STAFF_UID !== "undefined" &&
    STAFF_UID &&
    user.id !== STAFF_UID
  ) {
    alert("Akun ini tidak memiliki akses upload Data Produksi.");
    return false;
  }

  return true;
}


/* =====================================================
   UPLOAD EXCEL
===================================================== */

function setupDataProduksiUpload() {
  const uploadButton = dataProduksiEl("uploadExcelBtn");
  const fileInput = dataProduksiEl("excelFileInput");

  if (!uploadButton || !fileInput) return;

  uploadButton.addEventListener("click", async () => {
    const allowed = await dataProduksiCheckStaff();
    if (!allowed) return;

    fileInput.click();
  });

  fileInput.addEventListener("change", async event => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      await dataProduksiUploadExcel(file);
    } catch (error) {
      console.error("Upload Data Produksi gagal:", error);
      alert("Upload gagal: " + (error.message || error));
    }

    event.target.value = "";
  });
}


async function dataProduksiUploadExcel(file) {
  const allowed = await dataProduksiCheckStaff();
  if (!allowed) return;

  if (typeof XLSX === "undefined") {
    throw new Error("Library Excel belum berhasil dimuat.");
  }

  const extension = file.name.split(".").pop().toLowerCase();

  if (!["xlsx", "xls"].includes(extension)) {
    throw new Error("Gunakan file Excel .xlsx atau .xls.");
  }

  const confirmed = confirm(
    "Upload Data Produksi?\n\n" +
    "Data lama di tabel Data Produksi Supabase akan diganti " +
    "dengan data dari file Excel yang baru."
  );

  if (!confirmed) return;

  const uploadButton = dataProduksiEl("uploadExcelBtn");

  if (uploadButton) {
    uploadButton.disabled = true;
    uploadButton.textContent = "Mengupload...";
  }

  try {
    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array",
      cellDates: false
    });

    const sheetName = workbook.SheetNames.includes("Sheet1")
      ? "Sheet1"
      : workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
      throw new Error("Sheet Excel tidak ditemukan.");
    }

    const rows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: "",
      raw: true,
      blankrows: false
    });

    if (rows.length < 2) {
      throw new Error("File Excel kosong atau hanya memiliki header.");
    }

    const excelHeaders = rows[0].map(value =>
      String(value ?? "").trim()
    );

    const missingHeaders = DATA_PRODUKSI_HEADERS.filter(
      header => !excelHeaders.includes(header)
    );

    if (missingHeaders.length) {
      throw new Error(
        "Header Excel tidak sesuai.\nKolom yang belum ditemukan: " +
        missingHeaders.join(", ")
      );
    }

    const importedRows = [];

    for (let i = 1; i < rows.length; i++) {
      const values = rows[i];

      const isEmpty = !values.some(
        value => String(value ?? "").trim() !== ""
      );

      if (isEmpty) continue;

      const rowObject = {};

      DATA_PRODUKSI_HEADERS.forEach(header => {
        const index = excelHeaders.indexOf(header);
        rowObject[header] = values[index] ?? "";
      });

      // Lewati baris yang tidak memiliki tanggal dan wilayah
      if (
        rowObject["Tanggal"] === "" &&
        rowObject["Wilayah"] === "" &&
        rowObject["Lokasi"] === ""
      ) {
        continue;
      }

      importedRows.push(rowObject);
    }

    if (!importedRows.length) {
      throw new Error("Tidak ada baris data yang dapat di-upload.");
    }

    console.log("Jumlah data Excel:", importedRows.length);

    // Hapus data lama bertahap, masing-masing maksimal 500 ID
    await dataProduksiDeleteOldData();

    // Upload data baru bertahap
    const chunkSize = 500;

    for (let i = 0; i < importedRows.length; i += chunkSize) {
      const chunk = importedRows.slice(i, i + chunkSize);

      const payload = chunk.map(row => ({
        row_data: row,
        headers: DATA_PRODUKSI_HEADERS
      }));

      const { error } = await qcSupabase
        .from(DATA_PRODUKSI_TABLE)
        .insert(payload);

      if (error) throw error;

      if (uploadButton) {
        const progress = Math.min(
          100,
          Math.round(
            ((i + chunk.length) / importedRows.length) * 100
          )
        );

        uploadButton.textContent = `Mengupload ${progress}%`;
      }

      console.log(
        `Upload Data Produksi: ${i + 1}–${i + chunk.length} dari ${importedRows.length}`
      );
    }

    dataProduksiCurrentPage = 1;

    await dataProduksiRefreshFilterOptions();
    await loadDataProduksiData(1);

    alert(
      `${importedRows.length.toLocaleString("id-ID")} data Data Produksi berhasil di-upload.`
    );

  } finally {
    if (uploadButton) {
      uploadButton.disabled = false;
      uploadButton.textContent = "Upload Excel";
    }
  }
}


/* =====================================================
   HAPUS DATA LAMA BERTAHAP
===================================================== */

async function dataProduksiDeleteOldData() {
  while (true) {
    const { data: oldRows, error: selectError } = await qcSupabase
      .from(DATA_PRODUKSI_TABLE)
      .select("id")
      .order("id", { ascending: true })
      .limit(500);

    if (selectError) throw selectError;

    if (!oldRows || oldRows.length === 0) {
      break;
    }

    const ids = oldRows.map(row => row.id);

    const { data: deletedRows, error: deleteError } = await qcSupabase
      .from(DATA_PRODUKSI_TABLE)
      .delete()
      .in("id", ids)
      .select("id");

    if (deleteError) throw deleteError;

    if (!deletedRows || deletedRows.length === 0) {
      throw new Error(
        "Data lama belum berhasil dihapus. Periksa izin DELETE Supabase."
      );
    }

    console.log("Data lama dihapus:", deletedRows.length);
  }
}


/* =====================================================
   LOAD DATA TABEL - PAGINATION 50 DATA
===================================================== */

async function loadDataProduksiData(page = 1) {
  if (!qcSupabase || dataProduksiLoading) return;

  dataProduksiLoading = true;
  dataProduksiCurrentPage = page;

  const tbody = dataProduksiEl("dataProduksiTableBody");
  const countLabel = dataProduksiEl("dataProduksiRecordCount");

  if (tbody) {
    tbody.innerHTML = `
      <tr>
        <td colspan="21" style="text-align:center;padding:25px;">
          Memuat data produksi...
        </td>
      </tr>
    `;
  }

  try {
    const from = (page - 1) * DATA_PRODUKSI_PAGE_SIZE;
    const to = from + DATA_PRODUKSI_PAGE_SIZE - 1;

    let query = qcSupabase
      .from(DATA_PRODUKSI_TABLE)
      .select("id,row_data", { count: "exact" })
      .order("id", { ascending: true });

    query = dataProduksiApplyMainFilters(query);
    query = dataProduksiApplyTableFilters(query);

    const { data, count, error } = await query.range(from, to);

    if (error) throw error;

    dataProduksiTotalRecords = count || 0;

    dataProduksiTotalPages = Math.max(
      1,
      Math.ceil(dataProduksiTotalRecords / DATA_PRODUKSI_PAGE_SIZE)
    );

    dataProduksiRenderTable(data || []);

    if (countLabel) {
      countLabel.textContent =
        `${dataProduksiTotalRecords.toLocaleString("id-ID")} data`;
    }

    dataProduksiRenderPagination();

  } catch (error) {
    console.error("Gagal memuat Data Produksi:", error);

    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="21" style="text-align:center;padding:25px;">
            Gagal memuat data. ${dataProduksiEscape(error.message)}
          </td>
        </tr>
      `;
    }

    if (countLabel) countLabel.textContent = "Gagal memuat data";

  } finally {
    dataProduksiLoading = false;
  }
}


/* =====================================================
   RENDER TABEL
===================================================== */


function dataProduksiRenderTable(rows) {
  const tbody = dataProduksiEl("dataProduksiTableBody");

  if (!tbody) return;

  if (!rows.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="22" style="text-align:center;padding:25px;">
          Tidak ada data yang sesuai dengan filter.
        </td>
      </tr>
    `;
    return;
  }

  const percentHeaders = [
    "Rec. Packable",
    "Rec. Class A",
    "Rec. C3A Export",
    "Rec. Finger"
  ];

  tbody.innerHTML = rows.map(item => {
    const row = item.row_data || {};

    const cells = DATA_PRODUKSI_HEADERS.map(header => {
      let value = row[header] ?? "";

      if (header === "Tanggal") {
        value = dataProduksiFormatDate(value);
      } 
      else if (percentHeaders.includes(header)) {
        value = dataProduksiFormatPercent(value);
      } 
      else {
        value = dataProduksiFormatNumber(value);
      }

      return `<td>${dataProduksiEscape(value)}</td>`;
    }).join("");

    return `<tr>${cells}</tr>`;
  }).join("");
}

/* =====================================================
   PAGINATION
===================================================== */

function dataProduksiRenderPagination() {
  const container = dataProduksiEl("dataProduksiPagination");

  if (!container) return;

  const current = dataProduksiCurrentPage;
  const total = dataProduksiTotalPages;

  container.innerHTML = `
    <button
      type="button"
      id="dataProduksiPrevBtn"
      class="btn btn-light"
      ${current <= 1 ? "disabled" : ""}
    >
      Sebelumnya
    </button>

    <span style="margin:0 12px;">
      Halaman ${current} dari ${total}
    </span>

    <button
      type="button"
      id="dataProduksiNextBtn"
      class="btn btn-light"
      ${current >= total ? "disabled" : ""}
    >
      Berikutnya
    </button>
  `;

  dataProduksiEl("dataProduksiPrevBtn")?.addEventListener(
    "click",
    () => {
      if (dataProduksiCurrentPage > 1) {
        loadDataProduksiData(dataProduksiCurrentPage - 1);
      }
    }
  );

  dataProduksiEl("dataProduksiNextBtn")?.addEventListener(
    "click",
    () => {
      if (dataProduksiCurrentPage < dataProduksiTotalPages) {
        loadDataProduksiData(dataProduksiCurrentPage + 1);
      }
    }
  );
}


/* =====================================================
   FILTER DROPDOWN
   Pilihan mengikuti Tahun dan PG
===================================================== */

function dataProduksiSetOptions(id, values, placeholder) {
  const select = dataProduksiEl(id);

  if (!select) return;

  const currentValue = select.value;

  const sortedValues = [...new Set(
    values
      .map(value => String(value ?? "").trim())
      .filter(Boolean)
  )].sort((a, b) =>
    a.localeCompare(b, "id", {
      numeric: true,
      sensitivity: "base"
    })
  );

  select.innerHTML = `
    <option value="all">${placeholder}</option>
    ${sortedValues.map(value => `
      <option value="${dataProduksiEscape(value)}">
        ${dataProduksiEscape(value)}
      </option>
    `).join("")}
  `;

  if (sortedValues.includes(currentValue)) {
    select.value = currentValue;
  } else {
    select.value = "all";
  }
}



async function dataProduksiRefreshFilterOptions() {
  if (!qcSupabase) return;

  const filters = dataProduksiGetFilters();

  const values = {
    week: new Set(),
    lokasi: new Set(),
    ph: new Set()
  };

  let from = 0;

  try {
    while (true) {
      let query = qcSupabase
        .from(DATA_PRODUKSI_TABLE)
        .select("row_data,week_filter,packing_house_filter")
        .order("id", { ascending: true });

      // Data mengikuti filter utama Tahun dan PG
      query = dataProduksiApplyMainFilters(query);

      const { data, error } = await query.range(
        from,
        from + DATA_PRODUKSI_OPTION_PAGE_SIZE - 1
      );

      if (error) throw error;

      (data || []).forEach(item => {
        const row = item.row_data || {};

        const week = String(item.week_filter ?? "").trim();
        const lokasi = String(row["Lokasi"] ?? "").trim();
        const ph = String(item.packing_house_filter ?? "").trim();

        // Week mengikuti Tahun dan PG
        if (week) {
          values.week.add(week);
        }

        // Lokasi dan PH mengikuti Week yang dipilih
        const cocokWeek =
          filters.week === "all" || week === filters.week;

        if (cocokWeek) {
          if (lokasi) {
            values.lokasi.add(lokasi);
          }

          // PH mengikuti Week dan Lokasi
          const cocokLokasi =
            filters.lokasi === "all" ||
            lokasi === filters.lokasi;

          if (cocokLokasi && ph) {
            values.ph.add(ph);
          }
        }
      });

      if (!data || data.length < DATA_PRODUKSI_OPTION_PAGE_SIZE) {
        break;
      }

      from += DATA_PRODUKSI_OPTION_PAGE_SIZE;
    }

    // Isi dropdown Week
    dataProduksiSetOptions(
      "dataProduksiWeekFilter",
      [...values.week],
      "Semua Week"
    );

    // Isi dropdown Lokasi sesuai Week
    dataProduksiSetOptions(
      "dataProduksiLokasiFilter",
      [...values.lokasi],
      "Semua Lokasi"
    );

    // Isi dropdown PH sesuai Week dan Lokasi
    dataProduksiSetOptions(
      "dataProduksiPHFilter",
      [...values.ph],
      "Semua Packing House"
    );

  } catch (error) {
    console.error("Gagal memperbarui pilihan filter:", error);
  }
}


/* =====================================================
   RESET FILTER TABEL
===================================================== */

function dataProduksiResetTableFilters() {
  const ids = [
    "dataProduksiWeekFilter",
    "dataProduksiLokasiFilter",
    "dataProduksiPHFilter"
  ];

  ids.forEach(id => {
    const select = dataProduksiEl(id);
    if (select) select.value = "all";
  });

  loadDataProduksiData(1);
}


/* =====================================================
   SETUP FILTER
===================================================== */


function setupDataProduksiFilters() {
  const yearFilter = dataProduksiEl("dataProduksiYearFilter");
  const pgFilter = dataProduksiEl("dataProduksiPGFilter");

  const weekFilter = dataProduksiEl("dataProduksiWeekFilter");
  const lokasiFilter = dataProduksiEl("dataProduksiLokasiFilter");
  const phFilter = dataProduksiEl("dataProduksiPHFilter");

  // Tahun atau PG berubah:
  // Reset semua filter tabel dan perbarui pilihan
  async function mainFilterChanged() {
    dataProduksiResetTableFilters();

    await dataProduksiRefreshFilterOptions();
    await loadDataProduksiData(1);
  }

  yearFilter?.addEventListener("change", mainFilterChanged);
  pgFilter?.addEventListener("change", mainFilterChanged);

  // Week berubah:
  // Lokasi dan PH harus menyesuaikan Week baru
  weekFilter?.addEventListener("change", async () => {
    if (lokasiFilter) lokasiFilter.value = "all";
    if (phFilter) phFilter.value = "all";

    await dataProduksiRefreshFilterOptions();
    await loadDataProduksiData(1);
  });

  // Lokasi berubah:
  // PH harus menyesuaikan Lokasi baru
  lokasiFilter?.addEventListener("change", async () => {
    if (phFilter) phFilter.value = "all";

    await dataProduksiRefreshFilterOptions();
    await loadDataProduksiData(1);
  });

  // PH berubah: cukup muat ulang tabel
  phFilter?.addEventListener("change", () => {
    loadDataProduksiData(1);
  });

  // Reset filter utama
  dataProduksiEl("dataProduksiFilterReset")?.addEventListener(
    "click",
    async () => {
      if (yearFilter) yearFilter.value = "all";
      if (pgFilter) pgFilter.value = "all";

      dataProduksiResetTableFilters();

      await dataProduksiRefreshFilterOptions();
      await loadDataProduksiData(1);
    }
  );

  // Reset filter tabel
  dataProduksiEl("dataProduksiTableReset")?.addEventListener(
    "click",
    async () => {
      if (weekFilter) weekFilter.value = "all";
      if (lokasiFilter) lokasiFilter.value = "all";
      if (phFilter) phFilter.value = "all";

      await dataProduksiRefreshFilterOptions();
      await loadDataProduksiData(1);
    }
  );
}

/* =====================================================
   INISIALISASI HALAMAN
===================================================== */

async function initDataProduksi() {
  if (!dataProduksiEl("dataProduksiTableBody")) return;

  if (!qcSupabase) {
    console.error("Supabase belum tersedia.");
    return;
  }

  setupDataProduksiUpload();
  setupDataProduksiFilters();

  await dataProduksiRefreshFilterOptions();
  await loadDataProduksiData(1);

  console.log("Data Produksi berhasil diinisialisasi.");
}

document.addEventListener("DOMContentLoaded", initDataProduksi);
