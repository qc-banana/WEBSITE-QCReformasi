const LOGIN_KEY = "qcBananaLoggedIn";
const DATA_KEY = "qcBananaData";
const BIBIT_KEY = "qcBananaBibitDetailed";
const BIBIT_HEADERS_KEY = "qcBananaBibitHeaders";
const SUPABASE_URL = "https://dbhgwqsrybfflymwoclh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uLhOuqURk-ahjxOCXNmw9g_q10IG5yJ";


if (typeof ChartDataLabels !== "undefined") {
  Chart.register(ChartDataLabels);
}

const qcSupabase = window.supabase
  ? window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY
    )
  : null;

const STAFF_EMAIL = "qcbananaplantation@gmail.com";
const STAFF_UID = "7482e749-d805-491d-a7c8-936778b71aa9";

const configs = {
  bibit: {
    title: "Pengamatan Bibit",
    icon: "🌱",
    desc: "Monitoring kualitas dan kondisi bibit pada area plantation.",
    seed: [
      ["30/09/2026", "2026", "PG1", "Blok A01", "Kualitas bibit", "Baik", "Baik"],
      ["29/09/2025", "2025", "PG2", "Nursery", "Keseragaman", "Sesuai standar", "Baik"],
      ["28/09/2024", "2024", "PG1", "Nursery", "Pertumbuhan", "Perlu dicek", "Perlu Monitoring"],
      ["20/08/2023", "2023", "PG3", "Blok C02", "Kondisi bibit", "Baik", "Baik"],
      ["15/07/2022", "2022", "PG4", "Blok D01", "Keseragaman", "Sesuai", "Baik"]
    ]
  },
  agronomi: {
    title: "Agronomi",
    icon: "🌿",
    desc: "Monitoring parameter agronomi dan kondisi tanaman.",
    seed: [
      ["30/09/2026", "2026", "PG1", "Blok A01", "Tinggi tanaman", "Normal", "Baik"],
      ["29/09/2025", "2025", "PG3", "Blok C04", "Kondisi daun", "Normal", "Baik"],
      ["28/09/2024", "2024", "PG2", "Blok B02", "Kelembapan", "Perlu pengecekan", "Perlu Monitoring"],
      ["20/08/2023", "2023", "PG4", "Blok D02", "Jumlah daun", "Normal", "Baik"],
      ["15/07/2022", "2022", "PG1", "Blok A03", "Pertumbuhan", "Sesuai", "Baik"]
    ]
  },
  bud: {
    title: "Bud Injection",
    icon: "💉",
    desc: "Monitoring proses dan hasil pelaksanaan bud injection.",
    seed: [
      ["30/09/2026", "2026", "PG1", "Blok A02", "Ketepatan aplikasi", "Sesuai", "Baik"],
      ["29/09/2025", "2025", "PG4", "Blok D03", "Kondisi bud", "Normal", "Baik"],
      ["28/09/2024", "2024", "PG2", "Blok B05", "Hasil pemeriksaan", "Perlu evaluasi", "Perlu Monitoring"],
      ["20/08/2023", "2023", "PG3", "Blok C01", "Ketepatan posisi", "Sesuai", "Baik"],
      ["15/07/2022", "2022", "PG1", "Blok A04", "Kondisi bud", "Normal", "Baik"]
    ]
  },
  propping: {
    title: "Propping",
    icon: "🌴",
    desc: "Monitoring kegiatan propping dan kondisi tanaman.",
    seed: [
      ["30/09/2026", "2026", "PG2", "Blok B01", "Posisi penyangga", "Sesuai", "Baik"],
      ["29/09/2025", "2025", "PG1", "Blok A05", "Kondisi tanaman", "Normal", "Baik"],
      ["28/09/2024", "2024", "PG4", "Blok D02", "Kekuatan penyangga", "Perlu diperbaiki", "Perlu Monitoring"],
      ["20/08/2023", "2023", "PG3", "Blok C03", "Posisi penyangga", "Sesuai", "Baik"],
      ["15/07/2022", "2022", "PG2", "Blok B06", "Kondisi tanaman", "Normal", "Baik"]
    ]
  },
  buah: {
    title: "Buah 10 MG Shooting",
    icon: "🍌",
    desc: "Monitoring pemeriksaan kualitas buah pada 10 MG Shooting.",
    seed: [
      ["30/09/2026", "2026", "PG1", "Blok A03", "Keseragaman buah", "Sesuai", "Baik"],
      ["29/09/2025", "2025", "PG3", "Blok C02", "Ukuran buah", "Normal", "Baik"],
      ["28/09/2024", "2024", "PG2", "Blok B04", "Kondisi buah", "Perlu pengecekan", "Perlu Monitoring"],
      ["20/08/2023", "2023", "PG4", "Blok D01", "Keseragaman", "Sesuai", "Baik"],
      ["15/07/2022", "2022", "PG1", "Blok A06", "Kondisi buah", "Normal", "Baik"]
    ]
  }
};

const bibitSeed = [
  {id:1,pengamat:"Yasir dan Wahyudi",pg:"PG1",lokasi:"030H2",week:7,bulan:"",tahun:2023,qty:"16.933",ht:"0,06%",bt:"0,00%",mt:"0,00%",virus:"0,10%",mbug:"0,00%",cabut:"0,00%",tidakSegar:"0,31%",patah:"0,04%",h15:"0,00%",h30:"0,00%",sehat:"98,6%",reject:"1,41%",kelas:"K-S",k15:"69%",k20:"14%",k25:"0%",rataTinggi:17,score:86,rasioKurang:"0%",rasioLebih:"100%",girth:6.3,rasio:0.37},
  {id:2,pengamat:"Yasir dan Wahyudi",pg:"PG1",lokasi:"030H4",week:8,bulan:"",tahun:2023,qty:"14.071",ht:"0,21%",bt:"0,00%",mt:"0,00%",virus:"0,04%",mbug:"0,00%",cabut:"0,00%",tidakSegar:"0,21%",patah:"0,00%",h15:"0,00%",h30:"0,00%",sehat:"98,0%",reject:"1,95%",kelas:"S-B",k15:"70%",k20:"23%",k25:"3%",rataTinggi:17,score:81,rasioKurang:"0%",rasioLebih:"100%",girth:6.0,rasio:0.35},
  {id:3,pengamat:"Yasir dan Wahyudi",pg:"PG1",lokasi:"049A1",week:19,bulan:"",tahun:2023,qty:"14.268",ht:"0,25%",bt:"0,00%",mt:"0,00%",virus:"0,01%",mbug:"0,00%",cabut:"0,00%",tidakSegar:"0,12%",patah:"0,06%",h15:"0,00%",h30:"0,00%",sehat:"99,3%",reject:"0,74%",kelas:"B-SB",k15:"1%",k20:"20%",k25:"80%",rataTinggi:25.5,score:100,rasioKurang:"0%",rasioLebih:"100%",girth:7.9,rasio:0.31},
  {id:4,pengamat:"Yasir dan Wahyudi",pg:"PG1",lokasi:"009A1",week:21,bulan:"",tahun:2023,qty:"17.376",ht:"0,18%",bt:"0,00%",mt:"0,00%",virus:"0,00%",mbug:"0,00%",cabut:"0,00%",tidakSegar:"0,14%",patah:"0,05%",h15:"0,00%",h30:"0,00%",sehat:"99,3%",reject:"0,75%",kelas:"B-SB",k15:"3%",k20:"31%",k25:"66%",rataTinggi:24.6,score:98,rasioKurang:"0%",rasioLebih:"100%",girth:7.2,rasio:0.29},
  {id:5,pengamat:"Dinda",pg:"PG2",lokasi:"A01",week:10,bulan:"September",tahun:2026,qty:"15.250",ht:"0,05%",bt:"0,00%",mt:"0,00%",virus:"0,02%",mbug:"0,00%",cabut:"0,00%",tidakSegar:"0,10%",patah:"0,01%",h15:"0,00%",h30:"0,00%",sehat:"99,0%",reject:"1,00%",kelas:"S-B",k15:"20%",k20:"60%",k25:"20%",rataTinggi:21.4,score:91,rasioKurang:"0%",rasioLebih:"100%",girth:6.8,rasio:0.34}
];

let currentStaff = false;

function staff() {
  return currentStaff;
}

function setStaff(value) {
  currentStaff = value === true;
  updateProppingDocumentationUploadButton();
}

function pageKey() {
  const p = location.pathname.toLowerCase();
  if (p.includes("bibit")) return "bibit";
  if (p.includes("agronomi")) return "agronomi";
  if (p.includes("bud-injection")) return "bud";
  if (p.includes("propping")) return "propping";
  if (p.includes("buah-10mg")) return "buah";
  return null;
}

function data() {
  const k = pageKey();
  if (!k) return [];
  const sk = DATA_KEY + "_" + k;
  try {
    const s = localStorage.getItem(sk);
    if (s) return JSON.parse(s);
  } catch (e) {}
  localStorage.setItem(sk, JSON.stringify(configs[k].seed));
  return [...configs[k].seed];
}

function save(d) {
  const k = pageKey();
  if (k) localStorage.setItem(DATA_KEY + "_" + k, JSON.stringify(d));
}

function objectToBibitValues(d) {
  const v = Array(58).fill("");
  v[0] = d.pengamat ?? ""; v[1] = d.pg ?? ""; v[2] = d.lokasi ?? ""; v[3] = d.week ?? ""; v[4] = d.bulan ?? ""; v[5] = d.tahun ?? ""; v[6] = d.qty ?? "";
  v[7] = d.ht ?? ""; v[8] = d.bt ?? ""; v[9] = d.mt ?? ""; v[10] = d.virus ?? ""; v[11] = d.mbug ?? ""; v[12] = d.cabut ?? ""; v[13] = d.tidakSegar ?? ""; v[14] = d.patah ?? "";
  v[15] = d.h15 ?? ""; v[16] = d.h30 ?? ""; v[17] = d.sehat ?? ""; v[18] = d.reject ?? ""; v[19] = d.kelas ?? ""; v[20] = d.k15 ?? ""; v[21] = d.k20 ?? ""; v[22] = d.k25 ?? "";
  v[23] = d.k15 ?? ""; v[24] = d.k20 ?? ""; v[25] = d.k25 ?? ""; // Sinkronisasi indeks kategori
  v[28] = d.rataTinggi ?? ""; v[29] = d.score ?? ""; v[30] = d.girth ?? ""; v[31] = d.rasioKurang ?? ""; v[32] = d.rasioLebih ?? ""; v[33] = d.rasio ?? "";
  return v;
}

function normalizeBibitRow(r, i) {
  if (r && Array.isArray(r.values)) return r;
  const v = objectToBibitValues(r || {});
  return {
    id: r?.id ?? (Date.now() + i),
    values: v,
    pengamat: v[0], pg: v[1], lokasi: v[2], week: v[3], bulan: v[4], tahun: v[5], qty: v[6],
    ht: v[7], bt: v[8], mt: v[9], virus: v[10], mbug: v[11], cabut: v[12], tidakSegar: v[13], patah: v[14],
    h15: v[15], h30: v[16], sehat: v[17], reject: v[18], kelas: v[19], k15: v[20], k20: v[21], k25: v[22],
    rataTinggi: v[28], score: v[29], girth: v[30], rasioKurang: v[31], rasioLebih: v[32], rasio: v[33]
  };
}

function getBibit() {
  try {
    const s = localStorage.getItem(BIBIT_KEY);

    if (s) {
      return JSON.parse(s).map(normalizeBibitRow);
    }

  } catch (e) {
    console.error("Gagal membaca data Bibit dari browser:", e);
  }

  // Jika belum ada data lokal,
  // JANGAN gunakan dummy.
  return [];
}

function saveBibit(d) {
  localStorage.setItem(BIBIT_KEY, JSON.stringify(d.map(normalizeBibitRow)));
}
async function syncBibitToSupabase(rows){
  if(!qcSupabase){
    console.warn("Supabase belum terhubung.");
    return false;
  }

  try{
    // Hapus data lama
    const del = await qcSupabase
      .from("bibit_data")
      .delete()
      .neq("id", 0);

    if(del.error) throw del.error;

    // Ambil header Excel
    const headers = getBibitHeaders();

    // Simpan row_data sebagai ARRAY values
    const payload = rows.map(r => {
      const normalized = normalizeBibitRow(r);

      return {
        row_data: normalized.values || [],
        headers: headers
      };
    });

    const chunkSize = 500;

    for(let i = 0; i < payload.length; i += chunkSize){
      const chunk = payload.slice(i, i + chunkSize);

      const ins = await qcSupabase
        .from("bibit_data")
        .insert(chunk);

      if(ins.error) throw ins.error;
    }

    console.log("Data Bibit berhasil disimpan ke Supabase.");
    return true;

  }catch(err){
    console.error("Gagal sinkronisasi Supabase:", err);
    alert("Data tersimpan di browser, tetapi belum berhasil dikirim ke database online.");
    return false;
  }
}

async function loadBibitFromSupabase(){
  if(!qcSupabase){
    console.warn("Supabase belum terhubung.");
    return;
  }

  try{
    const res = await qcSupabase
      .from("bibit_data")
      .select("id,row_data,headers")
      .order("id", { ascending: true });

    if(res.error) throw res.error;

    if(!res.data || !res.data.length){
      console.log("Database Supabase masih kosong.");
      return;
    }

    const rows = res.data.map(x => ({
      id: x.id,
      values: Array.isArray(x.row_data)
        ? x.row_data
        : (x.row_data?.values || [])
    }));

    const headers = res.data[0].headers;

    if(Array.isArray(headers) && headers.length){
      saveBibitHeaders(headers);
    }

    saveBibit(rows);

console.log("Data Bibit berhasil dimuat dari Supabase.");

populateBibitTableFilters();

if (document.getElementById("bibitTableBody")) {
  renderBibit();
}

if (document.getElementById("bibitChart")) {
  dashboard();
}

  }catch(err){
    console.error("Gagal mengambil data dari Supabase:", err);
  }
}

function getBibitHeaders() {
  try {
    const h = JSON.parse(localStorage.getItem(BIBIT_HEADERS_KEY) || "null");
    if (Array.isArray(h) && h.length) return h;
  } catch (e) {}
  return [
    "Pengamat", "PG", "Lokasi", "Week", "Bulan", "Tahun", "Qty yg Diamati",
    "Reject Nursery - HT", "Reject Nursery - BT", "Reject Nursery - MT", "Reject Nursery - Virus",
    "Reject Nursery - M.Bug", "Reject Nursery - Cabut media/ Media Rusak", "Reject Nursery - Tidak segar", "Reject Nursery - Patah",
    "Reject Sortir - <15", "Reject Sortir - >30", "Total - Sehat", "Total - Reject", "Kelas bibit",
    "K", "S", "B", "Rata2 Tinggi", "% score", "Rasio <0,25", "Rasio >=0,25", "Rata2 Girth", "Rata2 Rasio",
    "Jumlah daun (90%)", "Kualitas Akar (97%)", "..."
  ];
}

function saveBibitHeaders(h) {
  localStorage.setItem(BIBIT_HEADERS_KEY, JSON.stringify(h));
}

function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[c]));
}

function statusClass(v) {
  v = String(v).toLowerCase();
  return v.includes("baik") ? "ok" : v.includes("monitor") ? "warn" : "bad";
}

function renderTablePagination({
  container,
  page,
  totalPages,
  startIndex,
  endIndex,
  totalRows,
  onPageChange
}) {
  if (!container) return;
  container.innerHTML = "";

  if (!totalRows || totalPages <= 1) return;

  const info = document.createElement("span");
  info.className = "pagination-range-info";
  info.textContent = `Menampilkan ${startIndex + 1}–${endIndex} dari ${totalRows.toLocaleString("id-ID")} data`;

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "btn btn-light";
  prevBtn.textContent = "‹ Sebelumnya";
  prevBtn.disabled = page <= 1;
  prevBtn.addEventListener("click", () => {
    if (page > 1) onPageChange(page - 1);
  });

  const pageInfo = document.createElement("span");
  pageInfo.className = "pagination-page-info";
  pageInfo.textContent = `Halaman ${page} dari ${totalPages}`;

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "btn btn-light";
  nextBtn.textContent = "Berikutnya ›";
  nextBtn.disabled = page >= totalPages;
  nextBtn.addEventListener("click", () => {
    if (page < totalPages) onPageChange(page + 1);
  });

  container.append(info, prevBtn, pageInfo, nextBtn);
}

function updateUI() {
  const s = staff();
  document.querySelectorAll("#topUserStatus,#sidebarUserStatus").forEach(e => {
    const sp = e.querySelector("span:last-child");
    if (sp) sp.textContent = s ? "Petugas" : "Pengunjung";
    e.classList.toggle("staff", s);
  });
  ["loginBtn", "heroLoginBtn", "sidebarLoginBtn"].forEach(id => document.getElementById(id)?.classList.toggle("hidden", s));
  ["logoutBtn", "sidebarLogoutBtn"].forEach(id => document.getElementById(id)?.classList.toggle("hidden", !s));
  document.querySelectorAll(".staff-only").forEach(e => e.classList.toggle("hidden", !s));
  
  const t = document.getElementById("dashboardStatusTitle");
  const x = document.getElementById("dashboardStatusText");
  const i = document.getElementById("dashboardStatusIcon");
  
  if (t) t.textContent = s ? "Mode Petugas" : "Mode Pengunjung";
  if (x) x.textContent = s ? "Anda dapat menambah, mengedit, menghapus, dan upload data QC." : "Anda dapat melihat dashboard dan seluruh data QC.";
  if (i) i.textContent = s ? "🛠️" : "👤";
}

function openLogin() {
  const m = document.getElementById("loginModal");
  if (m) {
    m.classList.remove("hidden");
    document.getElementById("username")?.focus();
  }
}

function closeLogin() {
  document.getElementById("loginModal")?.classList.add("hidden");
}

async function logout() {
  if (!qcSupabase) return;

  const { error } = await qcSupabase.auth.signOut();

  if (error) {
    console.error("Logout gagal:", error);
    alert("Gagal logout. Silakan coba lagi.");
    return;
  }

  setStaff(false);
  updateUI();

  location.reload();
}

function filteredData() {
  const all = data();
  const year = document.getElementById("yearFilter")?.value || "all";
  const region = document.getElementById("regionFilter")?.value || "all";
  return all.filter(r => (year === "all" || r[1] === year) && (region === "all" || r[2] === region));
}

function renderGeneric() {
  const k = pageKey();
  const body = document.getElementById("dataTableBody");
  if (!k || !body) return;
  
  const d = filteredData();
  const s = staff();
  body.innerHTML = d.length ? d.map(r => {
    const originalIndex = data().indexOf(r);
    return `<tr>
      <td>${esc(v[0])}</td>
      <td>${esc(v[1])}</td>
      <td>${esc(v[2])}</td>
      <td>${esc(v[3])}</td>
      <td>${esc(v[4])}</td>
      <td>${esc(v[5])}</td>
      <td><span class="status ${statusClass(r[6])}">${esc(r[6])}</span></td>
      ${s ? `<td><div class="actions">
        <button class="icon-btn edit-btn" data-edit="${originalIndex}">✏️ Edit</button>
        <button class="icon-btn delete-btn" data-delete="${originalIndex}">🗑️ Hapus</button>
      </div></td>` : ""}
    </tr>`;
  }).join("") : `<tr><td colspan="8" style="text-align:center;padding:28px;color:#7b8981">Tidak ada data untuk filter yang dipilih.</td></tr>`;
  
  document.getElementById("actionHead")?.classList.toggle("hidden", !s);
  const recCount = document.getElementById("recordCount");
  if (recCount) recCount.textContent = d.length;
  
  body.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => editGeneric(Number(b.dataset.edit)));
  body.querySelectorAll("[data-delete]").forEach(b => b.onclick = () => deleteGeneric(Number(b.dataset.delete)));
}

function editGeneric(i) {
  if (!staff()) return openLogin();
  const d = data()[i];
  const m = document.getElementById("dataModal");
  if (!m) return;
  
  document.getElementById("editIndex").value = i;
  document.getElementById("dataTanggal").value = d[0] || "";
  document.getElementById("dataTahun").value = d[1] || "";
  document.getElementById("dataWilayah").value = d[2] || "";
  document.getElementById("dataLokasi").value = d[3] || "";
  document.getElementById("dataParameter").value = d[4] || "";
  document.getElementById("dataHasil").value = d[5] || "";
  document.getElementById("dataStatus").value = d[6] || "Baik";
  
  document.getElementById("dataModalTitle").textContent = "Edit Data QC";
  m.classList.remove("hidden");
}

function deleteGeneric(i) {
  if (!staff()) return openLogin();
  if (!confirm("Hapus data ini?")) return;
  const d = data();
  d.splice(i, 1);
  save(d);
  renderGeneric();
}

function openGenericModal() {
  if (!staff()) return openLogin();
  const m = document.getElementById("dataModal");
  if (!m) return;
  
  document.getElementById("editIndex").value = "";
  document.getElementById("dataTanggal").value = new Date().toLocaleDateString("id-ID");
  document.getElementById("dataTahun").value = new Date().getFullYear();
  document.getElementById("dataWilayah").value = "PG1";
  document.getElementById("dataLokasi").value = "";
  document.getElementById("dataParameter").value = "";
  document.getElementById("dataHasil").value = "";
  document.getElementById("dataStatus").value = "Baik";
  
  document.getElementById("dataModalTitle").textContent = "Tambah Data QC";
  m.classList.remove("hidden");
}

function closeData() {
  document.getElementById("dataModal")?.classList.add("hidden");
}

function importGeneric(file) {
  if (!staff()) return openLogin();
  if (!file) return;
  if (typeof XLSX === "undefined") {
    alert("Fitur Excel membutuhkan koneksi internet untuk memuat pembaca Excel.");
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const wb = XLSX.read(e.target.result, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
      if (rows.length < 2) {
        alert("File kosong atau hanya berisi header.");
        return;
      }
      const headers = rows[0].map(x => String(x).trim().toLowerCase());
      const find = names => {
        for (const n of names) {
          const idx = headers.indexOf(n.toLowerCase());
          if (idx >= 0) return idx;
        }
        return -1;
      };
      const idx = {
        tanggal: find(["tanggal"]),
        tahun: find(["tahun"]),
        pg: find(["pg", "wilayah / pg", "wilayah"]),
        lokasi: find(["lokasi"]),
        parameter: find(["parameter"]),
        hasil: find(["hasil"]),
        status: find(["status"])
      };
      const imported = rows.slice(1).filter(r => r.some(v => String(v).trim() !== "")).map(r => [
        idx.tanggal >= 0 ? r[idx.tanggal] : "",
        idx.tahun >= 0 ? String(r[idx.tahun]) : "",
        idx.pg >= 0 ? r[idx.pg] : "",
        idx.lokasi >= 0 ? r[idx.lokasi] : "",
        idx.parameter >= 0 ? r[idx.parameter] : "",
        idx.hasil >= 0 ? r[idx.hasil] : "",
        idx.status >= 0 ? r[idx.status] : "Baik"
      ]);
      save([...imported, ...data()]);
      renderGeneric();
      alert(`${imported.length} data berhasil di-upload.`);
    } catch (err) {
      console.error(err);
      alert("File belum bisa dibaca. Cek header Excel/CSV.");
    }
  };
  reader.readAsArrayBuffer(file);
}



/* =========================================
   BUD INJECTION (BI) - SUPABASE
   Tabel: bud_injection_data
========================================= */

const BI_TABLE = "bud_injection_data";
const BI_HEADERS_KEY = "qcBananaBIHeaders";

let biRows = [];
let biHeaders = [];

// =============================================
// AMBIL DATA BUD INJECTION DARI SUPABASE
// =============================================

async function loadBIFromSupabase() {
  if (!qcSupabase) {
    console.error("Supabase belum tersedia.");
    return [];
  }

  const allRows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await qcSupabase
      .from(BI_TABLE)
      .select("id,row_data,headers")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("Gagal mengambil data BI:", error);
      throw error;
    }

    allRows.push(...(data || []));

    console.log(
      `📥 Mengambil data BI ${from + 1}–${from + (data?.length || 0)}`
    );

    if (!data || data.length < pageSize) break;

    from += pageSize;
  }

  biRows = allRows.map(row => ({
    id: row.id,
    values: Array.isArray(row.row_data) ? row.row_data : []
  }));

  const savedHeaders = allRows.find(
    row => Array.isArray(row.headers) && row.headers.length
  )?.headers;

  biHeaders = savedHeaders || [];

  console.log("📊 TOTAL DATA BI DARI SUPABASE:", biRows.length);


  return biRows;
}

// Render tabel BI; filter Tahun hanya berlaku untuk tabel


function renderBI(page = 1, updateFilters = true) {
    if (typeof page !== "number" || !Number.isFinite(page)) {
    page = 1;
  }
  const body = document.getElementById("dataTableBody");
  const pagination = document.getElementById("biPagination");

  if (!body || pageKey() !== "bud") return;

  const head =
    document.getElementById("biTableHead") ||
    body.closest("table")?.querySelector("thead");

  const PAGE_SIZE = 50;

  const headers = Array.isArray(biHeaders) ? biHeaders : [];
  const rows = Array.isArray(biRows) ? biRows : [];
  const isPetugas = staff();

  // Perbarui dropdown terlebih dahulu.
  if (updateFilters) {
    updateBICascadingFilters(rows);
  }

  // Ambil nilai filter setelah dropdown diperbarui.
  const getValue = id =>
    document.getElementById(id)?.value || "all";

  const selectedYear = getValue("yearFilter");
  const selectedPG = getValue("biPGFilter");
  const selectedRegion = getValue("regionFilter");
  const selectedLocation = getValue("biLokasiFilter");
  const selectedWeek = getValue("biWeekFilter");
  const selectedStandard = getValue("biStandardFilter");

  // DAFTAR KOLOM PERSENTASE
  const percentHeaders = [
    "Terinject",
    "Miss Out",
    "Tepat",
    "Mengenai Buah",
    "Terlalu Ujung",
    "Early",
    "On Time",
    "Late",
    "Kualitas BI",
    "Injection BI <95%"
  ];

  // FILTER DATA
  const filtered = rows.filter(row => {
    const v = row.values || [];

    const yearMatch =
      selectedYear === "all" ||
      String(v[3] ?? "").trim() === selectedYear;

    const pgMatch =
      selectedPG === "all" ||
      String(v[6] ?? "").trim() === selectedPG;

    const regionMatch =
      selectedRegion === "all" ||
      String(v[5] ?? "").trim() === selectedRegion;

    const locationMatch =
      selectedLocation === "all" ||
      String(v[7] ?? "").trim() === selectedLocation;

    const weekMatch =
      selectedWeek === "all" ||
      String(v[1] ?? "").trim() === selectedWeek;

    const standardText =
      String(v[19] ?? "").trim();

    const standardMatch =
      selectedStandard === "all" ||
      standardText === selectedStandard;

    return (
      yearMatch &&
      pgMatch &&
      regionMatch &&
      locationMatch &&
      weekMatch &&
      standardMatch
    );
  });

  // HEADER TABEL
  if (head) {
    head.innerHTML = `<tr>${
      headers.map(h => `<th>${esc(String(h ?? ""))}</th>`).join("")
    }${isPetugas ? "<th>Aksi</th>" : ""}</tr>`;
  }

  const count = document.getElementById("recordCount");

  if (count) {
    count.textContent = filtered.length.toLocaleString("id-ID");
  }

  if (pagination) {
    pagination.innerHTML = "";
  }

  // DATA KOSONG
  if (!headers.length || !filtered.length) {
    body.innerHTML = `
      <tr>
        <td colspan="${Math.max(1, headers.length + (isPetugas ? 1 : 0))}"
          style="text-align:center;padding:24px">
          ${!headers.length
            ? "Header BI belum tersedia. Silakan unggah Excel."
            : "Tidak ada data sesuai filter yang dipilih."}
        </td>
      </tr>`;

    return;
  }

  // PAGINATION
  const totalRows = filtered.length;
  const totalPages = Math.ceil(totalRows / PAGE_SIZE);

  page = Math.max(1, Math.min(page, totalPages));

  const startIndex = (page - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalRows);

  const pageRows = filtered.slice(startIndex, endIndex);

  // RENDER BARIS HALAMAN AKTIF
  const html = pageRows.map(row => {
    const values = row.values || [];

    const cells = headers.map((header, i) => {
      const value = values[i] ?? "";
      const headerName = String(header ?? "").trim().toLowerCase();

      if (headerName === "tanggal") {
        return `<td>${esc(formatBIDate(value))}</td>`;
      }

      const isPercent = percentHeaders.some(name =>
        headerName === name.toLowerCase()
      );

      const displayValue = isPercent
        ? formatBIPercent(value)
        : value;

      return `<td>${esc(String(displayValue))}</td>`;
    }).join("");

    const actions = isPetugas ? `
      <td style="white-space:nowrap">
        <button type="button"
          onclick="editBIRow(${Number(row.id)})">
          ✏️ Edit
        </button>

        <button type="button"
          onclick="deleteBIRow(${Number(row.id)})">
          🗑️ Hapus
        </button>
      </td>` : "";

    return `<tr>${cells}${actions}</tr>`;
  }).join("");

  body.innerHTML = html;

  // TOMBOL PAGINATION
  renderTablePagination({
    container: pagination,
    page,
    totalPages,
    startIndex,
    endIndex,
    totalRows,
    onPageChange: nextPage => renderBI(nextPage, false)
  });
}


function formatBIDate(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  // Tanggal Excel berupa angka serial, misalnya 46213
  const text = String(value).trim();
  const num = Number(text);

  if (
    Number.isFinite(num) &&
    /^\d+(\.\d+)?$/.test(text) &&
    num >= 1 &&
    num < 100000
  ) {
    const date = new Date(
      Date.UTC(1899, 11, 30) + Math.floor(num) * 86400000
    );

    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();

    return `${day}/${month}/${year}`;
  }

  return text;
}

function updateBICascadingFilters(rows) {
  const yearSelect = document.getElementById("yearFilter");
  const pgSelect = document.getElementById("biPGFilter");
  const wilayahSelect = document.getElementById("regionFilter");
  const lokasiSelect = document.getElementById("biLokasiFilter");
  const weekSelect = document.getElementById("biWeekFilter");
  const standardSelect = document.getElementById("biStandardFilter");

  if (!pgSelect || !wilayahSelect || !lokasiSelect ||
      !weekSelect || !standardSelect) return;

  const selectedYear = yearSelect?.value || "all";

  const oldPG = pgSelect.value || "all";
  const oldWilayah = wilayahSelect.value || "all";
  const oldLokasi = lokasiSelect.value || "all";
  const oldWeek = weekSelect.value || "all";
  const oldStandard = standardSelect.value || "all";

  const value = (row, index) =>
    String(row?.values?.[index] ?? "").trim();

  const sortValues = values => values.sort((a, b) =>
    /^\d+$/.test(a) && /^\d+$/.test(b)
      ? Number(a) - Number(b)
      : a.localeCompare(b, undefined, {
          numeric: true,
          sensitivity: "base"
        })
  );

  function fillSelect(select, label, values, previous) {
    const unique = sortValues([
      ...new Set(values.filter(Boolean))
    ]);

    select.innerHTML =
      `<option value="all">${label}</option>` +
      unique.map(item =>
        `<option value="${esc(item)}">${esc(item)}</option>`
      ).join("");

    select.value = unique.includes(previous) ? previous : "all";
    return select.value;
  }

  // 1. Tahun
  const yearRows = rows.filter(row =>
    selectedYear === "all" || value(row, 3) === selectedYear
  );

  // 2. PG mengikuti Tahun
  const currentPG = fillSelect(
    pgSelect, "Semua PG",
    yearRows.map(row => value(row, 6)), oldPG
  );

  const pgRows = yearRows.filter(row =>
    currentPG === "all" || value(row, 6) === currentPG
  );

  // 3. Wilayah mengikuti PG
  const currentWilayah = fillSelect(
    wilayahSelect, "Semua Wilayah",
    pgRows.map(row => value(row, 5)), oldWilayah
  );

  const wilayahRows = pgRows.filter(row =>
    currentWilayah === "all" || value(row, 5) === currentWilayah
  );

  // 4. Lokasi mengikuti Wilayah
  const currentLokasi = fillSelect(
    lokasiSelect, "Semua Lokasi",
    wilayahRows.map(row => value(row, 7)), oldLokasi
  );

  const lokasiRows = wilayahRows.filter(row =>
    currentLokasi === "all" || value(row, 7) === currentLokasi
  );

  // 5. Week mengikuti Lokasi
  const currentWeek = fillSelect(
    weekSelect, "Semua Week",
    lokasiRows.map(row => value(row, 1)), oldWeek
  );

  const weekRows = lokasiRows.filter(row =>
    currentWeek === "all" || value(row, 1) === currentWeek
  );

  // 6. Standar mengikuti Week
  // Kolom 18 = Kualitas BI, sesuai struktur header BI sebelumnya.
  const currentStandard = fillSelect(
    standardSelect, "Semua Standar",
    weekRows.map(row => value(row, 19)), oldStandard
  );

  console.log("Filter BI:", {
    tahun: selectedYear,
    pg: currentPG,
    wilayah: currentWilayah,
    lokasi: currentLokasi,
    week: currentWeek,
    standar: currentStandard
  });
}

function formatBIPercent(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const text = String(value).trim();

  if (text.endsWith("%")) {
    const n = Number(text.slice(0, -1).replace(",", "."));

    return Number.isFinite(n)
      ? `${Math.round(n)}%`
      : text;
  }

  const n = typeof value === "number"
    ? value
    : Number(text.replace(",", "."));

  if (!Number.isFinite(n)) return text;

  const percent = n >= 0 && n <= 1 ? n * 100 : n;

  return `${Math.round(percent)}%`;
}

let biCharts = {};

function renderBIGraphs() {
  if (pageKey() !== "bud") return;

  const rows = Array.isArray(biRows) ? biRows : [];
  const year = document.getElementById("yearFilter")?.value || "all";
  const mode = document.getElementById("biModeFilter")?.value || "all";

  const yearRows = rows.filter(row => {
    const v = row.values || [];
    return year === "all" || String(v[3] ?? "").trim() === year;
  });

  // Urutkan Week berdasarkan nomor minggu, bukan urutan teks.
  function weekNumber(value) {
    const match = String(value ?? "").match(/\d+/);
    return match ? Number(match[0]) : 999;
  }

  const weeks = [...new Set(yearRows.map(row =>
    String(row.values?.[1] ?? "").trim()
  ).filter(Boolean))]
    .sort((a, b) => weekNumber(a) - weekNumber(b));

  const lastWeeks = weeks.slice(-5);
  const chartRows = yearRows.filter(row =>
    lastWeeks.includes(String(row.values?.[1] ?? "").trim())
  );
  console.log("BI chart diagnostic:", {
  selectedYear: year,
  selectedMode: mode,
  lastWeeks,
  chartRowsByPG: ["PG1", "PG2", "PG3", "PG4"].map(pg => ({
    pg,
    count: chartRows.filter(row =>
      String(row.values?.[6] ?? "").trim() === pg
    ).length
  }))
});


 const chartArea = document.getElementById("biChartArea");
const empty = document.getElementById("biChartEmpty");

if (!yearRows.length || !chartRows.length) {
  Object.keys(biCharts).forEach(key => {
    if (biCharts[key]) {
      biCharts[key].destroy();
      delete biCharts[key];
    }
  });

  if (chartArea) {
    chartArea.classList.add("bi-chart-area-hidden");
  }

  if (empty) {
    empty.style.display = "flex";
  }

  return;
}

if (chartArea) {
  chartArea.classList.remove("bi-chart-area-hidden");
}

if (empty) {
  empty.style.display = "none";
}

  const info = document.getElementById("biChartFilterInfo");
  if (info) {
    info.textContent =
      `${year === "all" ? "Semua Tahun" : year} • ` +
      `${mode === "all" ? "Semua" : mode.toUpperCase()}`;
  }

  const cards = {
    pgInjected: "biCardPGInjected",
    wilayahInjected: "biCardWilayahInjected",
    pgTiming: "biCardPGTiming",
    wilayahTiming: "biCardWilayahTiming"
  };

  Object.entries(cards).forEach(([key, id]) => {
    const card = document.getElementById(id);
    if (!card) return;

    card.style.display =
      mode === "all" ||
      (mode === "pg" && key.startsWith("pg")) ||
      (mode === "wilayah" && key.startsWith("wilayah"))
        ? ""
        : "none";
  });

  const colors = [
    "#FF6384", // PG1 / Early
    "#FF9F40", // PG2 / On Time
    "#FFCD56", // PG3 / Late
    "#4BC0C0", // PG4
    "#9966FF",
    "#A5A5A5",
    "#36A2EB"
  ];

  function toPercent(value) {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    const n = Number(value);
    if (!Number.isFinite(n)) return null;

    // 0.95 berarti 95%; 95 tetap 95%.
    return n >= 0 && n <= 1 ? n * 100 : n;
  }

  function average(values) {
    const valid = values.filter(Number.isFinite);
    if (!valid.length) return null;
    return valid.reduce((sum, n) => sum + n, 0) / valid.length;
  }

  function drawChart(canvasId, chartKey, labels, datasets, title) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return;

    if (biCharts[chartKey]) {
      biCharts[chartKey].destroy();
    }

    biCharts[chartKey] = new Chart(canvas, {
      type: "bar",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        datasets: {
          bar: {
            barPercentage: 0.55,
            categoryPercentage: 0.65
          }
        },
        scales: {
          y: {
            min: 0,
            max: 120,
            beginAtZero: true,
            bounds: "ticks",
            afterBuildTicks: (axis) => {
              axis.ticks = [0, 20, 40, 60, 80, 100, 120]
                .map(value => ({ value }));
            },
            ticks: {
              stepSize: 20,
              autoSkip: false,
              callback: (value) => `${value}%`
            },
            title: {
              display: true,
              text: "Persentase"
            }
          },
          x: {
            title: {
              display: true,
              text: "Periode"
            }
          }
        },
        plugins: {
          datalabels: {
            display: false
          },
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label(context) {
                const value = context.raw;
                return value == null
                  ? `${context.dataset.label}: -`
                  : `${context.dataset.label}: ${Number(value).toFixed(1)}%`;
              }
            }
          }
        }
      }
    });
  }

  function groupNames(groupIndex) {
    return [...new Set(chartRows.map(row =>
      String(row.values?.[groupIndex] ?? "").trim()
    ).filter(Boolean))].sort();
  }

  // TerInject pada data Rekap Data BI: indeks 10.
  // Jika nilainya sudah berupa rasio/persentase, normalisasikan formatnya.
  function injectedPercentage(matching) {
    return average(
      matching
        .map(row => toPercent(row.values?.[10]))
        .filter(value => value !== null)
    );
  }

  function drawInjectedChart(groupKey, groupIndex) {
    const names = groupNames(groupIndex);

    const bars = names.map((name, i) => ({
      label: name,
      type: "bar",
      data: lastWeeks.map(week => {
        const matching = chartRows.filter(row =>
          String(row.values?.[groupIndex] ?? "").trim() === name &&
          String(row.values?.[1] ?? "").trim() === week
        );
        return injectedPercentage(matching);
      }),
      backgroundColor: colors[i % 4],
      borderColor: colors[i % 4],
      borderWidth: 1,
      order: 2
    }));

    // ALL PG: rata-rata data persentase pada Week tersebut.
    const allPG = {
      label: "ALL PG",
      type: "line",
      data: lastWeeks.map(week =>
        injectedPercentage(chartRows.filter(row =>
          String(row.values?.[1] ?? "").trim() === week
        ))
      ),
      borderColor: "#36A2EB",
      backgroundColor: "#36A2EB",
      borderWidth: 3,
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0.3,
      fill: false,
      order: 1
    };

    const standard = {
      label: "Std 95%",
      type: "line",
      data: lastWeeks.map(() => 95),
      borderColor: "#9966FF",
      backgroundColor: "#9966FF",
      borderWidth: 3,
      borderDash: [8, 5],
      pointRadius: 0,
      pointHoverRadius: 0,
      fill: false,
      order: 0
    };

    drawChart(
      groupKey === "pg" ? "biPGInjectedChart" : "biWilayahInjectedChart",
      groupKey + "Injected",
      lastWeeks.map(week => `Week ${week}`),
      [...bars, standard, allPG],
      "Persentase TerInject"
    );
  }

  drawInjectedChart("pg", 6);
  drawInjectedChart("wilayah", 5);

// Timing BI: On Time untuk 5 Week terakhir
function drawTimingChart(groupKey, groupIndex) {
  const names = groupNames(groupIndex);

  // Batang masing-masing PG atau Wilayah
  const bars = names.map((name, i) => ({
    label: name,
    type: "bar",
    data: lastWeeks.map(week => {
      const matching = chartRows.filter(row =>
        String(row.values?.[groupIndex] ?? "").trim() === name &&
        String(row.values?.[1] ?? "").trim() === week
      );

      const values = matching
        .map(row => toPercent(row.values?.[16]))
        .filter(value => value !== null);

      return average(values);
    }),
    backgroundColor: colors[i % colors.length],
    borderColor: colors[i % colors.length],
    borderWidth: 1,
    order: 2
  }));

  // Garis ALL PG: rata-rata seluruh PG/Wilayah per Week
  const allPG = {
    label: "ALL PG",
    type: "line",
    data: lastWeeks.map(week => {
      const matching = chartRows.filter(row =>
        String(row.values?.[1] ?? "").trim() === week
      );

      const values = matching
        .map(row => toPercent(row.values?.[16]))
        .filter(value => value !== null);

      return average(values);
    }),
    borderColor: "#36A2EB",
    backgroundColor: "#36A2EB",
    borderWidth: 3,
    pointRadius: 4,
    tension: 0.3,
    fill: false,
    order: 1
  };

  // Garis standar 95%
  const standard = {
    label: "Std 95%",
    type: "line",
    data: lastWeeks.map(() => 95),
    borderColor: "#9966FF",
    backgroundColor: "#9966FF",
    borderWidth: 3,
    borderDash: [8, 5],
    pointRadius: 0,
    fill: false,
    order: 0
  };

  drawChart(
    groupKey === "pg"
      ? "biPGTimingChart"
      : "biWilayahTimingChart",
    groupKey + "Timing",
    lastWeeks.map(week => `Week ${week}`),
    [...bars, allPG, standard],
    "Persentase On Time BI"
  );
}

  drawTimingChart("pg", 6);
  drawTimingChart("wilayah", 5);
}

// =====================================================
// GRAFIK LOKASI BI YANG TIDAK MEMENUHI STANDAR
// X = Lokasi | Y = Terinject (%)
// =====================================================

window.biLocationRejectCharts =
  window.biLocationRejectCharts || {};

function renderBILocationRejectCharts() {
  if (pageKey() !== "bud") return;

  const rows = Array.isArray(biRows) ? biRows : [];
  console.table(
  rows.slice(0, 10).map(row => ({
    week: row.values?.[1],
    pg: row.values?.[6],
    wilayah: row.values?.[5],
    lokasi: row.values?.[7],
    terinject: row.values?.[10],
    onTime: row.values?.[16]
  }))
);
  const selectedYear =
    document.getElementById("yearFilter")?.value || "all";

  const emptyMessage =
    document.getElementById("biLocationRejectEmpty");

  const chartGrid =
    document.getElementById("biLocationRejectGrid");

  if (!chartGrid) return;

  // Filter tahun: indeks 3
  const yearRows = rows.filter(row => {
    const v = row.values || [];
    return selectedYear === "all" ||
      String(v[3] ?? "").trim() === String(selectedYear);
  });

  // Week: indeks 1
  const weeks = [
    ...new Set(
      yearRows
        .map(row => String(row.values?.[1] ?? "").trim())
        .filter(Boolean)
    )
  ];

  weeks.sort((a, b) => {
    const na = parseInt(a.replace(/\D/g, ""), 10);
    const nb = parseInt(b.replace(/\D/g, ""), 10);

    if (Number.isNaN(na)) return String(a).localeCompare(String(b));
    if (Number.isNaN(nb)) return String(a).localeCompare(String(b));

    return na - nb;
  });

  const latestWeek = weeks[weeks.length - 1];

  // Bersihkan grafik lama jika tidak ada data.
  function clearCharts() {
    ["PG1", "PG2", "PG3", "PG4"].forEach(pg => {
      const chart = window.biLocationRejectCharts[pg];

      if (chart) chart.destroy();

      window.biLocationRejectCharts[pg] = null;
    });
  }

  if (!yearRows.length || !latestWeek) {
  clearCharts();

  if (emptyMessage) {
    emptyMessage.style.display = "flex";
    emptyMessage.textContent = "Belum ada data untuk ditampilkan.";
  }

  chartGrid.style.display = "none";
  return;
}

  if (emptyMessage) emptyMessage.style.display = "none";
  chartGrid.style.display = "";

  // Terinject: indeks 10
  function toPercent(value) {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    const text = String(value).trim();
    let number;

    if (text.endsWith("%")) {
      number = Number(text.slice(0, -1).replace(",", "."));
    } else {
      number = Number(text.replace(",", "."));

      // Nilai 0–1 dianggap rasio.
      if (Number.isFinite(number) && number >= 0 && number <= 1) {
        number *= 100;
      }
    }

    return Number.isFinite(number) ? number : null;
  }

  ["PG1", "PG2", "PG3", "PG4"].forEach(pg => {
    // Filter PG + Week terbaru.
    const matchedRows = yearRows.filter(row => {
      const v = row.values || [];

      return (
        String(v[6] ?? "").trim().toUpperCase() === pg &&
        String(v[1] ?? "").trim() === latestWeek
      );
    });

    // Kelompokkan berdasarkan Lokasi: indeks 7.
    const locationData = {};

    matchedRows.forEach(row => {
      const v = row.values || [];
      const location = String(v[7] ?? "").trim();
      const percentage = toPercent(v[10]);

      if (!location || percentage === null) return;

      if (!locationData[location]) {
        locationData[location] = [];
      }

      locationData[location].push(percentage);
    });

    // Rata-rata Terinject per lokasi.
    const rejectedLocations = [];

    Object.entries(locationData).forEach(([location, values]) => {
      const average =
        values.reduce((sum, value) => sum + value, 0) /
        values.length;

      if (average < 95) {
        rejectedLocations.push({
          location,
          value: average
        });
      }
    });

    // Terendah ke tertinggi, maksimal 10 lokasi.
    rejectedLocations.sort((a, b) => a.value - b.value);
    const top10 = rejectedLocations.slice(0, 10);

    const canvas = document.getElementById(
      `biLocationReject${pg}`
    );

    if (!canvas) return;

    if (window.biLocationRejectCharts[pg]) {
      window.biLocationRejectCharts[pg].destroy();
    }

    window.biLocationRejectCharts[pg] = null;

    if (!top10.length) return;

    window.biLocationRejectCharts[pg] = new Chart(canvas, {
      type: "bar",

      data: {
        labels: top10.map(item => item.location),

        datasets: [{
          label: "Terinject",
          data: top10.map(item => item.value),
          backgroundColor: "#FF6384",
          borderColor: "#D94B6A",
          borderWidth: 1,
          barPercentage: 0.55,
          categoryPercentage: 0.65,
          maxBarThickness: 35
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: {
              callback: value => `${value}%`
            },
            title: {
              display: true,
              text: "Terinject (%)"
            }
          },

          x: {
            title: {
              display: true,
              text: "Lokasi"
            }
          }
        },

        plugins: {
          legend: {
            display: false
          },

          title: {
            display: true,
            text: `${pg} • Week ${latestWeek}`
          },

          tooltip: {
            callbacks: {
              label: context =>
                `Terinject: ${context.parsed.y.toFixed(2)}%`
            }
          }
        }
      }
    });
  });

    // Atur tampilan grafik dan pesan kosong.
  const hasChart = ["PG1", "PG2", "PG3", "PG4"].some(
    pg => window.biLocationRejectCharts[pg]
  );

  if (emptyMessage) {
    emptyMessage.style.display = hasChart ? "none" : "flex";
  }

  if (chartGrid) {
    chartGrid.style.display = hasChart ? "" : "none";
  }
}

// EDIT DATA BUD INJECTION
async function editBIRow(id) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas.");
    return;
  }

  const row = biRows.find(item => Number(item.id) === Number(id));

  if (!row) {
    alert("Data BI tidak ditemukan.");
    return;
  }

  document.getElementById("biEditModal")?.remove();

  const groups = [
    {
      title: "Identitas Pengamatan",
      fields: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    },
    {
      title: "Hasil Injection",
      fields: [10, 11, 12, 13, 14]
    },
    {
      title: "Waktu Injection",
      fields: [15, 16, 17]
    },
    {
      title: "Kualitas Bud Injection",
      fields: [18, 19]
    }
  ];

  const values = [...row.values];
  const headers = biHeaders;

  const modal = document.createElement("div");
  modal.id = "biEditModal";
  modal.innerHTML = `
    <style>
      #biEditModal {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(16, 37, 27, .48);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        font-family: Arial, sans-serif;
      }

      #biEditModal .bi-modal-box {
        background: #fff;
        width: min(100%, 960px);
        max-height: 92vh;
        overflow-y: auto;
        border-radius: 20px;
        padding: 28px;
        box-sizing: border-box;
        box-shadow: 0 15px 50px rgba(0,0,0,.2);
      }

      #biEditModal .bi-modal-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        margin-bottom: 22px;
      }

      #biEditModal .bi-modal-icon {
        background: #e8f5ed;
        padding: 13px;
        border-radius: 14px;
        font-size: 23px;
        display: inline-block;
        margin-bottom: 14px;
      }

      #biEditModal h2 {
        margin: 0 0 10px;
        color: #123e2b;
        font-size: 23px;
      }

      #biEditModal .bi-subtitle {
        margin: 0;
        color: #718078;
        font-size: 13px;
      }

      #biEditModal .bi-close {
        border: 0;
        background: transparent;
        font-size: 26px;
        color: #718078;
        cursor: pointer;
      }

      #biEditModal .bi-edit-section {
        border: 1px solid #dce8df;
        border-radius: 15px;
        padding: 18px;
        margin-bottom: 14px;
      }

      #biEditModal .bi-edit-section h3 {
        margin: 0 0 20px;
        color: #155b39;
        font-size: 15px;
      }

      #biEditModal .bi-edit-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 20px 12px;
      }

      #biEditModal .bi-field {
        min-width: 0;
      }

      #biEditModal .bi-field label {
        display: block;
        margin-bottom: 8px;
        font-size: 12px;
        font-weight: 600;
        color: #42554a;
      }

      #biEditModal .bi-field input {
        width: 100%;
        height: 40px;
        box-sizing: border-box;
        padding: 9px 10px;
        border: 1px solid #cbdcd0;
        border-radius: 9px;
        font-size: 13px;
        color: #304438;
        background: #fff;
      }

      #biEditModal .bi-field input:focus {
        outline: 2px solid #b5d9c2;
        border-color: #267447;
      }

      #biEditModal .bi-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding-top: 8px;
      }

      #biEditModal .bi-btn {
        border: 0;
        border-radius: 9px;
        padding: 12px 18px;
        cursor: pointer;
        font-weight: 600;
      }

      #biEditModal .bi-btn-cancel {
        background: #edf1ee;
        color: #35473b;
      }

      #biEditModal .bi-btn-save {
        background: #155b39;
        color: white;
      }

      #biEditModal .bi-btn-save:disabled {
        opacity: .6;
        cursor: wait;
      }

      @media (max-width: 700px) {
        #biEditModal {
          padding: 8px;
        }

        #biEditModal .bi-modal-box {
          padding: 18px;
          max-height: 96vh;
          border-radius: 14px;
        }

        #biEditModal .bi-edit-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        #biEditModal h2 {
          font-size: 19px;
        }
      }
    </style>

    <div class="bi-modal-box">
      <div class="bi-modal-top">
        <div>
          <div class="bi-modal-icon">📝</div>
          <h2>Edit Data Bud Injection</h2>
          <p class="bi-subtitle">
            Ubah data yang diperlukan, lalu simpan perubahan.
          </p>
        </div>
        <button type="button" class="bi-close" data-close
          aria-label="Tutup">&times;</button>
      </div>

      <form id="biEditForm">
        ${groups.map(group => `
          <section class="bi-edit-section">
            <h3>${group.title}</h3>
            <div class="bi-edit-grid">
              ${group.fields.map(index => {
                if (!headers[index]) return "";

                const value = values[index] ?? "";
                const isDate = index === 0;
                const inputType = isDate ? "date" : "text";

                let displayValue = String(value);

                if (isDate && /^\d{4}-\d{2}-\d{2}/.test(displayValue)) {
                  displayValue = displayValue.slice(0, 10);
                }

                return `
                  <div class="bi-field">
                    <label for="biField${index}">
                      ${esc(String(headers[index]))}
                    </label>
                    <input
                      id="biField${index}"
                      name="field${index}"
                      type="${inputType}"
                      value="${esc(displayValue)}"
                      data-index="${index}"
                    >
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        `).join("")}

        <div class="bi-modal-actions">
          <button type="button" class="bi-btn bi-btn-cancel"
            data-close>Batal</button>
          <button type="submit" class="bi-btn bi-btn-save">
            💾 Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => modal.remove();

  modal.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  modal.querySelector("#biEditForm").addEventListener(
    "submit",
    async event => {
      event.preventDefault();

      if (!staff()) {
        alert("Sesi Petugas tidak aktif. Silakan login kembali.");
        return;
      }

      const saveButton = modal.querySelector(".bi-btn-save");
      const updatedValues = [...values];

      modal.querySelectorAll("[data-index]").forEach(input => {
        const index = Number(input.dataset.index);
        updatedValues[index] = input.value;
      });

      saveButton.disabled = true;
      saveButton.textContent = "Menyimpan...";

      try {
        const { error } = await qcSupabase
          .from(BI_TABLE)
          .update({ row_data: updatedValues })
          .eq("id", id);

        if (error) throw error;

        await loadBIFromSupabase();
        modal.remove();
        alert("Data Bud Injection berhasil diperbarui.");
      } catch (error) {
        console.error("Gagal menyimpan BI:", error);
        alert("Gagal menyimpan perubahan: " + error.message);

        saveButton.disabled = false;
        saveButton.textContent = "💾 Simpan Perubahan";
      }
    }
  );
}


// HAPUS DATA BUD INJECTION
async function deleteBIRow(id) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas.");
    return;
  }

  const confirmed = confirm(
    "Yakin ingin menghapus data BI ini?\nData yang dihapus tidak dapat dikembalikan."
  );

  if (!confirmed) return;

  const { error } = await qcSupabase
    .from(BI_TABLE)
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Gagal menghapus data BI:", error);
    alert("Gagal menghapus data: " + error.message);
    return;
  }

  await loadBIFromSupabase();
  alert("Data BI berhasil dihapus.");
}

// Inisialisasi tabel BI

function setupBI() {
  if (!document.getElementById("dataTableBody")) return;

  const yearFilter = document.getElementById("yearFilter");
  const modeFilter = document.getElementById("biModeFilter");
  const uploadButton = document.getElementById("uploadExcelBtn");
  const fileInput = document.getElementById("excelFileInput");

  yearFilter?.addEventListener("change", () => {
    renderBI();
    renderBIGraphs();
    renderBILocationRejectCharts();
  });

  modeFilter?.addEventListener("change", renderBIGraphs);

  document.getElementById("biChartReset")?.addEventListener("click", () => {
    if (yearFilter) yearFilter.value = "all";
    if (modeFilter) modeFilter.value = "all";
    renderBI();
    renderBIGraphs();
    renderBILocationRejectCharts();
  });

  [
    "biPGFilter",
    "regionFilter",
    "biLokasiFilter",
    "biWeekFilter",
    "biStandardFilter"
  ].forEach(id => {
    document.getElementById(id)?.addEventListener("change", () => {
      renderBI();
    });
  });

  document.getElementById("biTableReset")?.addEventListener("click", () => {
    [
      "biPGFilter",
      "regionFilter",
      "biLokasiFilter",
      "biWeekFilter",
      "biStandardFilter"
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "all";
    });

    renderBI();
  });

  uploadButton?.addEventListener("click", () => {
    if (!staff()) {
      openLogin();
      return;
    }
    fileInput?.click();
  });

  fileInput?.addEventListener("change", async event => {
    try {
      await importBIExcel(event.target.files?.[0]);
    } finally {
      event.target.value = "";
    }
  });

  loadBIFromSupabase().then(() => {
    renderBI();
    renderBIGraphs();
    renderBILocationRejectCharts();
  }).catch(error => {
    console.error("Gagal memuat BI:", error);
  });

  initBIDocumentation();
}



// =============================================
// UPLOAD EXCEL BUD INJECTION
// Mengikuti pola importPropping()
// =============================================

async function importBIExcel(file) {
  if (!file) return;

  if (localStorage.getItem(LOGIN_KEY) !== "true") {
    alert("Silakan login sebagai Petugas terlebih dahulu.");
    return;
  }

  if (!qcSupabase) {
    alert("Supabase belum terhubung.");
    return;
  }

  if (typeof XLSX === "undefined") {
    alert("Pembaca Excel belum tersedia.");
    return;
  }

  try {
    console.log("📥 Membaca file Excel BI:", file.name);

    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array",
      raw: true,
      cellDates: false
    });

    const sheetName = workbook.SheetNames.find(
      name => name.trim().toLowerCase() === "rekap data bi"
    );

    if (!sheetName) {
      alert('Sheet "Rekap Data BI" tidak ditemukan.');
      return;
    }

    const worksheet = workbook.Sheets[sheetName];

    // Header Excel baris 4; data mulai baris 5.
    const sheetRows = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      range: 3,
      defval: "",
      raw: true
    });

    if (!sheetRows.length) {
      alert("Sheet Rekap Data BI kosong.");
      return;
    }

    // 1. Ambil header dan buang kolom kosong di ujung (jika ada sel tak sengaja terformat di Excel)
    const headers = sheetRows[0]
      .map(value => String(value ?? "").trim())
      .filter(header => header !== ""); // Membuang string kosong ""

    const expectedHeaders = [
      "Tanggal",
      "Week",
      "Bulan",
      "Tahun",
      "Mandor Lokasi",
      "Wilayah",
      "PG",
      "Lokasi",
      "Status",
      "Umur",
      "Terinject",
      "Miss Out",
      "Tepat",
      "Mengenai Buah",
      "Terlalu Ujung",
      "Early",
      "On Time",
      "Late",
      "Kualitas BI",
      "Injection BI <95%"
    ];

    const normalizeHeader = value =>
      String(value ?? "")
        .trim()
        .toLowerCase();

    // 2. Cek apakah setelah difilter panjangnya sudah 20 dan isinya sesuai
    const headersMatch =
      headers.length === expectedHeaders.length &&
      expectedHeaders.every(
        (header, index) =>
          normalizeHeader(headers[index]) ===
          normalizeHeader(header)
      );

    if (!headersMatch) {
      console.error("Header Excel:", headers);

      alert(
        "Header Excel tidak sesuai dengan format BI yang diharapkan.\n" +
        "Pastikan header berada di baris 4 dan terdiri dari 20 kolom."
      );
      return;
    }

    // 3. Mapping data row hanya mengambil sejumlah kolom header yang valid (20 kolom pertama)
    const dataRows = sheetRows
      .slice(1)
      .filter(row =>
        Array.isArray(row) &&
        row.some(value => String(value ?? "").trim() !== "")
      )
      .map(row =>
        headers.map((_, index) => row[index] ?? "")
      );

    if (!dataRows.length) {
      alert("Tidak ada data BI yang ditemukan mulai baris 5.");
      return;
    }

    console.log("📊 Jumlah baris Excel:", dataRows.length);
    console.log("Contoh baris BI:", dataRows[0]);

    const confirmed = confirm(
      `Ditemukan ${dataRows.length} baris data BI.\n\n` +
      "Seluruh data Bud Injection lama akan diganti dengan data Excel ini.\n\n" +
      "Lanjutkan?"
    );

    if (!confirmed) return;

    // Hapus data lama mengikuti pola Propping.
    console.log("🗑️ Menghapus data BI lama...");

    const { error: deleteError } = await qcSupabase
      .from(BI_TABLE)
      .delete()
      .not("id", "is", null);

    if (deleteError) {
      console.error("Gagal menghapus data BI lama:", deleteError);
      alert("Gagal menghapus data BI lama:\n" + deleteError.message);
      return;
    }

    // Upload bertahap, 500 baris per request.
    const chunkSize = 500;

    for (let i = 0; i < dataRows.length; i += chunkSize) {
      const chunk = dataRows.slice(i, i + chunkSize);

      const payload = chunk.map(row => ({
        row_data: row,
        headers: headers
      }));

      console.log(
        `📤 Upload BI ${i + 1}–${Math.min(
          i + chunk.length,
          dataRows.length
        )} dari ${dataRows.length}`
      );

      const { error: insertError } = await qcSupabase
        .from(BI_TABLE)
        .insert(payload);

      if (insertError) {
        console.error("Upload BI gagal:", insertError);

        alert(
          "Upload BI gagal pada baris data ke-" +
          (i + 1) +
          ".\n\n" +
          insertError.message +
          "\n\nData baru mungkin baru terunggah sebagian."
        );

        return;
      }
    }

    console.log("✅ Upload Bud Injection selesai.");

    await loadBIFromSupabase();

    alert(
      `Upload Bud Injection berhasil!\n\n` +
      `${dataRows.length} baris berhasil disimpan.`
    );

  } catch (error) {
    console.error("Error importBIExcel:", error);

    alert(
      "Terjadi kesalahan saat upload Excel BI:\n\n" +
      (error.message || error)
    );
  }
}

function setupGeneric() {
  if (!document.getElementById("dataTableBody")) return;
  renderGeneric();
  document.getElementById("yearFilter")?.addEventListener("change", renderGeneric);
  document.getElementById("regionFilter")?.addEventListener("change", renderGeneric);
  document.getElementById("resetFilters")?.addEventListener("click", () => {
    if (document.getElementById("yearFilter")) document.getElementById("yearFilter").value = "all";
    if (document.getElementById("regionFilter")) document.getElementById("regionFilter").value = "all";
    renderGeneric();
  });
  document.getElementById("addDataBtn")?.addEventListener("click", openGenericModal);
  document.getElementById("uploadExcelBtn")?.addEventListener("click", () => {
    if (!staff()) return openLogin();
    document.getElementById("excelFileInput")?.click();
  });
  document.getElementById("excelFileInput")?.addEventListener("change", e => {
    importGeneric(e.target.files[0]);
    e.target.value = "";
  });
  
  const df = document.getElementById("dataForm");
  if (df) {
    df.onsubmit = e => {
      e.preventDefault();
      if (!staff()) return openLogin();
      const d = data();
      const iv = document.getElementById("editIndex").value;
      const r = [
        document.getElementById("dataTanggal").value,
        document.getElementById("dataTahun").value,
        document.getElementById("dataWilayah").value,
        document.getElementById("dataLokasi").value,
        document.getElementById("dataParameter").value,
        document.getElementById("dataHasil").value,
        document.getElementById("dataStatus").value
      ];
      if (iv === "") d.unshift(r); else d[Number(iv)] = r;
      save(d);
      closeData();
      renderGeneric();
    };
  }
  document.querySelectorAll("[data-close-data]").forEach(e => e.onclick = closeData);
}


/* =========================================
   BUAH 10 MG - DATA SUPABASE
========================================= */

let buah10mgRows = [];
let buah10mgHeaders = [];

function buah10mgColumnIndex(headers, keyword) {
  return headers.findIndex(header =>
    String(header ?? "").trim().toLowerCase() === keyword.toLowerCase()
  );
}

async function loadBuah10mgFromSupabase() {
  const body = document.getElementById("dataTableBody");
  if (body) {
    body.innerHTML =
      '<tr><td colspan="58">Memuat data Buah 10 MG...</td></tr>';
  }

  if (!qcSupabase) {
    alert("Supabase belum terhubung. Periksa koneksi Supabase di script.js.");
    return;
  }

  const allRows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await qcSupabase
      .from("buah_10mg_data")
      .select("id,row_data,headers")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("Gagal memuat data Buah 10 MG:", error);
      if (body) {
        body.innerHTML =
          '<tr><td colspan="58">Gagal memuat data. Periksa koneksi dan kebijakan Supabase.</td></tr>';
      }
      return;
    }

    allRows.push(...(data || []));

    if (!data || data.length < pageSize) break;
    from += pageSize;
  }

  buah10mgHeaders = Array.isArray(allRows[0]?.headers)
    ? allRows[0].headers
    : [];

  buah10mgRows = allRows.map(item => ({
    id: item.id,
    values: Array.isArray(item.row_data) ? item.row_data : []
  }));

  console.log("Data Buah 10 MG dimuat:", buah10mgRows.length);

  updateBuah10mgCascadingFilters();
  renderBuah10mg();
  renderBuahProgressChart();
  renderBuahTop5DefectChart();
  renderBuahTop5DefectLocations();
}



/* =========================================
   BUAH 10 MG - UPLOAD EXCEL
   Sheet: Rekap Data 10 Mg
========================================= */

async function importBuah10mg(file) {
  if (!file) return;

  if (!staff()) {
    openLogin();
    return;
  }

  if (!qcSupabase) {
    alert("Supabase belum terhubung.");
    return;
  }

  if (typeof XLSX === "undefined") {
    alert("Pembaca Excel belum tersedia. Periksa koneksi internet.");
    return;
  }

  try {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });
    const sheet = workbook.Sheets["Rekap Data 10 Mg"];

    if (!sheet) {
      alert('Sheet "Rekap Data 10 Mg" tidak ditemukan di file Excel.');
      return;
    }

    // Header berada di baris Excel ke-4; data dimulai dari baris ke-5.
    const sheetRows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      range: 3,
      defval: "",
      raw: false
    });

    if (sheetRows.length < 2) {
      alert("Sheet tidak berisi data yang bisa diunggah.");
      return;
    }

    const columnCount = Math.max(
      58,
      ...sheetRows.slice(0, 1).map(row => row.length)
    );

    const headers = Array.from(
      { length: columnCount },
      (_, index) => {
        const value = sheetRows[0]?.[index];
        return String(value ?? "").trim() || `Kolom ${index + 1}`;
      }
    );

    const rows = sheetRows.slice(1)
      .filter(row => row.some(value => String(value ?? "").trim() !== ""))
      .map(row =>
        Array.from({ length: columnCount }, (_, index) => {
          const value = row[index];
          return value === null || value === undefined ? "" : String(value);
        })
      );

    if (!rows.length) {
      alert("Tidak ada baris data yang ditemukan.");
      return;
    }

    const approved = confirm(
      `Ditemukan ${rows.length.toLocaleString("id-ID")} baris data.\n\n` +
      "Unggahan ini akan MENGGANTI seluruh data Buah 10 MG yang ada di Supabase. Lanjutkan?"
    );

    if (!approved) return;

    const { error: deleteError } = await qcSupabase
      .from("buah_10mg_data")
      .delete()
      .gte("id", 0);

    if (deleteError) {
      console.error("Gagal mengosongkan data Buah 10 MG:", deleteError);
      alert("Data lama belum bisa diganti. Periksa izin DELETE di Supabase.");
      return;
    }

    const batchSize = 250;

    for (let start = 0; start < rows.length; start += batchSize) {
      const batch = rows.slice(start, start + batchSize).map(values => ({
        row_data: values,
        headers: headers
      }));

      const { error } = await qcSupabase
        .from("buah_10mg_data")
        .insert(batch);

      if (error) {
        console.error("Gagal mengunggah batch Buah 10 MG:", error);
        alert(
          `Upload berhenti pada baris ${start + 1}. ` +
          "Periksa error di Console sebelum mengunggah ulang."
        );
        await loadBuah10mgFromSupabase();
        return;
      }
    }

    await loadBuah10mgFromSupabase();

    alert(
      `${rows.length.toLocaleString("id-ID")} baris Buah 10 MG berhasil diunggah.`
    );
  } catch (error) {
    console.error("Kesalahan upload Buah 10 MG:", error);
    alert("File Excel gagal diproses. Periksa sheet dan format file.");
  }
}

// =========================================
// BUAH 10 MG - CASCADING FILTERS & RENDER
// =========================================

function updateBuah10mgCascadingFilters() {
  const yearSelect = document.getElementById("yearFilter");
  const pgSelect = document.getElementById("regionFilter");
  const wilayahSelect = document.getElementById("buahWilayahFilter");
  const lokasiSelect = document.getElementById("buahLokasiFilter");
  const weekSelect = document.getElementById("buahWeekFilter");

  if (!wilayahSelect || !lokasiSelect || !weekSelect) return;

  const selectedYear = yearSelect?.value || "all";
  const selectedPG = pgSelect?.value || "all";

  const oldWilayah = wilayahSelect.value || "all";
  const oldLokasi = lokasiSelect.value || "all";
  const oldWeek = weekSelect.value || "all";

  // Indeks kolom berdasarkan header Buah 10 MG
  // (Pastikan urutan indeks ini sesuai dengan kolom di Excel kamu:
  // Tahun = misal index 4/5, PG = misal index 8, Wilayah = index 6, Lokasi = index 9, Week = index 2)
  // Kita gunakan pencarian dinamis berdasarkan nama header agar aman:
  const yearIdx = buah10mgColumnIndex(buah10mgHeaders, "Tahun");
  const pgIdx = buah10mgColumnIndex(buah10mgHeaders, "PG");
  const wilayahIdx = buah10mgColumnIndex(buah10mgHeaders, "Wilayah");
  const lokasiIdx = buah10mgColumnIndex(buah10mgHeaders, "Lokasi");
  const weekIdx = buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") >= 0 
    ? buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") 
    : buah10mgColumnIndex(buah10mgHeaders, "Week");

  const val = (row, idx) => idx >= 0 ? String(row.values?.[idx] ?? "").trim() : "";

  // 1. Filter data berdasarkan Tahun & PG (Filter Utama)
  const baseRows = buah10mgRows.filter(row => {
    const yVal = val(row, yearIdx);
    const pgVal = val(row, pgIdx);

    const matchYear = selectedYear === "all" || yVal === selectedYear;
    const matchPG = selectedPG === "all" || pgVal === selectedPG;
    return matchYear && matchPG;
  });

  // 2. Populate Wilayah berdasarkan Tahun & PG
  const wilayahs = [...new Set(baseRows.map(r => val(r, wilayahIdx)).filter(Boolean))].sort();
  wilayahSelect.innerHTML = '<option value="all">Semua Wilayah</option>' +
    wilayahs.map(w => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
  wilayahSelect.value = wilayahs.includes(oldWilayah) ? oldWilayah : "all";
  const currentWilayah = wilayahSelect.value;

  // 3. Populate Lokasi berdasarkan Wilayah
  const wilayahRows = baseRows.filter(row => {
    return currentWilayah === "all" || val(row, wilayahIdx) === currentWilayah;
  });
  const lokasis = [...new Set(wilayahRows.map(r => val(r, lokasiIdx)).filter(Boolean))].sort((a,b) => a.localeCompare(b, undefined, {numeric:true}));
  lokasiSelect.innerHTML = '<option value="all">Semua Lokasi</option>' +
    lokasis.map(l => `<option value="${esc(l)}">${esc(l)}</option>`).join("");
  lokasiSelect.value = lokasis.includes(oldLokasi) ? oldLokasi : "all";
  const currentLokasi = lokasiSelect.value;

  // 4. Populate Week berdasarkan Lokasi
  const lokasiRows = wilayahRows.filter(row => {
    return currentLokasi === "all" || val(row, lokasiIdx) === currentLokasi;
  });
  const weeks = [...new Set(lokasiRows.map(r => val(r, weekIdx)).filter(Boolean))].sort((a,b) => {
    const na = parseInt(a.replace(/\D/g, ""), 10);
    const nb = parseInt(b.replace(/\D/g, ""), 10);
    return (isNaN(na) || isNaN(nb)) ? a.localeCompare(b) : na - nb;
  });
  weekSelect.innerHTML = '<option value="all">Semua Week</option>' +
    weeks.map(wk => `<option value="${esc(wk)}">${esc(wk)}</option>`).join("");
  weekSelect.value = weeks.includes(oldWeek) ? oldWeek : "all";
}


let buah10mgTablePage = 1;
const BUAH10MG_PAGE_SIZE = 50;

function renderBuah10mg() {
  const body = document.getElementById("dataTableBody");
  const head = document.getElementById("buah10mgTableHead")
    || document.querySelector("#dataTable thead tr")
    || document.querySelector("table thead tr");

  if (!body) return;

  const isPetugas = staff();

  const pagination = document.getElementById("buah10mgPagination");
  if (pagination) {
    pagination.classList.add("table-pagination");
  }

  if (head) {
    head.innerHTML = buah10mgHeaders.map(header =>
      `<th>${esc(String(header ?? ""))}</th>`
    ).join("");

    if (isPetugas) {
      head.insertAdjacentHTML("beforeend", "<th>Aksi</th>");
    }
  }

  // Filter tabel
  const selectedYear =
    document.getElementById("yearFilter")?.value || "all";
  const selectedPG =
    document.getElementById("regionFilter")?.value || "all";
  const selectedWilayah =
    document.getElementById("buahWilayahFilter")?.value || "all";
  const selectedLokasi =
    document.getElementById("buahLokasiFilter")?.value || "all";
  const selectedWeek =
    document.getElementById("buahWeekFilter")?.value || "all";

  const yearIndex = buah10mgColumnIndex(buah10mgHeaders, "Tahun");
  const pgIndex = buah10mgColumnIndex(buah10mgHeaders, "PG");
  const wilayahIndex = buah10mgColumnIndex(buah10mgHeaders, "Wilayah");
  const lokasiIndex = buah10mgColumnIndex(buah10mgHeaders, "Lokasi");

  const actualWeekIndex =
    buah10mgColumnIndex(buah10mgHeaders, "Week Aktual");

  const weekIndex = actualWeekIndex >= 0
    ? actualWeekIndex
    : buah10mgColumnIndex(buah10mgHeaders, "Week");

  const filtered = buah10mgRows.filter(row => {
    const v = row.values || [];

    const year = yearIndex >= 0
      ? String(v[yearIndex] ?? "").trim() : "";
    const pg = pgIndex >= 0
      ? String(v[pgIndex] ?? "").trim() : "";
    const wilayah = wilayahIndex >= 0
      ? String(v[wilayahIndex] ?? "").trim() : "";
    const lokasi = lokasiIndex >= 0
      ? String(v[lokasiIndex] ?? "").trim() : "";
    const week = weekIndex >= 0
      ? String(v[weekIndex] ?? "").trim() : "";

    return (
      (selectedYear === "all" || year === selectedYear) &&
      (selectedPG === "all" || pg === selectedPG) &&
      (selectedWilayah === "all" || wilayah === selectedWilayah) &&
      (selectedLokasi === "all" || lokasi === selectedLokasi) &&
      (selectedWeek === "all" || week === selectedWeek)
    );
  });

  const recordCount = document.getElementById("recordCount");
  if (recordCount) recordCount.textContent = filtered.length;

  const colspan = buah10mgHeaders.length + (isPetugas ? 1 : 0);

  if (!buah10mgHeaders.length) {
    body.innerHTML = `
      <tr>
        <td colspan="${colspan}">
          Belum ada data. Petugas dapat mengunggah file Excel.
        </td>
      </tr>
    `;

    if (pagination) pagination.innerHTML = "";
    return;
  }

  if (!filtered.length) {
    body.innerHTML = `
      <tr>
        <td colspan="${colspan}"
            style="text-align:center;padding:24px">
          Tidak ada data untuk filter yang dipilih.
        </td>
      </tr>
    `;

    if (pagination) pagination.innerHTML = "";
    return;
  }

  // Hitung halaman
  const totalPages = Math.ceil(
    filtered.length / BUAH10MG_PAGE_SIZE
  );

  if (buah10mgTablePage > totalPages) {
    buah10mgTablePage = totalPages;
  }

  if (buah10mgTablePage < 1) {
    buah10mgTablePage = 1;
  }

  const startIndex =
    (buah10mgTablePage - 1) * BUAH10MG_PAGE_SIZE;

  const endIndex = Math.min(
    startIndex + BUAH10MG_PAGE_SIZE,
    filtered.length
  );

  const pageRows = filtered.slice(
    startIndex,
    endIndex
  );

  // Tampilkan baris halaman aktif
  body.innerHTML = pageRows.map(row => {
    const cells = buah10mgHeaders.map((_, index) =>
      `<td>${esc(String(row.values[index] ?? ""))}</td>`
    ).join("");

    const actions = isPetugas ? `
      <td class="buah10mg-actions">
        <button type="button"
          class="icon-btn edit-btn"
          data-buah-edit="${Number(row.id)}">
          ✏️ Edit
        </button>

        <button type="button"
          class="icon-btn delete-btn"
          data-buah-delete="${Number(row.id)}">
          🗑️ Hapus
        </button>
      </td>
    ` : "";

    return `<tr>${cells}${actions}</tr>`;
  }).join("");

  // Tombol pagination (seragam lewat helper)
  renderTablePagination({
    container: pagination,
    page: buah10mgTablePage,
    totalPages,
    startIndex,
    endIndex,
    totalRows: filtered.length,
    onPageChange: nextPage => {
      buah10mgTablePage = nextPage;
      renderBuah10mg();
    }
  });

  // Tampilkan/sembunyikan kolom Aksi
  document.getElementById("actionHead")
    ?.classList.toggle("hidden", !isPetugas);

  // Event Edit dan Hapus
  body.querySelectorAll("[data-buah-edit]").forEach(button => {
    button.onclick = () =>
      editBuah10mgRow(Number(button.dataset.buahEdit));
  });

  body.querySelectorAll("[data-buah-delete]").forEach(button => {
    button.onclick = () =>
      deleteBuah10mgRow(Number(button.dataset.buahDelete));
  });
}

async function setupBuah10mg() {
  const body = document.getElementById("dataTableBody");
  if (!body) return;

  // Event listener untuk Filter Utama (Tahun & PG)
  document.getElementById("yearFilter")?.addEventListener("change", () => {
    updateBuah10mgCascadingFilters();
    renderBuah10mg();
    renderBuahProgressChart();
    renderBuahTop5DefectChart();
    renderBuahTop5DefectLocations();

  });

  document.getElementById("regionFilter")?.addEventListener("change", () => {
    updateBuah10mgCascadingFilters();
    renderBuah10mg();
    renderBuahProgressChart();
    renderBuahTop5DefectChart();
    renderBuahTop5DefectLocations();
  });

  // Event listener untuk Filter Turunan Tabel (Wilayah, Lokasi, Week)
  ["buahWilayahFilter", "buahLokasiFilter", "buahWeekFilter"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", () => {
      updateBuah10mgCascadingFilters();
      renderBuah10mg();
    });
  });

  // Tombol Reset Filter Utama (Tahun & PG)
  document.getElementById("resetFilters")?.addEventListener("click", () => {
    const year = document.getElementById("yearFilter");
    const pg = document.getElementById("regionFilter");

    if (year) year.value = "all";
    if (pg) pg.value = "all";

    updateBuah10mgCascadingFilters();
    renderBuah10mg();
    renderBuahTop5DefectLocations();
  });

  // Tombol Reset Filter Khusus Tabel (Wilayah, Lokasi, Week)
  document.getElementById("buahTableReset")?.addEventListener("click", () => {
    const wilayah = document.getElementById("buahWilayahFilter");
    const lokasi = document.getElementById("buahLokasiFilter");
    const week = document.getElementById("buahWeekFilter");

    if (wilayah) wilayah.value = "all";
    if (lokasi) lokasi.value = "all";
    if (week) week.value = "all";

    renderBuah10mg();
  });

  document.getElementById("uploadExcelBtn")?.addEventListener("click", () => {
    if (!staff()) {
      openLogin();
      return;
    }
    document.getElementById("excelFileInput")?.click();
  });

  document.getElementById("excelFileInput")?.addEventListener("change", async event => {
    const file = event.target.files?.[0];
    try {
      await importBuah10mg(file);
    } finally {
      event.target.value = "";
    }
  });

  await loadBuah10mgFromSupabase();

  
  // =====================================================
  // DOKUMENTASI BUAH
  // =====================================================

  const documentationUploadBtn = document.getElementById(
    "buahDocumentationUploadBtn"
  );

  const documentationInput = document.getElementById(
    "buahDocumentationInput"
  );

  const documentationSearch = document.getElementById(
    "buahDocumentationSearch"
  );

  // Tombol upload hanya tampil untuk Petugas
  if (documentationUploadBtn) {
    documentationUploadBtn.style.display =
      localStorage.getItem(LOGIN_KEY) === "true" ? "" : "none";
  }

  // Klik Upload Foto
  documentationUploadBtn?.addEventListener("click", () => {
    if (!staff()) {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      return;
    }

    documentationInput?.click();
  });

  // Proses upload foto
  documentationInput?.addEventListener("change", async (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) return;

    if (!qcSupabase) {
      alert("Supabase belum tersedia.");
      documentationInput.value = "";
      return;
    }

    if (!staff()) {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      documentationInput.value = "";
      return;
    }

    const keterangan = prompt(
      "Masukkan keterangan untuk foto dokumentasi Buah:"
    );

    if (keterangan === null || !keterangan.trim()) {
      alert("Upload dibatalkan. Keterangan foto wajib diisi.");
      documentationInput.value = "";
      return;
    }

    let berhasil = 0;

    for (const file of files) {
      try {
        const fotoUrl = await uploadBuahDocumentation(file);

        if (!fotoUrl) continue;

        const { error } = await qcSupabase
          .from("buah_documentation")
          .insert({
            foto_url: fotoUrl,
            keterangan: keterangan.trim()
          });

        if (error) {
          console.error("Gagal menyimpan data foto Buah:", error);
          alert("Foto terunggah, tetapi data gagal disimpan: " + error.message);
          continue;
        }

        berhasil++;
      } catch (error) {
        console.error("Gagal upload dokumentasi Buah:", error);
      }
    }

    documentationInput.value = "";

    if (berhasil > 0) {
      alert(`${berhasil} foto dokumentasi Buah berhasil disimpan.`);
    } else {
      alert("Belum ada foto yang berhasil disimpan.");
    }

    await loadBuahDocumentation(documentationSearch?.value || "");
  });

  // Pencarian dokumentasi
  documentationSearch?.addEventListener("input", () => {
    loadBuahDocumentation(documentationSearch.value);
  });

  // Tampilkan dokumentasi ketika halaman dibuka
  await loadBuahDocumentation(documentationSearch?.value || "");

}


let buahChartInstances = {};

function renderBuahProgressChart() {
  const selectedYear = document.getElementById("yearFilter")?.value || "all";
  const selectedPG = document.getElementById("regionFilter")?.value || "all";

  // Gunakan pencarian dinamis berbasis header agar aman dari pergeseran kolom
  const yearIdx = buah10mgColumnIndex(buah10mgHeaders, "Tahun");
  const pgIdx = buah10mgColumnIndex(buah10mgHeaders, "PG");
  const weekIdx = buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") >= 0 
    ? buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") 
    : buah10mgColumnIndex(buah10mgHeaders, "Week");

  const pembagiIdx = buah10mgHeaders.findIndex(h => h.toLowerCase().includes("jumlah hand") || h.toLowerCase().includes("total hand"));
  const pembilangIdx = buah10mgHeaders.findIndex(h => h.toLowerCase().includes("hand bersih"));

  const pgList = ["PG1", "PG2", "PG3", "PG4"];
  const gridContainer = document.getElementById("buahChartGrid");
  const emptyMessage = document.getElementById("buahChartEmpty");

  const totalFilteredRows = buah10mgRows.filter(row => {
    const v = row.values || [];
    const yVal = yearIdx >= 0 ? String(v[yearIdx] ?? "").trim() : "";
    const pgVal = pgIdx >= 0 ? String(v[pgIdx] ?? "").trim() : "";

    const matchYear = selectedYear === "all" || yVal === selectedYear;
    const matchPG = selectedPG === "all" || pgVal === selectedPG;
    return matchYear && matchPG;
  });

  if (totalFilteredRows.length === 0) {
    if (gridContainer) gridContainer.style.display = "none";
    if (emptyMessage) emptyMessage.classList.remove("hidden");
    return;
  } else {
    if (gridContainer) gridContainer.style.display = "grid";
    if (emptyMessage) emptyMessage.classList.add("hidden");
  }

  if (selectedPG === "all") {
    if (gridContainer) gridContainer.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    pgList.forEach(pg => {
      const card = document.getElementById(`cardChart${pg}`);
      if (card) card.style.display = "block";
    });
  } else {
    if (gridContainer) gridContainer.style.gridTemplateColumns = "1fr";
    pgList.forEach(pg => {
      const card = document.getElementById(`cardChart${pg}`);
      if (card) {
        card.style.display = (pg === selectedPG) ? "block" : "none";
      }
    });
  }

  pgList.forEach(pgName => {
    if (selectedPG !== "all" && selectedPG !== pgName) return;

    const canvasId = `buahProgressChart${pgName}`;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const filteredRows = buah10mgRows.filter(row => {
      const v = row.values || [];
      const yVal = yearIdx >= 0 ? String(v[yearIdx] ?? "").trim() : "";
      const pgVal = pgIdx >= 0 ? String(v[pgIdx] ?? "").trim() : "";

      const matchYear = selectedYear === "all" || yVal === selectedYear;
      const matchPG = pgVal === pgName;
      return matchYear && matchPG;
    });

    const weekDataMap = {};
    filteredRows.forEach(row => {
      const v = row.values || [];
      const week = weekIdx >= 0 ? String(v[weekIdx] ?? "").trim() : "";
      if (!week) return;

      const handBersih = pembilangIdx >= 0 ? (parseFloat(String(v[pembilangIdx] ?? "0").replace(",", ".")) || 0) : 0;
      const jumlahHand = pembagiIdx >= 0 ? (parseFloat(String(v[pembagiIdx] ?? "0").replace(",", ".")) || 0) : 0;

      if (!weekDataMap[week]) {
        weekDataMap[week] = { sumHand: 0, sumTotal: 0 };
      }
      weekDataMap[week].sumHand += handBersih;
      weekDataMap[week].sumTotal += jumlahHand;
    });

    const sortedWeeks = Object.keys(weekDataMap).sort((a, b) => {
      const na = parseInt(a.replace(/\D/g, ""), 10);
      const nb = parseInt(b.replace(/\D/g, ""), 10);
      return (isNaN(na) || isNaN(nb)) ? a.localeCompare(b) : na - nb;
    });

    const last5Weeks = sortedWeeks.slice(-5);
    const dataValues = last5Weeks.map(wk => {
      const item = weekDataMap[wk];
      if (!item || item.sumTotal === 0) return 0;
      return Number(((item.sumHand / item.sumTotal) * 100).toFixed(1));
    });

    if (buahChartInstances[pgName]) {
      buahChartInstances[pgName].destroy();
    }

    buahChartInstances[pgName] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: last5Weeks,
        datasets: [{
          label: `Hand Bersih ${pgName}`,
          data: dataValues,
          borderColor: '#185a39',
          backgroundColor: 'rgba(24, 90, 57, 0.1)',
          borderWidth: 2,
          pointBackgroundColor: '#185a39',
          pointRadius: 3,
          tension: 0.1,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          datalabels: {
            display: true,
            align: 'top',
            formatter: (value) => value + '%',
            font: { size: 10, weight: 'bold' },
            color: '#183026'
          },
          tooltip: {
            callbacks: {
              label: (context) => ` Hand bersih: ${context.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: { callback: (value) => value + '%' },
            grid: { color: '#edf1ee' }
          },
          x: { grid: { display: false } }
        }
      },
      plugins: [ChartDataLabels]
    });
  });
}

let buahDefectChartInstances = {};

function parseBuahCount(val) {
  if (val === null || val === undefined || val === "") return 0;
  const n = parseFloat(String(val).trim().replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function parseBuahPct(val) {
  if (val === null || val === undefined || val === "") return 0;
  const str = String(val).trim();
  const hasPercent = str.includes("%");
  const n = parseFloat(str.replace(/%/g, "").replace(",", "."));
  if (!Number.isFinite(n)) return 0;
  // Kalau ada tanda '%' atau angkanya sudah > 1, bagi 100 biar jadi desimal (misal 12.89% -> 0.1289)
  return (hasPercent || Math.abs(n) > 1) ? n / 100 : n;
}

function parseBuahWeekKey(weekStr) {
  const parts = String(weekStr).trim().split("'");
  const wk = parseInt((parts[0] || "").replace(/\D/g, ""), 10);
  const yr = parts[1] ? parseInt(parts[1].replace(/\D/g, ""), 10) : 0;
  if (Number.isNaN(wk)) return null;
  return (Number.isNaN(yr) ? 0 : yr) * 1000 + wk;
}

function renderBuahTop5DefectChart() {
  const grid = document.getElementById("buahDefectChartGrid");
  const emptyMsg = document.getElementById("buahDefectChartEmpty");
  if (!grid || !buah10mgHeaders.length) return;

  const selectedYear = document.getElementById("yearFilter")?.value || "all";
  const selectedPG = document.getElementById("regionFilter")?.value || "all";

  const yearIdx = buah10mgColumnIndex(buah10mgHeaders, "Tahun");
  const pgIdx = buah10mgColumnIndex(buah10mgHeaders, "PG");
  const weekIdx = buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") >= 0
    ? buah10mgColumnIndex(buah10mgHeaders, "Week Aktual")
    : buah10mgColumnIndex(buah10mgHeaders, "Week");
  const handIdx = buah10mgHeaders.findIndex(h =>
    String(h ?? "").trim().toLowerCase().includes("jumlah hand")
  );

  const defectCols = buah10mgHeaders
    .map((h, idx) => ({
      idx,
      rawHeader: String(h ?? "").trim(),
      label: String(h ?? "").trim().replace(/^%\s*TOTAL\s*DEFECT-\s*/i, "")
    }))
    .filter(item => item.rawHeader.toUpperCase().startsWith("% TOTAL DEFECT-"));

  if (!defectCols.length || handIdx < 0 || weekIdx < 0 || pgIdx < 0) return;

  const pgList = ["PG1", "PG2", "PG3", "PG4"];
  const lineColors = ["#E67E22", "#27AE60", "#2980B9", "#8E44AD", "#D4AC0D"];

  if (selectedPG === "all") {
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    pgList.forEach(pg => {
      const card = document.getElementById(`cardDefectChart${pg}`);
      if (card) card.style.display = "block";
    });
  } else {
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "1fr";
    pgList.forEach(pg => {
      const card = document.getElementById(`cardDefectChart${pg}`);
      if (card) card.style.display = pg === selectedPG ? "block" : "none";
    });
  }

  let anyRendered = false;

  pgList.forEach(pgName => {
    if (selectedPG !== "all" && selectedPG !== pgName) return;

    const canvas = document.getElementById(`buahDefectChart${pgName}`);
    if (!canvas) return;

    const pgRows = buah10mgRows.filter(row => {
      const v = row.values || [];
      const pgOk = String(v[pgIdx] ?? "").trim() === pgName;
      const yearOk = selectedYear === "all" || (yearIdx >= 0 && String(v[yearIdx] ?? "").trim() === selectedYear);
      const handVal = parseBuahCount(v[handIdx]);
      return pgOk && yearOk && handVal > 0;
    });

    const weekMap = new Map();
    pgRows.forEach(row => {
      const wkStr = String(row.values?.[weekIdx] ?? "").trim();
      if (!wkStr) return;
      const sortKey = parseBuahWeekKey(wkStr);
      if (sortKey !== null && !weekMap.has(wkStr)) {
        weekMap.set(wkStr, sortKey);
      }
    });

    const last5Weeks = [...weekMap.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(-5)
      .map(entry => entry[0]);

    if (buahDefectChartInstances[pgName]) {
      buahDefectChartInstances[pgName].destroy();
      delete buahDefectChartInstances[pgName];
    }

    if (!last5Weeks.length) return;
    anyRendered = true;

    const rows5Weeks = pgRows.filter(row =>
      last5Weeks.includes(String(row.values?.[weekIdx] ?? "").trim())
    );

    // Tentukan Top 5 defect hanya dari WEEK TERBARU
    const latestWeek = last5Weeks[last5Weeks.length - 1];
    const rowsLatestWeek = rows5Weeks.filter(
      row => String(row.values?.[weekIdx] ?? "").trim() === latestWeek
    );
    const totalHandLatest = rowsLatestWeek.reduce(
      (acc, r) => acc + parseBuahCount(r.values?.[handIdx]),
      0
    );

    const rankedDefects = defectCols.map(col => {
      const weightedSumLatest = rowsLatestWeek.reduce((acc, r) => {
        const pct = parseBuahPct(r.values?.[col.idx]);
        const hand = parseBuahCount(r.values?.[handIdx]);
        return acc + (pct * hand);
      }, 0);

      const latestPct = totalHandLatest > 0 ? (weightedSumLatest / totalHandLatest) * 100 : 0;
      return { ...col, latestPct };
    });

    const top5 = rankedDefects
      .sort((a, b) => b.latestPct - a.latestPct)
      .slice(0, 5);

    // Hitung titik per week di 5 week terakhir untuk 5 defect terpilih
    const datasets = top5.map((defect, i) => {
      const series = last5Weeks.map(wk => {
        const wRows = rows5Weeks.filter(r => String(r.values?.[weekIdx] ?? "").trim() === wk);
        const totHandWk = wRows.reduce((acc, r) => acc + parseBuahCount(r.values?.[handIdx]), 0);
        const wSumWk = wRows.reduce((acc, r) => {
          return acc + (parseBuahPct(r.values?.[defect.idx]) * parseBuahCount(r.values?.[handIdx]));
        }, 0);
        return totHandWk > 0 ? Number(((wSumWk / totHandWk) * 100).toFixed(1)) : 0;
      });

      return {
        label: defect.label,
        data: series,
        borderColor: lineColors[i % lineColors.length],
        backgroundColor: lineColors[i % lineColors.length],
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.15,
        fill: false
      };
    });

    buahDefectChartInstances[pgName] = new Chart(canvas, {
      type: "line",
      data: {
        labels: last5Weeks.map(w => w.split("'")[0]),
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom" },
          datalabels: {
            display: true,
            align: "top",
            font: { size: 9, weight: "bold" },
            formatter: v => (v > 0 ? `${v}%` : "")
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: v => `${v}%` },
            grid: { color: "#edf1ee" }
          },
          x: {
            grid: { display: false }
          }
        }
      },
      plugins: [ChartDataLabels]
    });
  });

  if (!anyRendered) {
    grid.style.display = "none";
    emptyMsg?.classList.remove("hidden");
  } else {
    emptyMsg?.classList.add("hidden");
  }
}

function bibitFormValue(id) {
  return document.getElementById(id)?.value ?? "";
}

function clearBibitForm() {
  const ids = ["bPengamat", "bLokasi", "bWeek", "bBulan", "bQty", "bHT", "bBT", "bMT", "bVirus", "bMBug", "bCabut", "bTidakSegar", "bPatah", "bH15", "bH30", "bSehat", "bReject", "bK15", "bK20", "bK25", "bRasioKurang", "bRasioLebih", "bRataTinggi", "bScore", "bGirth", "bRasio"];
  ids.forEach(id => {
    const e = document.getElementById(id);
    if (e) e.value = "";
  });
  if (document.getElementById("bPG")) document.getElementById("bPG").value = "PG1";
  if (document.getElementById("bTahun")) document.getElementById("bTahun").value = new Date().getFullYear();
  if (document.getElementById("bKelas")) document.getElementById("bKelas").value = "K-S";
  if (document.getElementById("bibitEditIndex")) document.getElementById("bibitEditIndex").value = "";
  if (document.getElementById("bibitModalTitle")) document.getElementById("bibitModalTitle").textContent = "Input Manual Pengamatan Bibit";
}

function fillBibitForm(d, i) {
  const map = {
    bPengamat: d.pengamat, bPG: d.pg, bLokasi: d.lokasi, bWeek: d.week, bBulan: d.bulan, bTahun: d.tahun, bQty: d.qty,
    bHT: d.ht, bBT: d.bt, bMT: d.mt, bVirus: d.virus, bMBug: d.mbug, bCabut: d.cabut, bTidakSegar: d.tidakSegar, bPatah: d.patah,
    bH15: d.h15, bH30: d.h30, bSehat: d.sehat, bReject: d.reject, bKelas: d.kelas, bK15: d.k15, bK20: d.k20, bK25: d.k25,
    bRataTinggi: d.rataTinggi, bScore: d.score, bRasioKurang: d.rasioKurang, bRasioLebih: d.rasioLebih, bGirth: d.girth, bRasio: d.rasio
  };
  Object.entries(map).forEach(([id, v]) => {
    const e = document.getElementById(id);
    if (e) e.value = v ?? "";
  });
  if (document.getElementById("bibitEditIndex")) document.getElementById("bibitEditIndex").value = i;
  if (document.getElementById("bibitModalTitle")) document.getElementById("bibitModalTitle").textContent = "Edit Data Pengamatan Bibit";
}

function openBibitModal(i = null) {
  if (!staff()) return openLogin();
  const m = document.getElementById("dataModal");
  if (!m) return;
  if (i === null) clearBibitForm(); else fillBibitForm(getBibit()[i], i);
  m.classList.remove("hidden");
}

function bibitValue(r, i) {
  return r?.values?.[i] ?? "";
}

function renderBibitTableHead() {
  const head = document.getElementById("bibitTableHead");
  if (!head) return;
  const h = getBibitHeaders();
  head.innerHTML = `<tr>${h.map(x => `<th>${esc(x)}</th>`).join("")}<th class="action-col" id="actionHead">Aksi</th></tr>`;
}

function bibitRowsFiltered() {

  const y =
    document.getElementById("yearFilter")?.value || "all";

  const p =
    document.getElementById("regionFilter")?.value || "all";

  const w =
    document.getElementById("bibitWeekFilter")?.value || "all";

  const l =
    document.getElementById("bibitLokasiFilter")?.value || "all";

  const all = getBibit();

  // =========================
  // DATA UNTUK GRAFIK
  // HANYA TAHUN + PG
  // =========================
  const chartRows = all.filter(r =>
    (y === "all" || String(bibitValue(r, 5)) === y) &&
    (p === "all" || String(bibitValue(r, 1)) === p)
  );

  // =========================
  // DATA UNTUK TABEL
  // TAHUN + PG + WEEK + LOKASI
  // =========================
  const rows = chartRows.filter(r =>
    (w === "all" || String(bibitValue(r, 3)) === w) &&
    (l === "all" || String(bibitValue(r, 2)) === l)
  );

  return {
    y,
    p,
    w,
    l,
    all,
    chartRows,
    rows
  };
}

function populateBibitTableFilters() {

  const weekSelect =
    document.getElementById("bibitWeekFilter");

  const lokasiSelect =
    document.getElementById("bibitLokasiFilter");

  if (!weekSelect || !lokasiSelect) return;

  const yearSelect =
    document.getElementById("yearFilter");

  const pgSelect =
    document.getElementById("regionFilter");

  const selectedYear =
    yearSelect?.value || "all";

  const selectedPG =
    pgSelect?.value || "all";

  const selectedWeek =
    weekSelect.value || "all";

  const selectedLokasi =
    lokasiSelect.value || "all";

  const all = getBibit();

  // =====================================================
  // DATA DASAR
  // HANYA TAHUN + PG
  // =====================================================

  const baseRows = all.filter(r => {

    const year = String(
      bibitValue(r, 5) ?? ""
    ).trim();

    const pg = String(
      bibitValue(r, 1) ?? ""
    ).trim();

    return (
      (selectedYear === "all" || year === String(selectedYear)) &&
      (selectedPG === "all" || pg === String(selectedPG))
    );
  });


  // =====================================================
  // ISI FILTER WEEK
  // =====================================================

  const weeks = [
    ...new Set(
      baseRows
        .map(r =>
          String(bibitValue(r, 3) ?? "").trim()
        )
        .filter(Boolean)
    )
  ];

  weeks.sort((a, b) => {

    const na = parseInt(
      a.replace(/\D/g, ""),
      10
    );

    const nb = parseInt(
      b.replace(/\D/g, ""),
      10
    );

    if (Number.isNaN(na)) {
      return a.localeCompare(b);
    }

    if (Number.isNaN(nb)) {
      return a.localeCompare(b);
    }

    return na - nb;
  });


  weekSelect.innerHTML = `
    <option value="all">Semua Week</option>
  `;

  weeks.forEach(week => {

    const option =
      document.createElement("option");

    option.value = week;
    option.textContent = week;

    weekSelect.appendChild(option);
  });


  // Kembalikan pilihan Week jika masih tersedia
  if (weeks.includes(selectedWeek)) {
    weekSelect.value = selectedWeek;
  } else {
    weekSelect.value = "all";
  }


  // =====================================================
// ISI FILTER LOKASI
// MENGIKUTI TAHUN + PG + WEEK
// =====================================================

const lokasiRows = baseRows.filter(r => {

  const week = String(
    bibitValue(r, 3) ?? ""
  ).trim();

  return (
    selectedWeek === "all" ||
    week === String(selectedWeek)
  );
});


const lokasi = [
  ...new Set(
    lokasiRows
      .map(r =>
        String(bibitValue(r, 2) ?? "").trim()
      )
      .filter(Boolean)
  )
];


lokasi.sort((a, b) =>
  a.localeCompare(b, undefined, {
    numeric: true,
    sensitivity: "base"
  })
);


lokasiSelect.innerHTML = `
  <option value="all">Semua Lokasi</option>
`;


lokasi.forEach(item => {

  const option =
    document.createElement("option");

  option.value = item;
  option.textContent = item;

  lokasiSelect.appendChild(option);
});


// Kembalikan pilihan Lokasi jika masih tersedia
if (lokasi.includes(selectedLokasi)) {
  lokasiSelect.value = selectedLokasi;
} else {
  lokasiSelect.value = "all";
}


console.log("🔎 Filter tabel Bibit diperbarui:", {
  tahun: selectedYear,
  pg: selectedPG,
  week: selectedWeek,
  lokasi: lokasi
});
}

let bibitTablePage = 1;
const BIBIT_PAGE_SIZE = 50;

function renderBibit(page = bibitTablePage) {
  const body = document.getElementById("bibitTableBody");
  const pagination = document.getElementById("bibitPagination");
  if (!body) return;

  renderBibitTableHead();

  // Update pilihan Week + Lokasi berdasarkan Tahun + PG
  populateBibitTableFilters();
  const { y, p, all, chartRows, rows } = bibitRowsFiltered();
  const s = staff();

  const recCount = document.getElementById("recordCount");
  if (recCount) recCount.textContent = rows.length.toLocaleString("id-ID");

  if (pagination) {
    pagination.classList.add("table-pagination");
    pagination.innerHTML = "";
  }

  const headers = getBibitHeaders();

  if (!rows.length) {
    bibitTablePage = 1;
    body.innerHTML = `<tr><td colspan="${headers.length + 1}" style="text-align:center;padding:28px;color:#7b8981">Tidak ada data untuk filter yang dipilih.</td></tr>`;
    renderBibitChart(chartRows, y, p);
    return;
  }

  const totalPages = Math.ceil(rows.length / BIBIT_PAGE_SIZE);
  bibitTablePage = Math.min(Math.max(1, Number(page) || 1), totalPages);

  const startIndex = (bibitTablePage - 1) * BIBIT_PAGE_SIZE;
  const endIndex = Math.min(startIndex + BIBIT_PAGE_SIZE, rows.length);
  const pageRows = rows.slice(startIndex, endIndex);

  body.innerHTML = pageRows.map(r => {
    const idx = all.indexOf(r);
    const cells = (r.values || []).map(v => `<td>${esc(formatBibitCell(v))}</td>`).join("");
    return `<tr>${cells}<td class="action-col">${s ? `<button class="icon-btn edit-btn" onclick="openBibitModal(${idx})">✏️ Edit</button><button class="icon-btn delete-btn" onclick="deleteBibit(${idx})">🗑️ Hapus</button>` : "-"}</td></tr>`;
  }).join("");

  if (pagination && totalPages > 1) {
    const info = document.createElement("span");
    info.textContent = `Menampilkan ${startIndex + 1}–${endIndex} dari ${rows.length.toLocaleString("id-ID")} data`;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "btn btn-light";
    prevBtn.textContent = "‹ Sebelumnya";
    prevBtn.disabled = bibitTablePage <= 1;
    prevBtn.addEventListener("click", () => {
      if (bibitTablePage > 1) {
        renderBibit(bibitTablePage - 1);
      }
    });

    const pageInfo = document.createElement("span");
    pageInfo.textContent = `Halaman ${bibitTablePage} dari ${totalPages}`;

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn-light";
    nextBtn.textContent = "Berikutnya ›";
    nextBtn.disabled = bibitTablePage >= totalPages;
    nextBtn.addEventListener("click", () => {
      if (bibitTablePage < totalPages) {
        renderBibit(bibitTablePage + 1);
      }
    });

    pagination.append(info, prevBtn, pageInfo, nextBtn);
  }

  renderBibitChart(chartRows, y, p);
}

function formatBibitCell(v) {
  if (v === null || v === undefined || v === "") return "";
  if (typeof v === "number" && Math.abs(v) <= 1 && v !== 0) return `${(v * 100).toFixed(2).replace(/\.00$/, '')}%`;
  return v;
}

function percentFromRaw(v) {
  if (v === null || v === undefined || v === "") return null;
  if (typeof v === 'number') return Math.abs(v) <= 1 ? v * 100 : v;
  let s = String(v).trim().replace(/%/g, "").replace(/,/g, ".");
  let n = Number(s);
  if (!Number.isFinite(n)) return null;
  return Math.abs(n) <= 1 ? n * 100 : n;
}

function latestBibitWeeks(rows, targetYear, pgName) {
  const yr = rows.filter(r => String(bibitValue(r, 5)) === String(targetYear) && String(bibitValue(r, 1)) === pgName);
  return [...new Set(yr.map(r => Number(bibitValue(r, 3))).filter(Number.isFinite))].sort((a, b) => b - a).slice(0, 5).sort((a, b) => a - b);
}

function averageifsBibit(rows, pg, week, year, colIndex) {
  const vals = rows.filter(r => String(bibitValue(r, 1)) === String(pg) && Number(bibitValue(r, 3)) === Number(week) && Number(bibitValue(r, 5)) === Number(year))
    .map(r => percentFromRaw(bibitValue(r, colIndex)))
    .filter(v => v !== null);
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
}

function buildBibitChartForPG(rows, pgName, targetYear) {
  const weeks = latestBibitWeeks(rows, targetYear, pgName);
  if (!weeks.length) return `<div class="bibit-single-chart"><div class="bibit-single-chart-title">${esc(pgName)}</div><div class="bibit-chart-empty">Belum ada data untuk 5 Week terbaru.</div></div>`;
  
  const cats = [
    { col: 20, label: "<20 (K)", cls: "cat-k" },
    { col: 21, label: "20 s/d 25 (S)", cls: "cat-s" },
    { col: 22, label: "26 s/d 35 (B)", cls: "cat-b" }
  ];
  
  const bars = weeks.map(w => `<div class="bibit-week-group"><div class="bibit-week-bars">${cats.map(c => {
    const v = averageifsBibit(rows, pgName, w, targetYear, c.col);
    return v === null ? `<div class="bibit-bar-slot"></div>` : `<div class="bibit-bar-slot"><div class="bibit-value">${v.toFixed(1)}%</div><div class="bibit-bar ${c.cls}" style="height:${Math.max(0, Math.min(100, v))}%"></div></div>`;
  }).join("")}</div><div class="bibit-week-label">W${w}</div></div>`).join("");
  
  return `<div class="bibit-single-chart"><div class="bibit-single-chart-title">${esc(pgName)}</div><div class="bibit-chart-plot"><div class="bibit-yaxis"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div class="bibit-plot-area"><div class="bibit-gridline g100"></div><div class="bibit-gridline g75"></div><div class="bibit-gridline g50"></div><div class="bibit-gridline g25"></div><div class="bibit-gridline g0"></div><div class="bibit-week-groups">${bars}</div></div></div><div class="bibit-chart-legend"><span><i class="legend-dot cat-k"></i>&lt;20 (K)</span><span><i class="legend-dot cat-s"></i>20 s/d 25 (S)</span><span><i class="legend-dot cat-b"></i>26 s/d 35 (B)</span></div></div>`;
}

function renderBibitChart(rows, year, pg) {
  const area = document.getElementById("bibitChartArea");
  const info = document.getElementById("bibitChartFilterInfo");
  const legend = document.getElementById("bibitChartLegend");
  if (!area) return;
  
  let chartYear = year;

if (chartYear === "all") {
  const ys = rows
    .map(r => Number(bibitValue(r, 5)))
    .filter(v => Number.isFinite(v) && v > 0);

  chartYear = ys.length ? String(Math.max(...ys)) : "all";
}
  if (info) info.textContent = `${chartYear === "all" ? "Semua Tahun" : chartYear} • ${pg === "all" ? "Semua PG" : pg} • 5 Week Terbaru`;
  
  const pgs = pg === "all" ? ["PG1", "PG2", "PG3", "PG4"] : [pg];
  const usable = pgs.filter(x => rows.some(r => String(bibitValue(r, 1)) === x && String(bibitValue(r, 5)) === String(chartYear)));
  
  area.innerHTML = usable.length ? usable.map(x => buildBibitChartForPG(rows, x, chartYear)).join("") : `<div class="chart-empty">Belum ada data untuk filter yang dipilih.</div>`;
  if (legend) legend.innerHTML = '<span>📌 Perhitungan mengikuti AVERAGEIFS pada Excel: PG + Week + Tahun.</span><span>📊 Grafik hanya mengambil 5 Week terbaru.</span>';
}

window.openBibitModal = openBibitModal;
window.deleteBibit = function(i) {
  if (!staff()) return openLogin();
  if (!confirm("Hapus data bibit ini?")) return;
  const d = getBibit();
  d.splice(i, 1);
  saveBibit(d);
  renderBibit();
};

function importBibit(file) {
  if (!staff()) return openLogin();
  if (!file) return;
  if (typeof XLSX === "undefined") {
    alert("Fitur Excel membutuhkan koneksi internet untuk memuat pembaca Excel.");
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const wb = XLSX.read(e.target.result, { type: "array", cellDates: false });
      const sheetName = wb.SheetNames.includes("Rekap per lokasi") ? "Rekap per lokasi" : wb.SheetNames[0];
      if (sheetName !== "Rekap per lokasi") alert(`Sheet "Rekap per lokasi" tidak ditemukan. Website akan membaca sheet pertama: ${sheetName}.`);
      
      const ws = wb.Sheets[sheetName];
      const raw = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "", raw: true });
      if (raw.length < 6) {
        alert("Sheet Rekap per lokasi belum berisi data yang cukup.");
        return;
      }
      
      const maxCols = Math.max(...raw.slice(3).map(r => r.length));
      const headers = [];
      let lastGroup = "";
      for (let c = 3; c < maxCols; c++) {
        const group = String(raw[3]?.[c] ?? "").trim();
        const sub = String(raw[4]?.[c] ?? "").trim();
        if (group) lastGroup = group;
        const label = sub ? (group && group !== sub ? `${lastGroup} - ${sub}` : sub) : (group || `Kolom ${c + 1}`);
        headers.push(label.replace(/\n/g, " ").replace(/\s+/g, " ").trim());
      }
      
      const rows = raw.slice(5).filter(r => r.some(v => String(v ?? "").trim() !== "") && String(r[4] ?? "").trim() !== "").map((r, i) => ({
        id: Date.now() + i,
        values: Array.from({ length: maxCols - 3 }, (_, j) => r[j + 3] ?? "")
      }));
      
      if (!rows.length) {
        alert("Tidak menemukan baris data pada Rekap per lokasi.");
        return;
      }
      saveBibitHeaders(headers);
saveBibit(rows);
renderBibit();
dashboard();

syncBibitToSupabase(rows).then(ok=>{
  if(ok){
    alert(`${rows.length} baris dari sheet Rekap per lokasi berhasil di-upload dan disimpan online.
Grafik Keseragaman dihitung dari kolom X, Y, Z berdasarkan PG + Week + Tahun.`);
  }
});
    } catch (err) {
      console.error(err);
      alert("File belum bisa dibaca. Pastikan file Excel memiliki sheet Rekap per lokasi dan struktur header baris 4-5.");
    }
  };
  reader.readAsArrayBuffer(file);
}

// ===============================
// TAMPILKAN / SEMBUNYIKAN
// TOMBOL UPLOAD DOKUMENTASI BIBIT
// ===============================

function updateBibitDocumentationUploadButton() {

  const uploadBtn =
    document.getElementById(
      "bibitDocumentationUploadBtn"
    );

  if (!uploadBtn) return;

  const isPetugas =
    localStorage.getItem(LOGIN_KEY) === "true";

  uploadBtn.style.display =
    isPetugas ? "inline-flex" : "none";
}

function setupBibit(){
 if(!document.getElementById("bibitTableBody"))return;

 updateBibitDocumentationUploadButton();

 renderBibit();
 loadBibitFromSupabase();
  
  const yf = document.getElementById("yearFilter");
  const rf = document.getElementById("regionFilter");
  const wf = document.getElementById("bibitWeekFilter");
  const lf = document.getElementById("bibitLokasiFilter");

  if (yf) yf.onchange = renderBibit;
  if (rf) rf.onchange = renderBibit;
  if (wf) wf.onchange = renderBibit;
  if (lf) lf.onchange = renderBibit;
  
  const resetBtn = document.getElementById("resetFilters");

  if (resetBtn) {
    resetBtn.onclick = () => {

      if (yf) yf.value = "all";
      if (rf) rf.value = "all";
      if (wf) wf.value = "all";
      if (lf) lf.value = "all";

      renderBibit();
    };
  }
  
  const addBtn = document.getElementById("addDataBtn");
  if (addBtn) addBtn.onclick = () => openBibitModal();
  
  const uploadBtn = document.getElementById("uploadExcelBtn");
  if (uploadBtn) uploadBtn.onclick = () => {
    if (!staff()) return openLogin();
    document.getElementById("excelFileInput")?.click();
  };
  
  const fileInput = document.getElementById("excelFileInput");
  if (fileInput) fileInput.onchange = e => {
    importBibit(e.target.files[0]);
    e.target.value = "";
  };

  // ===============================
// UPLOAD DOKUMENTASI FOTO BIBIT
// ===============================

const bibitDocumentationUploadBtn =
  document.getElementById("bibitDocumentationUploadBtn");

const bibitDocumentationInput =
  document.getElementById("bibitDocumentationInput");

if (
  bibitDocumentationUploadBtn &&
  bibitDocumentationInput
) {

  bibitDocumentationUploadBtn.addEventListener(
    "click",
    () => {

      if (!staff()) {
        openLogin();
        return;
      }

      bibitDocumentationInput.click();
    }
  );

  bibitDocumentationInput.addEventListener(
    "change",
    async (event) => {

      const files = Array.from(
        event.target.files || []
      );

      if (!files.length) return;

      const keterangan = prompt(
        "Masukkan keterangan untuk foto dokumentasi Bibit:"
      );

      if (keterangan === null) {
        bibitDocumentationInput.value = "";
        return;
      }

      if (!keterangan.trim()) {
        alert("Keterangan tidak boleh kosong.");
        bibitDocumentationInput.value = "";
        return;
      }

      let successCount = 0;

      for (const file of files) {

        const publicUrl =
          await uploadBibitDocumentation(file);

        if (!publicUrl) continue;

        const { error } =
          await qcSupabase
            .from("bibit_documentation")
            .insert({
              foto_url: publicUrl,
              keterangan: keterangan.trim()
            });

        if (error) {

          console.error(
            "❌ Gagal menyimpan dokumentasi Bibit:",
            error
          );

          continue;
        }

        successCount++;

      }

      bibitDocumentationInput.value = "";

      if (successCount > 0) {

        alert(
          `✅ ${successCount} foto dokumentasi Bibit berhasil diupload.`
        );

        loadBibitDocumentation();

      } else {

        alert(
          "❌ Tidak ada foto yang berhasil diupload."
        );

      }

    }
  );

}
  
  const f = document.getElementById("bibitForm");
  if (f) {
    f.onsubmit = e => {
      e.preventDefault();
      if (!staff()) return openLogin();
      const d = getBibit();
      const iv = document.getElementById("bibitEditIndex").value;
      const n = normalizeBibitRow({
        id: iv === "" ? Date.now() : d[Number(iv)].id,
        pengamat: bibitFormValue("bPengamat"), pg: bibitFormValue("bPG"), lokasi: bibitFormValue("bLokasi"),
        week: bibitFormValue("bWeek"), bulan: bibitFormValue("bBulan"), tahun: bibitFormValue("bTahun"),
        qty: bibitFormValue("bQty"), ht: bibitFormValue("bHT"), bt: bibitFormValue("bBT"), mt: bibitFormValue("bMT"),
        virus: bibitFormValue("bVirus"), mbug: bibitFormValue("bMBug"), cabut: bibitFormValue("bCabut"),
        tidakSegar: bibitFormValue("bTidakSegar"), patah: bibitFormValue("bPatah"), h15: bibitFormValue("bH15"),
        h30: bibitFormValue("bH30"), sehat: bibitFormValue("bSehat"), reject: bibitFormValue("bReject"),
        kelas: bibitFormValue("bKelas"), k15: bibitFormValue("bK15"), k20: bibitFormValue("bK20"),
        k25: bibitFormValue("bK25"), rataTinggi: bibitFormValue("bRataTinggi"), score: bibitFormValue("bScore"),
        rasioKurang: bibitFormValue("bRasioKurang"), rasioLebih: bibitFormValue("bRasioLebih"),
        girth: bibitFormValue("bGirth"), rasio: bibitFormValue("bRasio")
      });
      if (iv === "") d.unshift(n); else d[Number(iv)] = n;
      saveBibit(d);
      document.getElementById("dataModal")?.classList.add("hidden");
      renderBibit();
      dashboard();
    };
  }
  document.querySelectorAll("[data-close-data]").forEach(e => e.onclick = () => document.getElementById("dataModal")?.classList.add("hidden"));
}

function getAllLatestYears() {
  const years = [];
  ["agronomi", "bud", "propping", "buah"].forEach(k => {
    try {
      const s = localStorage.getItem(DATA_KEY + "_" + k);
      if (s) JSON.parse(s).forEach(r => years.push(Number(r[1]) || 0));
    } catch (e) {}
  });
  getBibit().forEach(r => years.push(Number(bibitValue(r, 5)) || 0));
  return years.filter(Boolean);
}

function latestYear() {
  const y = getAllLatestYears();
  return y.length ? Math.max(...y) : new Date().getFullYear();
}

async function dashboard() {
  const lyr = document.getElementById("latestYear");
  if (!lyr) return;

  // ==========================================
  // AMBIL DATA BIBIT DARI SUPABASE
  // ==========================================

  if (qcSupabase) {
    try {
      const res = await qcSupabase
        .from("bibit_data")
        .select("id,row_data,headers")
        .order("id", { ascending: true });

      if (res.error) throw res.error;

      if (res.data && res.data.length) {

        const rows = res.data.map(x => ({
          id: x.id,
          values: Array.isArray(x.row_data)
            ? x.row_data
            : (x.row_data?.values || [])
        }));

        saveBibit(rows);

        const headers = res.data[0].headers;

        if (Array.isArray(headers) && headers.length) {
          saveBibitHeaders(headers);
        }

      } else {
        localStorage.removeItem(BIBIT_KEY);
      }

    } catch (err) {
      console.error("❌ Gagal mengambil data Bibit Dashboard:", err);
    }
  }

  const y = latestYear();
  lyr.textContent = y;
  
  const lyrBadge = document.getElementById("latestYearBadge");
  if (lyrBadge) lyrBadge.textContent = y;

  const b = getBibit().filter(r => Number(bibitValue(r, 5)) === y);
  const chart = document.getElementById("bibitChart");
  if (chart) {
    if (!b.length) {
      chart.innerHTML = '<div class="chart-empty">Belum ada data Bibit pada tahun terbaru.</div>';
    } else {
      const pgNames = ["PG1", "PG2", "PG3", "PG4"];
      const available = pgNames.filter(pg => b.some(r => String(bibitValue(r, 1)) === pg));
      chart.innerHTML = available.length
        ? available.map(pg => buildBibitChartForPG(b, pg, String(y))).join("")
        : '<div class="chart-empty">Belum ada data keseragaman untuk PG1–PG4 pada tahun terbaru.</div>';
    }
  }
window.renderDashboardPropping = async function () {
  console.log("🔥 FUNGSI DASHBOARD PROPPING TERBACA");
  const container = document.getElementById("dashboardProppingCharts");

  if (!container) return;

  // ==========================================
  // AMBIL DATA PROPPING DARI SUPABASE
  // ==========================================

  const rows = await getProppingFromSupabase();

  console.log(
    "📊 Dashboard Propping:",
    rows.length,
    "data"
  );

  if (!rows.length) {
    container.innerHTML = `
      <div class="chart-empty">
        Belum ada data Propping.
      </div>
    `;

    return;
  }

  // ==========================================
  // MAPPING EXCEL TERBARU
  // ==========================================

  function getPG(row) {
    return String(row.values?.[1] ?? "").trim();
  }

  function getWilayah(row) {
    return String(row.values?.[2] ?? "").trim();
  }

  function getTahun(row) {
    return String(row.values?.[5] ?? "").trim();
  }

  function getBulan(row) {
    return String(row.values?.[6] ?? "").trim();
  }

  function getWeek(row) {
    return String(row.values?.[7] ?? "").trim();
  }

  function getTerproping(row) {

    const n = Number(row.values?.[9]);

    if (!Number.isFinite(n)) {
      return null;
    }

    return n <= 1 ? n * 100 : n;
  }

  // ==========================================
  // TAHUN TERBARU
  // ==========================================

  const years = rows
    .map(row => Number(getTahun(row)))
    .filter(year => Number.isFinite(year) && year > 0);

  if (!years.length) {
    console.warn("⚠️ Tahun Propping tidak ditemukan.");
    return;
  }

  const latestProppingYear = Math.max(...years);

  console.log(
    "📅 Tahun Propping terbaru:",
    latestProppingYear
  );

  // ==========================================
  // DATA HANYA TAHUN TERBARU
  // ==========================================

  const data = rows.filter(row =>
    Number(getTahun(row)) === latestProppingYear
  );

  // ==========================================
  // AVERAGE
  // ==========================================

  function average(values) {

    const valid = values.filter(
      value => Number.isFinite(value)
    );

    if (!valid.length) {
      return null;
    }

    return (
      valid.reduce(
        (sum, value) => sum + value,
        0
      ) / valid.length
    );
  }

  // ==========================================
  // URUTAN BULAN
  // ==========================================

  const monthOrder = {
    jan: 1,
    januari: 1,

    feb: 2,
    februari: 2,

    mar: 3,
    maret: 3,

    apr: 4,
    april: 4,

    may: 5,
    mei: 5,

    jun: 6,
    juni: 6,

    jul: 7,
    juli: 7,

    aug: 8,
    agustus: 8,

    sep: 9,
    september: 9,

    oct: 10,
    oktober: 10,

    nov: 11,
    november: 11,

    dec: 12,
    desember: 12
  };

  function monthNumber(value) {

    const text = String(value)
      .trim()
      .toLowerCase()
      .replace(/[^a-z]/g, "");

    if (monthOrder[text]) {
      return monthOrder[text];
    }

    const found = Object.keys(monthOrder)
      .find(key => text.startsWith(key));

    if (found) {
      return monthOrder[found];
    }

    return 99;
  }

  // ==========================================
  // 5 BULAN TERBARU
  // ==========================================

  const months = [
    ...new Set(
      data
        .map(row => getBulan(row))
        .filter(Boolean)
    )
  ]
    .sort(
      (a, b) =>
        monthNumber(a) - monthNumber(b)
    )
    .slice(-5);

  // ==========================================
  // 5 WEEK TERBARU
  // ==========================================

  function weekNumber(value) {

    const match = String(value)
      .match(/\d+/);

    return match
      ? Number(match[0])
      : 0;
  }

  const weeks = [
    ...new Set(
      data
        .map(row => getWeek(row))
        .filter(Boolean)
    )
  ]
    .sort(
      (a, b) =>
        weekNumber(a) - weekNumber(b)
    )
    .slice(-5);

  // ==========================================
  // PG
  // ==========================================

  const pgs = [
    ...new Set(
      data
        .map(row => getPG(row))
        .filter(Boolean)
    )
  ].sort();

  // ==========================================
  // WILAYAH
  // ==========================================

  const wilayahs = [
    ...new Set(
      data
        .map(row => getWilayah(row))
        .filter(Boolean)
    )
  ].sort();

  // ==========================================
  // RUMUS
  // ==========================================

  function averageAllByMonth(month) {

    return average(
      data
        .filter(row =>
          getBulan(row) === month
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  function averagePGByMonth(pg, month) {

    return average(
      data
        .filter(row =>
          getPG(row) === pg &&
          getBulan(row) === month
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  function averageWilayahByMonth(wilayah, month) {

    return average(
      data
        .filter(row =>
          getWilayah(row) === wilayah &&
          getBulan(row) === month
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  function averageAllByWeek(week) {

    return average(
      data
        .filter(row =>
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  function averagePGByWeek(pg, week) {

    return average(
      data
        .filter(row =>
          getPG(row) === pg &&
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  function averageWilayahByWeek(wilayah, week) {

    return average(
      data
        .filter(row =>
          getWilayah(row) === wilayah &&
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // ==========================================
  // HANCURKAN CHART LAMA KALAU ADA
  // ==========================================

  window.dashboardProppingCharts =
  Array.isArray(window.dashboardProppingCharts)
    ? window.dashboardProppingCharts
    : [];

window.dashboardProppingCharts.forEach(chart => {

  try {

    chart.destroy();

  } catch (e) {}

});

  window.dashboardProppingCharts = [];

  // ==========================================
  // BUAT CHART
  // ==========================================

  function makeChart(canvasId, labels, datasets) {

    const canvas =
      document.getElementById(canvasId);

    if (!canvas) return;

    const chart = new Chart(canvas, {

      type: "bar",

      data: {
        labels,
        datasets
      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {
          mode: "index",
          intersect: false
        },

        scales: {

          y: {
            min: 0,
            max: 120,

            ticks: {
              callback: value =>
                `${value}%`
            }
          }

        },

        plugins: {

          datalabels: {
            display: false
          },

          legend: {
            position: "bottom"
          },

          tooltip: {

            callbacks: {

              label: context => {

                const value =
                  context.raw;

                if (
                  value === null ||
                  value === undefined
                ) {
                  return `${context.dataset.label}: -`;
                }

                return `${context.dataset.label}: ${Number(value).toFixed(1)}%`;
              }

            }

          }

        }

      }

    });

    window.dashboardProppingCharts.push(chart);
  }

  // ==========================================
  // 1. TERPROPPING PG BULANAN
  // ==========================================

  const monthlyPGDatasets =
    pgs.map(pg => ({

      label: pg,

      data: months.map(month =>
        averagePGByMonth(pg, month)
      ),

      borderWidth: 1

    }));

  makeChart(
    "dashboardProppingMonthlyPG",

    months,

    [

      {
        label: "ALL PG",

        data: months.map(month =>
          averageAllByMonth(month)
        ),

        type: "line",

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      },

      ...monthlyPGDatasets,

      {
        label: "Std 95%",

        type: "line",

        data: months.map(() => 95),

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      }

    ]
  );

  // ==========================================
  // 2. TERPROPPING PG WEEKLY
  // ==========================================

  const weeklyPGDatasets =
    pgs.map(pg => ({

      label: pg,

      data: weeks.map(week =>
        averagePGByWeek(pg, week)
      ),

      borderWidth: 1

    }));

  makeChart(
    "dashboardProppingWeeklyPG",

    weeks,

    [

      {
        label: "ALL PG",

        data: weeks.map(week =>
          averageAllByWeek(week)
        ),

        type: "line",

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      },

      ...weeklyPGDatasets,

      {
        label: "Std 95%",

        type: "line",

        data: weeks.map(() => 95),

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      }

    ]
  );

  // ==========================================
  // 3. TERPROPPING WILAYAH BULANAN
  // ==========================================

  const monthlyWilayahDatasets =
    wilayahs.map(wilayah => ({

      label: wilayah,

      data: months.map(month =>
        averageWilayahByMonth(
          wilayah,
          month
        )
      ),

      borderWidth: 1

    }));

  makeChart(
    "dashboardProppingMonthlyWilayah",

    months,

    [

      ...monthlyWilayahDatasets,

      {
        label: "Std 95%",

        type: "line",

        data: months.map(() => 95),

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      }

    ]
  );

  // ==========================================
  // 4. TERPROPPING WILAYAH WEEKLY
  // ==========================================

  const weeklyWilayahDatasets =
    wilayahs.map(wilayah => ({

      label: wilayah,

      data: weeks.map(week =>
        averageWilayahByWeek(
          wilayah,
          week
        )
      ),

      borderWidth: 1

    }));

  makeChart(
    "dashboardProppingWeeklyWilayah",

    weeks,

    [

      ...weeklyWilayahDatasets,

      {
        label: "Std 95%",

        type: "line",

        data: weeks.map(() => 95),

        borderWidth: 3,

        pointRadius: 3,

        fill: false
      }

    ]
  );

  console.log(
    "✅ 4 Grafik Propping Dashboard berhasil dibuat.",
    {
      tahun: latestProppingYear,
      bulan: months,
      week: weeks,
      pg: pgs,
      wilayah: wilayahs
    }
  );
}
  const inSubFolder = location.pathname.toLowerCase().includes("/pages/");
  const basePrefix = inSubFolder ? "" : "pages/";

  const cats = [
    ["bibit", "🌱", "Pengamatan Bibit", b.length],
    ["agronomi", "🌿", "Agronomi", latestGenericCount("agronomi", y)],
    ["bud-injection", "💉", "Bud Injection", latestGenericCount("bud", y)],
    ["propping", "🌴", "Propping", latestGenericCount("propping", y)],
    ["buah-10mg", "🍌", "Buah 10 MG Shooting", latestGenericCount("buah", y)]
  ];

  const summary = document.getElementById("latestSummary");
  if (summary) {
    summary.innerHTML = cats.map(c => `
      <a class="summary-row" href="${basePrefix}${c[0]}.html">
        <span>${c[1]} ${c[2]}</span>
        <strong>${c[3]} data</strong>
      </a>
    `).join("");
  }
}

function latestGenericCount(k, y) {
  try {
    const s = localStorage.getItem(DATA_KEY + "_" + k);
    if (s) return JSON.parse(s).filter(r => Number(r[1]) === y).length;
  } catch (e) {}
  return 0;
}

async function setupAuth() {
  if (!qcSupabase) {
    console.error("Supabase belum terhubung.");
    return;
  }

  // Tombol buka login
  document.querySelectorAll(
    "#loginBtn, #heroLoginBtn, #sidebarLoginBtn"
  ).forEach((el) => {
    el.onclick = openLogin;
  });

  // Tombol logout
  document.querySelectorAll(
    "#logoutBtn, #sidebarLogoutBtn"
  ).forEach((el) => {
    el.onclick = logout;
  });

  // Tombol tutup modal
  document.querySelectorAll("[data-close-login]").forEach((el) => {
    el.onclick = closeLogin;
  });

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.onsubmit = async (e) => {
      e.preventDefault();

      const email = document
      .getElementById("username")
      .value.trim()
      .toLowerCase();

      const password = document
        .getElementById("password")
        .value;

      const errorBox = document.getElementById("loginError");
      const submitButton = loginForm.querySelector(
        'button[type="submit"], button:not([type])'
      );

      if (errorBox) {
        errorBox.textContent = "";
        errorBox.classList.add("hidden");
      }

      if (submitButton) submitButton.disabled = true;

      try {
        const { data, error } =
          await qcSupabase.auth.signInWithPassword({
            email: email,
            password: password
          });

        if (error) throw error;

        // Pastikan akun yang login adalah akun petugas
        if (data.user?.id !== STAFF_UID) {
          await qcSupabase.auth.signOut();

          throw new Error("Akun ini tidak memiliki akses petugas.");
        }

        setStaff(true);
        updateUI();
        closeLogin();
        loginForm.reset();

        renderGeneric();
        renderBibit();
        dashboard();

      } catch (error) {
        console.error("Login gagal:", error);

        if (errorBox) {
          errorBox.textContent =
            "Login gagal. Periksa username dan password.";
          errorBox.classList.remove("hidden");
        }

      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    };
  }

  // Pantau perubahan sesi Supabase
  qcSupabase.auth.onAuthStateChange((_event, session) => {
    const isStaff = session?.user?.id === STAFF_UID;

    setStaff(isStaff);
    updateUI();
  });

  // Periksa sesi saat halaman dibuka
  const { data, error } = await qcSupabase.auth.getSession();

  if (error) {
    console.error("Gagal memeriksa sesi:", error);
  }

  const isStaff = data?.session?.user?.id === STAFF_UID;

  setStaff(isStaff);
  updateUI();
}

function setupSidebar() {
  const s = document.getElementById("sidebar");
  const o = document.getElementById("sidebarOverlay");
  const t = document.getElementById("menuToggle");
  if (!s || !o || !t) return;
  
  const close = () => {
    s.classList.remove("show");
    o.classList.remove("show");
  };
  t.onclick = () => {
    s.classList.toggle("show");
    o.classList.toggle("show");
  };
  o.onclick = close;
  document.querySelectorAll(".nav-link").forEach(a => a.onclick = close);
}


async function getBIFromSupabase() {
  if (!qcSupabase) {
    console.error("Supabase belum tersedia.");
    return [];
  }

  const allRows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await qcSupabase
      .from("bud_injection_data")
      .select("id, row_data, headers")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("Gagal mengambil data BI:", error);
      return [];
    }

    allRows.push(...(data || []));

    if (!data || data.length < pageSize) break;
    from += pageSize;
  }

  const firstWithHeaders = allRows.find(
    row => Array.isArray(row.headers) && row.headers.length
  );

  window.biHeaders = firstWithHeaders?.headers || [];

  return allRows.map(row => ({
    id: row.id,
    values: Array.isArray(row.row_data) ? row.row_data : []
  }));
}


document.addEventListener("DOMContentLoaded", async () => {
  setupSidebar();
  setupCalibrationSidebar();
  setupAuth();
  updateUI();

  if (pageKey() === "bibit") {
    setupBibit();
  } else if (pageKey() === "propping") {
    setupPropping();
  } else if (pageKey() === "agronomi") {
    setupAgronomi();
  } else if (pageKey() === "buah") {
    setupBuah10mg();
  } else if (pageKey() === "bud") {
    setupBI();
  } else if (document.body.dataset.page === "calibration") {
    setupCalibration();
  } else {
    setupGeneric();
  }

  await dashboard();

  if (document.getElementById("dashboardBICharts")) {
    await renderDashboardBICharts();
  }

  if (document.getElementById("dashboardAgronomiChartGrid")) {
    await renderDashboardAgronomi();
  }

  if (document.getElementById("dashboardProppingCharts")) {
    if (typeof window.renderDashboardPropping === "function") {
      await window.renderDashboardPropping();
    }
  }

  // Panggil grafik Buah 10 MG Dashboard
  if (document.getElementById("dashboardBuahChartGrid")) {
    await renderDashboardBuah();
  }
});

async function importPropping(file) {
  if (!file) return;

  // Pastikan hanya Petugas yang bisa upload
  if (localStorage.getItem(LOGIN_KEY) !== "true") {
    alert("Silakan login sebagai Petugas terlebih dahulu.");
    return;
  }

  if (!qcSupabase) {
    alert("Supabase belum terhubung.");
    return;
  }

  try {
    console.log("📥 Membaca file Excel Propping:", file.name);

    // Baca file Excel
    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
      type: "array",
      raw: true,
      cellDates: false
    });

    // Pastikan sheet PROPING tersedia
    const sheetName = workbook.SheetNames.find(
      name => name.trim().toUpperCase() === "PROPING"
    );

    if (!sheetName) {
      alert('Sheet "PROPING" tidak ditemukan di file Excel.');
      return;
    }

    const worksheet = workbook.Sheets[sheetName];

    // Ambil seluruh isi sheet sebagai array
    const allRows = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: "",
      raw: true
    });

    console.log("📊 Total baris Excel:", allRows.length);

    /*
      Struktur Excel:
      Baris 1-4 = bagian atas/template
      Baris 5   = header
      Baris 6+  = data

      Jadi kita mulai dari index 5
      karena JavaScript dimulai dari index 0.
    */
    const dataRows = allRows
      .slice(5)
      .filter(row => {
        // Buang baris yang benar-benar kosong
        return Array.isArray(row) &&
          row.some(cell => String(cell ?? "").trim() !== "");
      });

    if (!dataRows.length) {
      alert("Tidak ada data Propping yang ditemukan mulai baris 6.");
      return;
    }

    console.log("✅ Data Propping yang akan diupload:", dataRows.length);
    console.log("Contoh baris:", dataRows[0]);

    // Konfirmasi sebelum mengganti data lama
    const yakin = confirm(
      `Ditemukan ${dataRows.length} baris data Propping.\n\n` +
      `Data Propping lama di website akan diganti dengan data dari file ini.\n\n` +
      `Lanjutkan upload?`
    );

    if (!yakin) return;

    // Hapus data Propping lama
    console.log("🗑️ Menghapus data Propping lama...");

    const { error: deleteError } = await qcSupabase
      .from("propping_data")
      .delete()
      .not("id", "is", null);

    if (deleteError) {
      console.error("❌ Gagal menghapus data lama:", deleteError);
      alert("Gagal menghapus data Propping lama:\n" + deleteError.message);
      return;
    }

    /*
      Upload bertahap supaya tidak terlalu besar
      dalam satu request.
    */
    const chunkSize = 500;

    for (let i = 0; i < dataRows.length; i += chunkSize) {
      const chunk = dataRows.slice(i, i + chunkSize);

      const payload = chunk.map(row => ({
        row_data: row
      }));

      console.log(
        `📤 Upload ${i + 1} - ${Math.min(
          i + chunk.length,
          dataRows.length
        )} dari ${dataRows.length}`
      );

      const { error: insertError } = await qcSupabase
        .from("propping_data")
        .insert(payload);

      if (insertError) {
        console.error("❌ Gagal upload Propping:", insertError);

        alert(
          "Upload Propping gagal pada bagian data ke-" +
          (i + 1) +
          ".\n\n" +
          insertError.message
        );

        return;
      }
    }

    console.log("🎉 Semua data Propping berhasil diupload.");

    alert(
      `✅ Upload Propping berhasil!\n\n` +
      `${dataRows.length} baris data berhasil disimpan ke Supabase.`
    );

    // Refresh halaman supaya tabel + filter mengambil data terbaru
    location.reload();

  } catch (error) {
    console.error("❌ Error importPropping:", error);

    alert(
      "Terjadi kesalahan saat membaca/upload Excel Propping:\n\n" +
      error.message
    );
  }
}

function updateProppingDocumentationUploadButton() {

  const uploadBtn = document.getElementById(
    "proppingDocumentationUploadBtn"
  );

  if (!uploadBtn) return;

  const isPetugas =
    localStorage.getItem(LOGIN_KEY) === "true";

  uploadBtn.style.display = isPetugas
    ? "inline-flex"
    : "none";
}

async function setupPropping() {
  console.log("✅ setupPropping aktif");
  updateProppingDocumentationUploadButton();

  const rows = await getProppingFromSupabase();

  console.log("📊 Data Propping dari Supabase:", rows.length);
 // ===============================
// UPLOAD DOKUMENTASI FOTO PROPPING
// ===============================

const documentationUploadBtn = document.getElementById(
  "proppingDocumentationUploadBtn"
);

const documentationInput = document.getElementById(
  "proppingDocumentationInput"
);

if (documentationUploadBtn && documentationInput) {

  documentationUploadBtn.addEventListener("click", () => {

    // Hanya Petugas yang boleh upload
    if (localStorage.getItem(LOGIN_KEY) !== "true") {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      return;
    }

    documentationInput.click();
  });


  documentationInput.addEventListener(
    "change",
    async (event) => {

      const files = Array.from(
        event.target.files || []
      );

      if (!files.length) return;


      // ===============================
      // INPUT KETERANGAN
      // ===============================

      const keterangan = prompt(
        "Masukkan keterangan untuk foto dokumentasi:"
      );


      // Kalau Petugas membatalkan
      if (keterangan === null) {

        documentatopionInput.value = "";

        return;
      }


      // Kalau keterangan kosong
      if (!keterangan.trim()) {

        alert(
          "Keterangan tidak boleh kosong."
        );

        documentationInput.value = "";

        return;
      }


      let successCount = 0;


      // ===============================
      // UPLOAD SEMUA FOTO
      // ===============================

      for (const file of files) {

        const publicUrl =
          await uploadProppingDocumentation(file);

        if (!publicUrl) {
          continue;
        }


        // Simpan data dokumentasi
        const { error } = await qcSupabase
          .from("propping_documentation")
          .insert({
            foto_url: publicUrl,
            keterangan: keterangan.trim()
          });


        if (error) {

          console.error(
            "❌ Gagal menyimpan dokumentasi:",
            error
          );

          continue;
        }


        successCount++;

        console.log(
          "✅ Dokumentasi berhasil disimpan:",
          file.name
        );
      }


      // Reset input
      documentationInput.value = "";


      if (successCount > 0) {

        alert(
          `✅ ${successCount} foto dokumentasi berhasil diupload.`
        );

        // Refresh galeri
        loadProppingDocumentation();

      } else {

        alert(
          "❌ Tidak ada foto yang berhasil diupload."
        );

      }

    }
  );
}
// ===============================
// UPLOAD EXCEL PROPPING
// ===============================
const uploadBtn = document.getElementById("uploadExcelBtn");
const excelInput = document.getElementById("excelFileInput");

if (uploadBtn && excelInput) {

  uploadBtn.addEventListener("click", () => {

    // Cek login Petugas
    if (localStorage.getItem(LOGIN_KEY) !== "true") {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      return;
    }

    excelInput.click();
  });

  excelInput.addEventListener("change", async (event) => {

    const file = event.target.files?.[0];

    if (!file) return;

    await importPropping(file);

    // Supaya file yang sama bisa dipilih lagi
    excelInput.value = "";
  });
}
  // Isi filter tabel
  // Isi filter tabel
  updateProppingCascadingFilters(rows);

  // Tampilkan tabel
renderPropping(rows);

// Tampilkan grafik lama
renderProppingCharts(rows);

// Tampilkan grafik Minimum & Average
renderProppingMinAvgCharts(rows);
renderProppingLocationRejectCharts(rows);

  // =========================
  // FILTER GRAFIK
  // =========================

  const yearFilter = document.getElementById("proppingYearFilter");
  const modeFilter = document.getElementById("proppingModeFilter");
  const resetChart = document.getElementById("proppingChartReset");

  yearFilter?.addEventListener("change", () => {

  console.log("📅 TAHUN DIPILIH:", yearFilter.value);

  // Update cascading filter berdasarkan Tahun
  updateProppingCascadingFilters(rows);

  // Grafik lama
  renderProppingCharts(rows);

  // Grafik Minimum & Average
  renderProppingMinAvgCharts(rows);

  renderProppingLocationRejectCharts(rows);

  // Tabel
  renderPropping(rows);

  });

  modeFilter?.addEventListener("change", () => {
    renderProppingCharts(rows);
  });

  resetChart?.addEventListener("click", () => {
    if (yearFilter) yearFilter.value = "all";
    if (modeFilter) modeFilter.value = "all";

    renderProppingCharts(rows);
  });

  // =========================
  // FILTER TABEL
  // =========================

const pgFilter = document.getElementById("proppingPGFilter");
const wilayahFilter = document.getElementById("proppingWilayahFilter");
const lokasiFilter = document.getElementById("proppingLokasiFilter");
const weekFilter = document.getElementById("proppingWeekFilter");
const standardFilter = document.getElementById("proppingStandardFilter");
const resetTable = document.getElementById("proppingTableReset");

[pgFilter, wilayahFilter, lokasiFilter, weekFilter, standardFilter].forEach(select => {

  select?.addEventListener("change", () => {

    // Update pilihan filter berikutnya
    updateProppingCascadingFilters(rows);

    // Tampilkan data tabel
    renderPropping(rows);

  });

});

  resetTable?.addEventListener("click", () => {

  if (pgFilter) pgFilter.value = "all";
  if (wilayahFilter) wilayahFilter.value = "all";
  if (lokasiFilter) lokasiFilter.value = "all";
  if (weekFilter) weekFilter.value = "all";
  if (standardFilter) standardFilter.value = "all";

  updateProppingCascadingFilters(rows);

  renderPropping(rows);
  });
  // ===============================
// SEARCH DOKUMENTASI PROPPING
// ===============================

const documentationSearch =
  document.getElementById(
    "proppingDocumentationSearch"
  );

if (documentationSearch) {

  documentationSearch.addEventListener(
    "input",
    () => {

      loadProppingDocumentation(
        documentationSearch.value
      );

    }
  );
}


// ===============================
// LOAD DOKUMENTASI AWAL
// ===============================

loadProppingDocumentation();
}

async function uploadProppingDocumentation(file) {
  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return null;
  }

  if (!file) return null;

  try {
    console.log("📷 Upload dokumentasi:", file.name);

    const extension = file.name.split(".").pop();
    const fileName = `propping_${Date.now()}_${Math.random()
      .toString(36)
      .substring(2, 8)}.${extension}`;

    const filePath = `propping/${fileName}`;

    const { error: uploadError } = await qcSupabase.storage
      .from("qc-documentation")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false
      });

    if (uploadError) {
      console.error("❌ Gagal upload foto:", uploadError);
      alert("Gagal upload foto: " + uploadError.message);
      return null;
    }

    const { data } = qcSupabase.storage
      .from("qc-documentation")
      .getPublicUrl(filePath);

    const publicUrl = data?.publicUrl;

    if (!publicUrl) {
      alert("Foto berhasil diupload, tetapi URL foto tidak ditemukan.");
      return null;
    }

    console.log("✅ Foto berhasil diupload:", publicUrl);

    return publicUrl;

  } catch (error) {
    console.error("❌ Error upload dokumentasi:", error);
    alert("Terjadi kesalahan saat upload foto.");
    return null;
  }
}

// ===============================
// UPLOAD DOKUMENTASI BIBIT
// ===============================

async function uploadBibitDocumentation(file) {

  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return null;
  }

  if (!file) return null;

  try {

    console.log(
      "📷 Upload dokumentasi Bibit:",
      file.name
    );

    const extension =
      file.name.split(".").pop();

    const fileName =
      `bibit_${Date.now()}_${Math.random()
        .toString(36)
        .substring(2, 8)}.${extension}`;

    // Folder khusus Bibit
    const filePath =
      `bibit/${fileName}`;

    const { error: uploadError } =
      await qcSupabase.storage
        .from("qc-documentation")
        .upload(
          filePath,
          file,
          {
            cacheControl: "3600",
            upsert: false
          }
        );

    if (uploadError) {

      console.error(
        "❌ Gagal upload foto Bibit:",
        uploadError
      );

      alert(
        "Gagal upload foto: " +
        uploadError.message
      );

      return null;
    }

    const { data } =
      qcSupabase.storage
        .from("qc-documentation")
        .getPublicUrl(filePath);

    const publicUrl =
      data?.publicUrl;

    if (!publicUrl) {

      alert(
        "Foto berhasil diupload, tetapi URL foto tidak ditemukan."
      );

      return null;
    }

    console.log(
      "✅ Foto Bibit berhasil diupload:",
      publicUrl
    );

    return publicUrl;

  } catch (error) {

    console.error(
      "❌ Error upload dokumentasi Bibit:",
      error
    );

    alert(
      "Terjadi kesalahan saat upload foto."
    );

    return null;
  }
}


async function uploadAgronomiDocumentation(file) {
  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return null;
  }

  if (!file) return null;

  try {
    const extension = file.name.split(".").pop();

    const fileName =
      `agronomi_${Date.now()}_${Math.random()
        .toString(36)
        .substring(2, 8)}.${extension}`;

    const filePath = `agronomi/${fileName}`;

    const { error: uploadError } = await qcSupabase.storage
      .from("qc-documentation")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false
      });

    if (uploadError) {
      console.error("Gagal upload foto Agronomi:", uploadError);
      alert("Gagal upload foto: " + uploadError.message);
      return null;
    }

    const { data } = qcSupabase.storage
      .from("qc-documentation")
      .getPublicUrl(filePath);

    return data?.publicUrl || null;

  } catch (error) {
    console.error("Error upload dokumentasi Agronomi:", error);
    alert("Terjadi kesalahan saat upload foto.");
    return null;
  }
}


async function loadAgronomiDocumentation(searchText = "") {
  const grid = document.getElementById("agronomiDocumentationGrid");
  const info = document.getElementById("agronomiDocumentationInfo");

  if (!grid) return;

  if (!qcSupabase) {
    grid.innerHTML = `
      <div class="documentation-empty">
        Supabase belum tersedia.
      </div>`;
    return;
  }

  grid.innerHTML = `
    <div class="documentation-empty">
      Memuat dokumentasi...
    </div>`;

  try {
    const keyword = String(searchText || "").trim();

    let query = qcSupabase
      .from("agronomi_documentation")
      .select("id,foto_url,keterangan,created_at")
      .order("created_at", { ascending: false });

    if (keyword) {
      query = query.ilike("keterangan", `%${keyword}%`);
    } else {
      query = query.limit(5);
    }

    const { data, error } = await query;

    if (error) throw error;

    if (!data || data.length === 0) {
      grid.innerHTML = `
        <div class="documentation-empty">
          ${keyword
            ? "Dokumentasi tidak ditemukan."
            : "Belum ada dokumentasi foto."}
        </div>`;

      if (info) info.textContent = "Belum ada hasil dokumentasi.";
      return;
    }

    if (info) {
      info.textContent = keyword
        ? `${data.length} dokumentasi ditemukan.`
        : `Menampilkan ${data.length} dokumentasi terbaru.`;
    }

    const isPetugas = staff();

    grid.innerHTML = data.map(item => {
      const tanggal = item.created_at
        ? new Date(item.created_at).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric"
          })
        : "";

      return `
        <div class="documentation-card">
          <img
            src="${esc(item.foto_url)}"
            alt="Dokumentasi Agronomi"
            loading="lazy"
          >

          <div class="documentation-card-body">
            <p>${esc(item.keterangan || "Dokumentasi kegiatan Agronomi")}</p>
            <small>${esc(tanggal)}</small>

            
          ${isPetugas ? `
            <button
              type="button"
              class="documentation-delete-btn"
              data-id="${Number(item.id)}"
              data-foto-url="${esc(item.foto_url)}">
              🗑️ Hapus
            </button>
          ` : ""}

          </div>
        </div>`;
    }).join("");

    
    grid.querySelectorAll(".documentation-delete-btn").forEach(button => {
      button.addEventListener("click", async () => {
        const id = Number(button.dataset.id);
        const fotoUrl = button.dataset.fotoUrl;

        if (!Number.isFinite(id) || !fotoUrl) {
          alert("Data foto tidak valid.");
          return;
        }

        await deleteAgronomiDocumentation(id, fotoUrl);
      });
    });


  } catch (error) {
    console.error("Gagal memuat dokumentasi Agronomi:", error);

    grid.innerHTML = `
      <div class="documentation-empty">
        Gagal memuat dokumentasi Agronomi.
      </div>`;
  }
}


async function deleteAgronomiDocumentation(id, fotoUrl) {
  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return;
  }

  if (!staff()) {
    alert("Hanya Petugas yang dapat menghapus dokumentasi.");
    return;
  }

  if (!confirm("Yakin ingin menghapus dokumentasi Agronomi ini?")) {
    return;
  }

  try {
    const marker =
      "/storage/v1/object/public/qc-documentation/";

    const markerIndex = fotoUrl.indexOf(marker);

    if (markerIndex === -1) {
      alert("Path foto tidak dapat ditemukan.");
      return;
    }

    const filePath = decodeURIComponent(
      fotoUrl.substring(markerIndex + marker.length)
    );

    const { error: storageError } = await qcSupabase.storage
      .from("qc-documentation")
      .remove([filePath]);

    if (storageError) throw storageError;

    const { error: dbError } = await qcSupabase
      .from("agronomi_documentation")
      .delete()
      .eq("id", id);

    if (dbError) throw dbError;

    alert("Dokumentasi Agronomi berhasil dihapus.");

    const searchInput = document.getElementById(
      "agronomiDocumentationSearch"
    );

    await loadAgronomiDocumentation(searchInput?.value || "");

  } catch (error) {
    console.error("Gagal menghapus dokumentasi Agronomi:", error);
    alert("Gagal menghapus dokumentasi: " + error.message);
  }
}


async function uploadBuahDocumentation(file) {
  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return null;
  }

  if (!file) return null;

  try {
    const extension = file.name.split(".").pop();
    const fileName = `buah_${Date.now()}_${Math.random()
      .toString(36)
      .substring(2, 8)}.${extension}`;
    const filePath = `buah/${fileName}`;

    const { error: uploadError } = await qcSupabase.storage
      .from("qc-documentation")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false
      });

    if (uploadError) {
      console.error("Gagal upload foto Buah:", uploadError);
      alert("Gagal upload foto: " + uploadError.message);
      return null;
    }

    const { data } = qcSupabase.storage
      .from("qc-documentation")
      .getPublicUrl(filePath);

    return data?.publicUrl || null;
  } catch (error) {
    console.error("Error upload dokumentasi Buah:", error);
    alert("Terjadi kesalahan saat upload foto.");
    return null;
  }
}


async function loadBuahDocumentation(searchText = "") {
  const grid = document.getElementById("buahDocumentationGrid");
  const info = document.getElementById("buahDocumentationInfo");

  if (!grid) return;

  if (!qcSupabase) {
    grid.innerHTML = `
      <div class="documentation-empty">
        Supabase belum tersedia.
      </div>`;
    return;
  }

  grid.innerHTML = `
    <div class="documentation-empty">
      Memuat dokumentasi...
    </div>`;

  try {
    const keyword = String(searchText || "").trim();

    let query = qcSupabase
      .from("buah_documentation")
      .select("id,foto_url,keterangan,created_at")
      .order("created_at", { ascending: false });

    if (keyword) {
      query = query.ilike("keterangan", `%${keyword}%`);
    } else {
      query = query.limit(5);
    }

    const { data, error } = await query;

    if (error) throw error;

    if (!data || data.length === 0) {
      grid.innerHTML = `
        <div class="documentation-empty">
          ${keyword
            ? "Dokumentasi tidak ditemukan."
            : "Belum ada dokumentasi foto."}
        </div>`;

      if (info) info.textContent = "Belum ada hasil dokumentasi.";
      return;
    }

    if (info) {
      info.textContent = keyword
        ? `${data.length} dokumentasi ditemukan.`
        : `Menampilkan ${data.length} dokumentasi terbaru.`;
    }

    const isPetugas = staff();

    grid.innerHTML = data.map(item => {
      const tanggal = item.created_at
        ? new Date(item.created_at).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric"
          })
        : "";

      return `
        <div class="documentation-card">
          <img
            src="${esc(item.foto_url)}"
            alt="Dokumentasi Buah"
            loading="lazy"
          >

          <div class="documentation-card-body">
            <p>${esc(item.keterangan || "Dokumentasi kegiatan Buah")}</p>
            <small>${esc(tanggal)}</small>

            ${isPetugas ? `
              <button
                type="button"
                class="documentation-delete-btn"
                data-id="${Number(item.id)}"
                data-foto-url="${esc(item.foto_url)}">
                🗑️ Hapus
              </button>
            ` : ""}
          </div>
        </div>`;
    }).join("");

    grid.querySelectorAll(".documentation-delete-btn").forEach(button => {
      button.addEventListener("click", async () => {
        const id = Number(button.dataset.id);
        const fotoUrl = button.dataset.fotoUrl;

        if (!Number.isFinite(id) || !fotoUrl) {
          alert("Data foto tidak valid.");
          return;
        }

        await deleteBuahDocumentation(id, fotoUrl);
      });
    });

  } catch (error) {
    console.error("Gagal memuat dokumentasi Buah:", error);

    grid.innerHTML = `
      <div class="documentation-empty">
        Gagal memuat dokumentasi Buah.
      </div>`;
  }
}


async function deleteBuahDocumentation(id, fotoUrl) {
  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return;
  }

  if (!staff()) {
    alert("Hanya Petugas yang dapat menghapus dokumentasi.");
    return;
  }

  if (!confirm("Yakin ingin menghapus dokumentasi Buah ini?")) {
    return;
  }

  try {
    const marker =
      "/storage/v1/object/public/qc-documentation/";

    const markerIndex = fotoUrl.indexOf(marker);

    if (markerIndex === -1) {
      alert("Path foto tidak dapat ditemukan.");
      return;
    }

    const filePath = decodeURIComponent(
      fotoUrl.substring(markerIndex + marker.length)
    );

    const { error: storageError } = await qcSupabase.storage
      .from("qc-documentation")
      .remove([filePath]);

    if (storageError) throw storageError;

    const { error: dbError } = await qcSupabase
      .from("buah_documentation")
      .delete()
      .eq("id", id);

    if (dbError) throw dbError;

    alert("Dokumentasi Buah berhasil dihapus.");

    const searchInput = document.getElementById(
      "buahDocumentationSearch"
    );

    await loadBuahDocumentation(searchInput?.value || "");

  } catch (error) {
    console.error("Gagal menghapus dokumentasi Buah:", error);
    alert("Gagal menghapus dokumentasi: " + error.message);
  }
}

// ===============================
// LOAD DOKUMENTASI BIBIT
// ===============================

async function loadBibitDocumentation(searchText = "") {

  const grid =
    document.getElementById("bibitDocumentationGrid");

  const info =
    document.getElementById("bibitDocumentationInfo");

  if (!grid) return;

  if (!qcSupabase) {
    grid.innerHTML = `
      <div class="documentation-empty">
        Supabase belum tersedia.
      </div>
    `;
    return;
  }

  grid.innerHTML = `
    <div class="documentation-empty">
      Memuat dokumentasi...
    </div>
  `;

  try {

    const keyword =
      String(searchText || "").trim().toLowerCase();

    let query = qcSupabase
      .from("bibit_documentation")
      .select("id,foto_url,keterangan,created_at")
      .order("created_at", {
        ascending: false
      });

    // Kalau sedang mencari → cari ke semua dokumentasi
    if (keyword) {

      query = query.ilike(
        "keterangan",
        `%${keyword}%`
      );

    } else {

      // Tampilan awal hanya 5 dokumentasi terbaru
      query = query.limit(5);

    }

    const { data, error } = await query;

    if (error) {

      console.error(
        "❌ Gagal mengambil dokumentasi Bibit:",
        error
      );

      grid.innerHTML = `
        <div class="documentation-empty">
          Gagal mengambil dokumentasi.
        </div>
      `;

      return;
    }

    if (!data || data.length === 0) {

      grid.innerHTML = `
        <div class="documentation-empty">
          ${
            keyword
              ? "Dokumentasi dengan keterangan tersebut tidak ditemukan."
              : "Belum ada dokumentasi foto."
          }
        </div>
      `;

      if (info) {
        info.textContent =
          keyword
            ? "Tidak ada hasil pencarian."
            : "Belum ada dokumentasi.";
      }

      return;
    }

    if (info) {

      info.textContent =
        keyword
          ? `${data.length} dokumentasi ditemukan untuk "${searchText}".`
          : `Menampilkan ${data.length} dokumentasi terbaru.`;

    }

    const isPetugas =
      staff();

    grid.innerHTML = data.map(item => {

      const tanggal =
        item.created_at
          ? new Date(
              item.created_at
            ).toLocaleDateString(
              "id-ID",
              {
                day: "2-digit",
                month: "long",
                year: "numeric"
              }
            )
          : "";

      return `
        <div class="documentation-card">

          <img
            src="${esc(item.foto_url)}"
            alt="Dokumentasi Bibit"
            loading="lazy"
          >

          <div class="documentation-card-body">

            <p>
              ${esc(
                item.keterangan ||
                "Dokumentasi kegiatan Bibit"
              )}
            </p>

            <small>
              ${esc(tanggal)}
            </small>

            ${
              isPetugas
                ? `
                  <button
                    type="button"
                    class="documentation-delete-btn"
                    onclick="deleteBibitDocumentation(
                      ${Number(item.id)},
                      '${esc(item.foto_url)}'
                    )">
                    🗑️ Hapus
                  </button>
                `
                : ""
            }

            </div>

        </div>
      `;

    }).join("");

  } catch (error) {

    console.error(
      "❌ Error dokumentasi Bibit:",
      error
    );

    grid.innerHTML = `
      <div class="documentation-empty">
        Terjadi kesalahan saat memuat dokumentasi.
      </div>
    `;

  }

}

// ===============================
// HAPUS DOKUMENTASI BIBIT
// ===============================

async function deleteBibitDocumentation(id, fotoUrl) {

  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return;
  }

  if (!staff()) {
    alert("Hanya Petugas yang dapat menghapus dokumentasi.");
    return;
  }

  const yakin = confirm(
    "Yakin ingin menghapus dokumentasi Bibit ini?"
  );

  if (!yakin) return;

  try {

    const marker =
      "/storage/v1/object/public/qc-documentation/";

    const markerIndex =
      fotoUrl.indexOf(marker);

    if (markerIndex === -1) {

      alert(
        "Path foto tidak dapat ditemukan."
      );

      return;
    }

    const filePath =
      decodeURIComponent(
        fotoUrl.substring(
          markerIndex + marker.length
        )
      );

    console.log(
      "🗑️ File Bibit yang dihapus:",
      filePath
    );

    // ===============================
    // HAPUS FOTO DARI STORAGE
    // ===============================

    const { error: storageError } =
      await qcSupabase.storage
        .from("qc-documentation")
        .remove([filePath]);

    if (storageError) {

      console.error(
        "❌ Gagal menghapus foto:",
        storageError
      );

      alert(
        "Gagal menghapus foto dari Storage: " +
        storageError.message
      );

      return;
    }

    // ===============================
    // HAPUS DATA DARI DATABASE
    // ===============================

    const { error: dbError } =
      await qcSupabase
        .from("bibit_documentation")
        .delete()
        .eq("id", id);

    if (dbError) {

      console.error(
        "❌ Gagal menghapus data dokumentasi:",
        dbError
      );

      alert(
        "Foto berhasil dihapus dari Storage, tetapi data dokumentasi gagal dihapus."
      );

      return;
    }

    console.log(
      "✅ Dokumentasi Bibit berhasil dihapus."
    );

    alert(
      "✅ Dokumentasi Bibit berhasil dihapus."
    );

    // ===============================
    // REFRESH GALERI
    // ===============================

    const searchInput =
      document.getElementById(
        "bibitDocumentationSearch"
      );

    loadBibitDocumentation(
      searchInput?.value || ""
    );

  } catch (error) {

    console.error(
      "❌ Error menghapus dokumentasi Bibit:",
      error
    );

    alert(
      "Terjadi kesalahan saat menghapus dokumentasi."
    );

  }
}

async function loadProppingDocumentation(searchText = "") {

  const grid = document.getElementById(
    "proppingDocumentationGrid"
  );

  const info = document.getElementById(
    "proppingDocumentationInfo"
  );

  if (!grid) return;

  if (!qcSupabase) {
    grid.innerHTML = `
      <div class="documentation-empty">
        Supabase belum tersedia.
      </div>
    `;
    return;
  }

  grid.innerHTML = `
    <div class="documentation-empty">
      Memuat dokumentasi...
    </div>
  `;

  try {

    const keyword = String(searchText || "")
      .trim()
      .toLowerCase();

    let query = qcSupabase
      .from("propping_documentation")
      .select("id,foto_url,keterangan,created_at")
      .order("created_at", {
        ascending: false
      });

    // ===============================
    // SEARCH
    // ===============================

    if (keyword) {

      // Search semua dokumentasi
      query = query.ilike(
        "keterangan",
        `%${keyword}%`
      );

    } else {

      // Tampilan awal hanya 5 foto terbaru
      query = query.limit(5);

    }

    const { data, error } = await query;

    if (error) {

      console.error(
        "❌ Gagal mengambil dokumentasi:",
        error
      );

      grid.innerHTML = `
        <div class="documentation-empty">
          Gagal mengambil dokumentasi.
        </div>
      `;

      return;
    }

    // ===============================
    // DATA KOSONG
    // ===============================

    if (!data || data.length === 0) {

      grid.innerHTML = `
        <div class="documentation-empty">
          ${
            keyword
              ? "Dokumentasi dengan keterangan tersebut tidak ditemukan."
              : "Belum ada dokumentasi foto."
          }
        </div>
      `;

      if (info) {

        info.textContent = keyword
          ? "Tidak ada hasil pencarian."
          : "Belum ada dokumentasi.";

      }

      return;
    }

    // ===============================
    // INFO
    // ===============================

    if (info) {

      info.textContent = keyword
        ? `${data.length} dokumentasi ditemukan untuk "${searchText}".`
        : `Menampilkan ${data.length} dokumentasi terbaru.`;

    }

    // ===============================
    // TAMPILKAN FOTO
    // ===============================

    grid.innerHTML = data.map(item => {

      const tanggal = item.created_at
        ? new Date(item.created_at).toLocaleDateString(
            "id-ID",
            {
              day: "2-digit",
              month: "long",
              year: "numeric"
            }
          )
        : "";

      const isPetugas =
        localStorage.getItem(LOGIN_KEY) === "true";

      return `
        <div class="documentation-card">

          <img
            src="${esc(item.foto_url)}"
            alt="Dokumentasi Propping"
            loading="lazy"
          >

          <div class="documentation-card-body">

            <p>
              ${esc(
                item.keterangan ||
                "Dokumentasi kegiatan Propping"
              )}
            </p>

            <small>
              ${esc(tanggal)}
            </small>

            ${
              isPetugas
                ? `
                  <button
                    type="button"
                    class="documentation-delete-btn"
                    onclick="deleteProppingDocumentation(
                      ${Number(item.id)},
                      '${esc(item.foto_url)}'
                    )">
                    🗑️ Hapus
                  </button>
                `
                : ""
            }

          </div>

        </div>
      `;

    }).join("");

  } catch (error) {

    console.error(
      "❌ Error dokumentasi Propping:",
      error
    );

    grid.innerHTML = `
      <div class="documentation-empty">
        Terjadi kesalahan saat memuat dokumentasi.
      </div>
    `;
  }
}

async function deleteProppingDocumentation(id, fotoUrl) {

  // ===============================
  // CEK SUPABASE
  // ===============================

  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return;
  }

  // ===============================
  // CEK PETUGAS
  // ===============================

  if (localStorage.getItem(LOGIN_KEY) !== "true") {
    alert("Hanya Petugas yang dapat menghapus dokumentasi.");
    return;
  }

  // ===============================
  // KONFIRMASI
  // ===============================

  const yakin = confirm(
    "Yakin ingin menghapus dokumentasi ini?"
  );

  if (!yakin) return;

  try {

    // ===============================
    // AMBIL PATH FILE DARI URL
    // ===============================

    const marker =
      "/storage/v1/object/public/qc-documentation/";

    const markerIndex =
      fotoUrl.indexOf(marker);

    if (markerIndex === -1) {

      alert(
        "Path foto tidak dapat ditemukan."
      );

      return;
    }

    const filePath =
      decodeURIComponent(
        fotoUrl.substring(
          markerIndex + marker.length
        )
      );

    console.log(
      "🗑️ File yang dihapus:",
      filePath
    );

    // ===============================
    // HAPUS FOTO DARI STORAGE
    // ===============================

    const { error: storageError } =
      await qcSupabase.storage
        .from("qc-documentation")
        .remove([filePath]);

    if (storageError) {

      console.error(
        "❌ Gagal menghapus foto:",
        storageError
      );

      alert(
        "Gagal menghapus foto dari Storage: " +
        storageError.message
      );

      return;
    }

    // ===============================
    // HAPUS DATA DARI TABLE
    // ===============================

    const { error: dbError } =
      await qcSupabase
        .from("propping_documentation")
        .delete()
        .eq("id", id);

    if (dbError) {

      console.error(
        "❌ Gagal menghapus data:",
        dbError
      );

      alert(
        "Foto berhasil dihapus dari Storage, " +
        "tetapi data dokumentasi gagal dihapus."
      );

      return;
    }

    // ===============================
    // BERHASIL
    // ===============================

    console.log(
      "✅ Dokumentasi berhasil dihapus."
    );

    alert(
      "✅ Dokumentasi berhasil dihapus."
    );

    // ===============================
    // REFRESH GALERI
    // ===============================

    const searchInput =
      document.getElementById(
        "proppingDocumentationSearch"
      );

    loadProppingDocumentation(
      searchInput?.value || ""
    );

  } catch (error) {

    console.error(
      "❌ Error menghapus dokumentasi:",
      error
    );

    alert(
      "Terjadi kesalahan saat menghapus dokumentasi."
    );
  }
}
// =====================================================
// AMBIL DATA PROPPING DARI SUPABASE
// =====================================================

async function getProppingFromSupabase() {
  if (!qcSupabase) {
    console.error("❌ Supabase belum tersedia.");
    return [];
  }

  const allRows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await qcSupabase
      .from("propping_data")
      .select("id,row_data")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("❌ Gagal mengambil data Propping:", error);
      return [];
    }

    allRows.push(...(data || []));

    console.log(
      `📥 Mengambil data Propping ${from + 1} - ${from + (data?.length || 0)}`
    );

    if (!data || data.length < pageSize) {
      break;
    }

    from += pageSize;
  }

  console.log(`📊 TOTAL DATA PROPPING DARI SUPABASE: ${allRows.length}`);

  return allRows.map(row => ({
    id: row.id,
    values: Array.isArray(row.row_data)
      ? row.row_data
      : []
  }));
}

// =====================================================
// GRAFIK MINIMUM & AVERAGE TERPROPPING
// =====================================================

window.proppingMinAvgCharts =
  window.proppingMinAvgCharts || {};

function renderProppingMinAvgCharts(rows) {

  console.log("📊 Render Minimum & Average Propping");

  if (!Array.isArray(rows)) {
    console.warn("⚠️ Data Propping tidak tersedia.");
    return;
  }

  // ===============================
  // AMBIL TAHUN YANG DIPILIH
  // ===============================

  const yearFilter =
    document.getElementById("proppingYearFilter");

  const selectedYear =
    yearFilter?.value || "all";

  // ===============================
  // FILTER TAHUN
  // ===============================

  let yearRows = rows;

  if (selectedYear !== "all") {

    yearRows = rows.filter(row => {

      const v = row.values || [];

      const year =
        String(v[5] ?? "").trim();

      return year === String(selectedYear);

    });
  }
  

  if (!yearRows.length) {

  console.warn(
    "⚠️ Tidak ada data Propping untuk tahun:",
    selectedYear
  );

  // Hapus chart lama
  Object.keys(window.proppingMinAvgCharts).forEach(pg => {

    if (window.proppingMinAvgCharts[pg]) {

      try {
        window.proppingMinAvgCharts[pg].destroy();
      } catch (error) {
        console.warn(
          "⚠️ Gagal menghapus chart lama:",
          error
        );
      }

      window.proppingMinAvgCharts[pg] = null;
    }

  });

  // Tampilkan pesan
  const emptyMessage =
    document.getElementById("proppingMinAvgEmpty");

  if (emptyMessage) {
    emptyMessage.style.display = "flex";
  }

  // Sembunyikan semua PG
  const chartGrid =
    document.querySelector(".propping-minavg-grid");

  if (chartGrid) {
    chartGrid.style.display = "none";
  }

  return;
}


// ===============================
// ADA DATA → TAMPILKAN KEMBALI GRAFIK
// ===============================

const emptyMessage =
  document.getElementById("proppingMinAvgEmpty");

if (emptyMessage) {
  emptyMessage.style.display = "none";
}

const chartGrid =
  document.querySelector(".propping-minavg-grid");

if (chartGrid) {
  chartGrid.style.display = "grid";
}

  // ===============================
  // CARI SEMUA WEEK
  // ===============================

  const weeks = [
    ...new Set(
      yearRows
        .map(row => {

          const v = row.values || [];

          return String(v[7] ?? "").trim();

        })
        .filter(Boolean)
    )
  ];

  // ===============================
  // URUTKAN WEEK
  // ===============================

  weeks.sort((a, b) => {

    const na =
      parseInt(String(a).replace(/\D/g, ""), 10);

    const nb =
      parseInt(String(b).replace(/\D/g, ""), 10);

    if (Number.isNaN(na)) {
      return String(a).localeCompare(String(b));
    }

    if (Number.isNaN(nb)) {
      return String(a).localeCompare(String(b));
    }

    return na - nb;
  });

  // ===============================
  // AMBIL 5 WEEK TERAKHIR
  // ===============================

  const latestWeeks =
    weeks.slice(-5);

  console.log(
    "📅 5 Week terakhir:",
    latestWeeks
  );

  // ===============================
  // PG
  // ===============================

  const pgs = [
    "PG1",
    "PG2",
    "PG3",
    "PG4"
  ];

  pgs.forEach(pg => {

    const labels = [];
    const averageData = [];
    const minimumData = [];

    // =============================
    // HITUNG SETIAP WEEK
    // =============================

    latestWeeks.forEach(week => {

      const matchedRows =
        yearRows.filter(row => {

          const v =
            row.values || [];

          const rowPG =
            String(v[1] ?? "").trim();

          const rowWeek =
            String(v[7] ?? "").trim();

          return (
            rowPG === pg &&
            rowWeek === week
          );

        });

      // ===========================
      // AMBIL TERPROPING
      // KOLOM J = INDEX 9
      // ===========================

      const values =
        matchedRows
          .map(row => {

            const v =
              row.values || [];

            const value =
              Number(v[9]);

            return Number.isFinite(value)
              ? value
              : null;

          })
          .filter(
            value => value !== null
          );

      labels.push(
        `Week ${week}`
      );

      // Tidak ada data
      if (!values.length) {

        averageData.push(null);
        minimumData.push(null);

        return;
      }

      // ===========================
      // AVERAGE
      // ===========================

      const average =
        values.reduce(
          (sum, value) =>
            sum + value,
          0
        ) / values.length;

      // ===========================
      // MINIMUM
      // ===========================

      const minimum =
        Math.min(...values);

      // Excel menyimpan persen
      // sebagai decimal.
      // Contoh:
      // 0.95 = 95%
      //
      // Chart menggunakan:
      // 95 bukan 0.95

      averageData.push(
        average * 100
      );

      minimumData.push(
        minimum * 100
      );

    });

    // =============================
    // CARI CANVAS
    // =============================

    const canvas =
      document.getElementById(
        `proppingMinAvg${pg}`
      );

    if (!canvas) {

      console.warn(
        `⚠️ Canvas ${pg} tidak ditemukan`
      );

      return;
    }

    // =============================
    // HAPUS CHART LAMA
    // =============================

    if (
      window.proppingMinAvgCharts[pg]
    ) {

      try {

        window.proppingMinAvgCharts[pg]
          .destroy();

      } catch (error) {

        console.warn(
          "⚠️ Gagal destroy chart lama:",
          error
        );

      }

    }

    // =============================
    // BUAT CHART
    // =============================

    window.proppingMinAvgCharts[pg] =
      new Chart(canvas, {

        type: "line",

        data: {

          labels: labels,

          datasets: [

            {
              label: "Average",

              data: averageData,

              borderWidth: 3,

              tension: 0.25,

              fill: false,

              pointRadius: 4
            },

            {
              label: "Minimum",

              data: minimumData,

              borderWidth: 3,

              tension: 0.25,

              fill: false,

              pointRadius: 4
            }

          ]

        },

        options: {

          responsive: true,

          maintainAspectRatio: false,

          interaction: {

            mode: "index",

            intersect: false

          },

          scales: {

            y: {

              min: 0,

              max: 120,

              ticks: {

                callback: function(value) {

                  return value + "%";

                }

              },

              title: {

                display: true,

                text: "Terproping (%)"

              }

            },

            x: {

              title: {

                display: true,

                text: "Week"

              }

            }

          },

          plugins: {

            legend: {

              display: true,

              position: "top"

            },

            tooltip: {

              callbacks: {

                label: function(context) {

                  const value =
                    context.parsed.y;

                  if (value === null) {

                    return (
                      `${context.dataset.label}: -`
                    );

                  }

                  return (
                    `${context.dataset.label}: ` +
                    `${value.toFixed(2)}%`
                  );

                }

              }

            }

          }

        }

      });

  });

}
// =====================================================
// GRAFIK LOKASI / BLOCK TIDAK MEMENUHI STANDAR
// =====================================================

window.proppingLocationRejectCharts =
  window.proppingLocationRejectCharts || {};

function renderProppingLocationRejectCharts(rows) {

  console.log("📊 Render Lokasi Tidak Memenuhi Standar");

  if (!Array.isArray(rows)) {
    console.warn("⚠️ Data Propping tidak tersedia.");
    return;
  }

  // ===================================================
  // AMBIL TAHUN YANG DIPILIH
  // ===================================================

  const yearFilter =
    document.getElementById("proppingYearFilter");

  const selectedYear =
    yearFilter?.value || "all";


  // ===================================================
  // FILTER TAHUN
  // ===================================================

  let yearRows = rows;

  if (selectedYear !== "all") {

    yearRows = rows.filter(row => {

      const v = row.values || [];

      const year =
        String(v[5] ?? "").trim();

      return year === String(selectedYear);

    });

  }


  // ===================================================
  // CARI WEEK TERBARU
  // ===================================================

  const weeks = [
    ...new Set(

      yearRows
        .map(row => {

          const v = row.values || [];

          return String(v[7] ?? "").trim();

        })
        .filter(Boolean)

    )
  ];


  weeks.sort((a, b) => {

    const na =
      parseInt(
        String(a).replace(/\D/g, ""),
        10
      );

    const nb =
      parseInt(
        String(b).replace(/\D/g, ""),
        10
      );

    if (Number.isNaN(na)) {
      return String(a).localeCompare(String(b));
    }

    if (Number.isNaN(nb)) {
      return String(a).localeCompare(String(b));
    }

    return na - nb;

  });


  const latestWeek =
  weeks[weeks.length - 1];

console.log(
  "📅 Week terbaru lokasi:",
  latestWeek
);


// ===================================================
// TAMPILKAN / SEMBUNYIKAN PESAN DATA KOSONG
// ===================================================

const emptyMessage =
  document.getElementById(
    "proppingLocationRejectEmpty"
  );

const chartGrid =
  document.getElementById(
    "proppingLocationRejectGrid"
  );


// Tidak ada data untuk tahun yang dipilih
if (!yearRows.length || !latestWeek) {

  // Hapus chart lama
  Object.keys(
    window.proppingLocationRejectCharts
  ).forEach(pg => {

    if (
      window.proppingLocationRejectCharts[pg]
    ) {

      try {

        window.proppingLocationRejectCharts[pg]
          .destroy();

      } catch (error) {

        console.warn(
          "⚠️ Gagal menghapus chart lokasi:",
          error
        );

      }

      window.proppingLocationRejectCharts[pg] =
        null;

    }

  });


  // Tampilkan pesan
  if (emptyMessage) {
    emptyMessage.style.display = "flex";
  }


  // Sembunyikan grafik
  if (chartGrid) {
    chartGrid.style.display = "none";
  }


  return;

}


// ===================================================
// KALAU DATA ADA
// ===================================================

if (emptyMessage) {
  emptyMessage.style.display = "none";
}

if (chartGrid) {
  chartGrid.style.display = "";
}


  // ===================================================
  // PG1 - PG4
  // ===================================================

  const pgs = [
    "PG1",
    "PG2",
    "PG3",
    "PG4"
  ];


  pgs.forEach(pg => {

    // =================================================
    // CARI DATA PG + WEEK TERBARU
    // =================================================

    const matchedRows =
      yearRows.filter(row => {

        const v =
          row.values || [];

        const rowPG =
          String(v[1] ?? "").trim();

        const rowWeek =
          String(v[7] ?? "").trim();

        return (
          rowPG === pg &&
          rowWeek === latestWeek
        );

      });


    // =================================================
    // KELOMPOKKAN BERDASARKAN BLOCK
    // =================================================

    const blockData = {};


    matchedRows.forEach(row => {

      const v =
        row.values || [];


      // Block = index 3
      const block =
        String(v[3] ?? "").trim();


      // Terproping = index 9
      const terproping =
        Number(v[9]);


      if (!block) return;

      if (!Number.isFinite(terproping)) {
        return;
      }


      if (!blockData[block]) {
        blockData[block] = [];
      }


      blockData[block].push(
        terproping
      );

    });


    // =================================================
    // HITUNG RATA-RATA TERPROPPING PER BLOCK
    // =================================================

    const rejectedBlocks = [];


    Object.entries(blockData).forEach(
      ([block, values]) => {

        const average =
          values.reduce(
            (sum, value) =>
              sum + value,
            0
          ) / values.length;


        const averagePercent =
          average * 100;


        // HANYA YANG DI BAWAH 95%
        if (averagePercent < 95) {

          rejectedBlocks.push({

            block: block,

            value: averagePercent

          });

        }

      }
    );


    // =================================================
    // URUTKAN DARI TERENDAH
    // =================================================

    rejectedBlocks.sort(
      (a, b) =>
        a.value - b.value
    );


    // =================================================
    // MAKSIMAL 10 BLOCK
    // =================================================

    const top10Blocks =
      rejectedBlocks.slice(0, 10);


    console.log(
      `${pg} - Block <95%:`,
      top10Blocks
    );


    // =================================================
    // DATA UNTUK CHART
    // =================================================

    const labels =
      top10Blocks.map(
        item => item.block
      );


    const values =
      top10Blocks.map(
        item => item.value
      );


    // =================================================
    // CARI CANVAS
    // =================================================

    const canvas =
      document.getElementById(
        `proppingLocationReject${pg}`
      );


    if (!canvas) {

      console.warn(
        `⚠️ Canvas lokasi ${pg} tidak ditemukan`
      );

      return;

    }


    // =================================================
    // HAPUS CHART LAMA
    // =================================================

    if (
      window.proppingLocationRejectCharts[pg]
    ) {

      try {

        window.proppingLocationRejectCharts[pg]
          .destroy();

      } catch (error) {

        console.warn(
          "⚠️ Gagal destroy chart lokasi:",
          error
        );

      }

    }


    // =================================================
    // BUAT CHART
    // =================================================

    window.proppingLocationRejectCharts[pg] =
      new Chart(canvas, {

        type: "bar",

        data: {

          labels: labels,

          datasets: [{
            label: "Terproping",
            data: values,

            borderWidth: 1,

            barPercentage: 0.55,
            categoryPercentage: 0.65,
            maxBarThickness: 35
          }]

        },


        options: {

          responsive: true,

          maintainAspectRatio: false,


          scales: {

            y: {

              min: 0,

              max: 100,

              ticks: {

                callback:
                  function(value) {

                    return value + "%";

                  }

              },

              title: {

                display: true,

                text: "Terproping (%)"

              }

            },


            x: {

              title: {

                display: true,

                text: "Block"

              }

            }

          },


          plugins: {

            legend: {

              display: false

            },


            tooltip: {

              callbacks: {

                label:
                  function(context) {

                    const value =
                      context.parsed.y;

                    return (
                      `Terproping: ` +
                      `${value.toFixed(2)}%`
                    );

                  }

              }

            }

          }

        }

      });

  });

}
// =====================================================
// FILTER WEEK
// Excel I = index 8
// =====================================================

// =====================================================
// FILTER CASCADING PROPPING
// Tahun → PG → Wilayah → Lokasi → Week → Standar
// =====================================================

function updateProppingCascadingFilters(rows) {

  const yearSelect = document.getElementById("proppingYearFilter");
  const pgSelect = document.getElementById("proppingPGFilter");
  const wilayahSelect = document.getElementById("proppingWilayahFilter");
  const lokasiSelect = document.getElementById("proppingLokasiFilter");
  const weekSelect = document.getElementById("proppingWeekFilter");
  const standardSelect = document.getElementById("proppingStandardFilter");

  if (!pgSelect || !wilayahSelect || !lokasiSelect || !weekSelect || !standardSelect) {
    return;
  }

  const selectedYear = yearSelect?.value || "all";

  const oldPG = pgSelect.value || "all";
  const oldWilayah = wilayahSelect.value || "all";
  const oldLokasi = lokasiSelect.value || "all";
  const oldWeek = weekSelect.value || "all";
  const oldStandard = standardSelect.value || "all";


  // =====================================================
  // 1. FILTER TAHUN
  // =====================================================

  const yearRows = rows.filter(row => {

    const v = row.values || [];
    const year = String(v[5] ?? "").trim();

    return (
      selectedYear === "all" ||
      year === String(selectedYear)
    );

  });


  // =====================================================
  // 2. PG
  // Mengikuti Tahun
  // =====================================================

  const pgs = [
    ...new Set(
      yearRows
        .map(row => String(row.values?.[1] ?? "").trim())
        .filter(Boolean)
    )
  ];

  pgs.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base"
    })
  );

  pgSelect.innerHTML = `
    <option value="all">Semua PG</option>
    ${pgs.map(pg => `
      <option value="${esc(pg)}">${esc(pg)}</option>
    `).join("")}
  `;

  const currentPG = pgs.includes(oldPG)
    ? oldPG
    : "all";

  pgSelect.value = currentPG;


  // =====================================================
  // 3. WILAYAH
  // Mengikuti Tahun + PG
  // =====================================================

  const pgRows = yearRows.filter(row => {

    const pg = String(row.values?.[1] ?? "").trim();

    return (
      currentPG === "all" ||
      pg === currentPG
    );

  });

  const wilayahs = [
    ...new Set(
      pgRows
        .map(row => String(row.values?.[2] ?? "").trim())
        .filter(Boolean)
    )
  ];

  wilayahs.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base"
    })
  );

  wilayahSelect.innerHTML = `
    <option value="all">Semua Wilayah</option>
    ${wilayahs.map(wilayah => `
      <option value="${esc(wilayah)}">${esc(wilayah)}</option>
    `).join("")}
  `;

  const currentWilayah = wilayahs.includes(oldWilayah)
    ? oldWilayah
    : "all";

  wilayahSelect.value = currentWilayah;


  // =====================================================
  // 4. LOKASI
  // Mengikuti Tahun + PG + Wilayah
  // =====================================================

  const wilayahRows = pgRows.filter(row => {

    const wilayah = String(row.values?.[2] ?? "").trim();

    return (
      currentWilayah === "all" ||
      wilayah === currentWilayah
    );

  });

  const lokasi = [
    ...new Set(
      wilayahRows
        .map(row => String(row.values?.[3] ?? "").trim())
        .filter(Boolean)
    )
  ];

  lokasi.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base"
    })
  );

  lokasiSelect.innerHTML = `
    <option value="all">Semua Lokasi</option>
    ${lokasi.map(item => `
      <option value="${esc(item)}">${esc(item)}</option>
    `).join("")}
  `;

  const currentLokasi = lokasi.includes(oldLokasi)
    ? oldLokasi
    : "all";

  lokasiSelect.value = currentLokasi;


  // =====================================================
  // 5. WEEK
  // Mengikuti Tahun + PG + Wilayah + Lokasi
  // =====================================================

  const lokasiRows = wilayahRows.filter(row => {

    const lokasiValue = String(row.values?.[3] ?? "").trim();

    return (
      currentLokasi === "all" ||
      lokasiValue === currentLokasi
    );

  });

  const weeks = [
    ...new Set(
      lokasiRows
        .map(row => String(row.values?.[7] ?? "").trim())
        .filter(Boolean)
    )
  ];

  weeks.sort((a, b) => {

    const na = parseInt(a.replace(/\D/g, ""), 10);
    const nb = parseInt(b.replace(/\D/g, ""), 10);

    if (Number.isFinite(na) && Number.isFinite(nb)) {
      return na - nb;
    }

    return a.localeCompare(b);
  });

  weekSelect.innerHTML = `
    <option value="all">Semua Week</option>
    ${weeks.map(week => `
      <option value="${esc(week)}">${esc(week)}</option>
    `).join("")}
  `;

  const currentWeek = weeks.includes(oldWeek)
    ? oldWeek
    : "all";

  weekSelect.value = currentWeek;


  // =====================================================
  // 6. STANDAR
  // Mengikuti Tahun + PG + Wilayah + Lokasi + Week
  // =====================================================

  const weekRows = lokasiRows.filter(row => {

    const week = String(row.values?.[7] ?? "").trim();

    return (
      currentWeek === "all" ||
      week === currentWeek
    );

  });

  const standards = [
    ...new Set(
      weekRows
        .map(row => String(row.values?.[19] ?? "").trim())
        .filter(Boolean)
    )
  ];

  standards.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base"
    })
  );

  standardSelect.innerHTML = `
    <option value="all">Semua</option>
    ${standards.map(standard => `
      <option value="${esc(standard)}">${esc(standard)}</option>
    `).join("")}
  `;

  const currentStandard = standards.includes(oldStandard)
    ? oldStandard
    : "all";

  standardSelect.value = currentStandard;


  console.log("🔎 Cascading Filter Propping:", {
    tahun: selectedYear,
    pg: currentPG,
    wilayah: currentWilayah,
    lokasi: currentLokasi,
    week: currentWeek,
    standard: currentStandard
  });
}

function formatProppingDate(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  // Kalau Excel mengirim angka serial tanggal
  const num = Number(value);

  if (Number.isFinite(num) && num > 30000 && num < 60000) {
    const date = new Date(Date.UTC(1899, 11, 30) + num * 86400000);

    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();

    return `${day}/${month}/${year}`;
  }

  // Kalau sudah berupa tanggal biasa
  if (value instanceof Date && !isNaN(value.getTime())) {
    const day = String(value.getDate()).padStart(2, "0");
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const year = value.getFullYear();

    return `${day}/${month}/${year}`;
  }

  return String(value);
}

function formatProppingPercent(value) {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  const num = Number(value);

  if (!Number.isFinite(num)) {
    return String(value);
  }

  return `${(num * 100).toFixed(1).replace(/\.0$/, "")}%`;
}

// =========================================
// PAGINATION TABEL PROPPING
// =========================================

let proppingTablePage = 1;
const PROPPING_PAGE_SIZE = 50;


function renderPropping(rows) {
  const tbody = document.getElementById("proppingTableBody");
  const pagination = document.getElementById("proppingPagination");
  if (!tbody) return;

  const yearFilter =
    document.getElementById("proppingYearFilter")?.value || "all";
  const weekFilter =
    document.getElementById("proppingWeekFilter")?.value || "all";
  const pgFilter =
    document.getElementById("proppingPGFilter")?.value || "all";
  const wilayahFilter =
    document.getElementById("proppingWilayahFilter")?.value || "all";
  const lokasiFilter =
    document.getElementById("proppingLokasiFilter")?.value || "all";
  const standardFilter =
    document.getElementById("proppingStandardFilter")?.value || "all";

  const isPetugas = staff();

  const filtered = rows.filter(row => {
    const v = row.values || [];

    const year = String(v[5] ?? "").trim();
    const pg = String(v[1] ?? "").trim();
    const wilayah = String(v[2] ?? "").trim();
    const lokasi = String(v[3] ?? "").trim();
    const week = String(v[7] ?? "").trim();
    const standard = String(v[19] ?? "").trim().toLowerCase();

    if (yearFilter !== "all" && year !== yearFilter) return false;
    if (weekFilter !== "all" && week !== weekFilter) return false;
    if (pgFilter !== "all" && pg !== pgFilter) return false;
    if (wilayahFilter !== "all" && wilayah !== wilayahFilter) return false;
    if (lokasiFilter !== "all" && lokasi !== lokasiFilter) return false;

    if (
      standardFilter !== "all" &&
      standard !== String(standardFilter).trim().toLowerCase()
    ) {
      return false;
    }

    return true;
  });

  const recordCount = document.getElementById("proppingRecordCount");
  if (recordCount) {
    recordCount.textContent = filtered.length.toLocaleString("id-ID");
  }

  if (pagination) {
    pagination.classList.add("table-pagination");
    pagination.innerHTML = "";
  }

  if (!filtered.length) {
    proppingTablePage = 1;

    tbody.innerHTML = `
      <tr>
        <td colspan="${isPetugas ? 23 : 22}"
            style="text-align:center;padding:30px;">
          Tidak ada data Propping.
        </td>
      </tr>
    `;
    return;
  }

  const totalPages = Math.ceil(filtered.length / PROPPING_PAGE_SIZE);

  proppingTablePage = Math.min(
    Math.max(1, proppingTablePage),
    totalPages
  );

  const startIndex = (proppingTablePage - 1) * PROPPING_PAGE_SIZE;
  const endIndex = Math.min(startIndex + PROPPING_PAGE_SIZE, filtered.length);
  const pageRows = filtered.slice(startIndex, endIndex);

  tbody.innerHTML = pageRows.map(row => {
    const v = row.values || [];

    return `
      <tr>
        <td>${esc(v[0] ?? "")}</td>
        <td>${esc(v[1] ?? "")}</td>
        <td>${esc(v[2] ?? "")}</td>
        <td>${esc(v[3] ?? "")}</td>
        <td>${esc(formatProppingDate(v[4]))}</td>
        <td>${esc(v[5] ?? "")}</td>
        <td>${esc(v[6] ?? "")}</td>
        <td>${esc(v[7] ?? "")}</td>
        <td>${esc(v[8] ?? "")}</td>
        <td>${esc(formatProppingPercent(v[9]))}</td>
        <td>${esc(formatProppingPercent(v[10]))}</td>
        <td>${esc(formatProppingPercent(v[11]))}</td>
        <td>${esc(formatProppingPercent(v[12]))}</td>
        <td>${esc(formatProppingPercent(v[13]))}</td>
        <td>${esc(formatProppingPercent(v[14]))}</td>
        <td>${esc(formatProppingPercent(v[15]))}</td>
        <td>${esc(formatProppingPercent(v[16]))}</td>
        <td>${esc(formatProppingPercent(v[17]))}</td>
        <td>${esc(formatProppingPercent(v[18]))}</td>
        <td>${esc(v[19] ?? "")}</td>
        <td>${esc(v[20] ?? "")}</td>
        <td>${esc(v[21] ?? "")}</td>

        ${isPetugas ? `
          <td style="white-space:nowrap;">
            <button type="button"
              onclick="editProppingRow(${Number(row.id)})">
              ✏️ Edit
            </button>

            <button type="button"
              onclick="deleteProppingRow(${Number(row.id)})">
              🗑️ Hapus
            </button>
          </td>
        ` : ""}
      </tr>
    `;
  }).join("");

  if (pagination && totalPages > 1) {
    const info = document.createElement("span");
    info.textContent =
      `Menampilkan ${startIndex + 1}–${endIndex} dari ${filtered.length.toLocaleString("id-ID")} data`;

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "btn btn-light";
    prevBtn.textContent = "‹ Sebelumnya";
    prevBtn.disabled = proppingTablePage <= 1;
    prevBtn.addEventListener("click", () => {
      if (proppingTablePage > 1) {
        proppingTablePage--;
        renderPropping(rows);
      }
    });

    const pageInfo = document.createElement("span");
    pageInfo.textContent = `Halaman ${proppingTablePage} dari ${totalPages}`;

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn-light";
    nextBtn.textContent = "Berikutnya ›";
    nextBtn.disabled = proppingTablePage >= totalPages;
    nextBtn.addEventListener("click", () => {
      if (proppingTablePage < totalPages) {
        proppingTablePage++;
        renderPropping(rows);
      }
    });

    pagination.append(info, prevBtn, pageInfo, nextBtn);
  }
}

async function deleteProppingRow(id) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas.");
    return;
  }

  const yakin = confirm(
    "Yakin ingin menghapus data Propping ini? Data yang dihapus tidak dapat dipulihkan."
  );

  if (!yakin) return;

  const { error } = await qcSupabase
    .from("propping_data")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Gagal menghapus Propping:", error);
    alert("Gagal menghapus data. Periksa izin DELETE di Supabase.");
    return;
  }

  alert("Data Propping berhasil dihapus.");

  await refreshProppingAfterChange();
}

async function refreshProppingAfterChange() {
  const rows = await getProppingFromSupabase();

  updateProppingCascadingFilters(rows);
  renderPropping(rows);
  renderProppingCharts(rows);
  renderProppingMinAvgCharts(rows);
  renderProppingLocationRejectCharts(rows);
}

function renderProppingCharts(rows) {
  const area = document.getElementById("proppingChartArea");
  if (!area) return;

  const yearFilter =
    document.getElementById("proppingYearFilter")?.value || "all";

  const modeFilter =
    document.getElementById("proppingModeFilter")?.value || "all";

  const info =
    document.getElementById("proppingChartFilterInfo");

  // =====================================================
  // INFO FILTER
  // =====================================================

  if (info) {
    const tahunText =
      yearFilter === "all"
        ? "Semua Tahun"
        : yearFilter;

    const modeText =
      modeFilter === "all"
        ? "Semua"
        : modeFilter === "pg"
          ? "PG"
          : "Wilayah";

    info.textContent = `${tahunText} • ${modeText}`;
  }

  // =====================================================
  // FILTER TAHUN
  // =====================================================

  const data = rows.filter(row => {
    const v = row.values || [];

    // F = Tahun
    const tahun = String(v[5] ?? "").trim();

    if (
      yearFilter !== "all" &&
      tahun !== String(yearFilter)
    ) {
      return false;
    }

    return true;
  });

  if (!data.length) {
    area.innerHTML = `
      <div class="chart-empty">
        Belum ada data untuk ditampilkan.
      </div>
    `;
    return;
  }

  // =====================================================
  // MAPPING EXCEL TERBARU
  //
  // A = Div
  // B = PG
  // C = Wilayah
  // D = Block
  // E = Tanggal
  // F = Tahun
  // G = Bulan
  // H = WK
  // I = Sample
  // J = TerProping
  // =====================================================

  function getPG(row) {
    return String(
      row.values?.[1] ?? ""
    ).trim();
  }

  function getWilayah(row) {
    return String(
      row.values?.[2] ?? ""
    ).trim();
  }

  function getYear(row) {
    return String(
      row.values?.[5] ?? ""
    ).trim();
  }

  function getMonth(row) {
    return String(
      row.values?.[6] ?? ""
    ).trim();
  }

  function getWeek(row) {
    return String(
      row.values?.[7] ?? ""
    ).trim();
  }

  function getTerproping(row) {
    const n = Number(
      row.values?.[9]
    );

    if (!Number.isFinite(n)) {
      return null;
    }

    // Kalau Excel menyimpan 0.95 → 95
    // Kalau Excel menyimpan 95 → tetap 95
    return n <= 1 ? n * 100 : n;
  }

  // =====================================================
  // AVERAGE
  // =====================================================

  function average(values) {
    const valid = values.filter(
      value =>
        Number.isFinite(value)
    );

    if (!valid.length) {
      return null;
    }

    return (
      valid.reduce(
        (sum, value) =>
          sum + value,
        0
      ) / valid.length
    );
  }

  // =====================================================
  // URUTAN BULAN
  // =====================================================

  const monthOrder = {
    jan: 1,
    januari: 1,

    feb: 2,
    februari: 2,

    mar: 3,
    maret: 3,

    apr: 4,
    april: 4,

    may: 5,
    mei: 5,

    jun: 6,
    juni: 6,

    jul: 7,
    juli: 7,

    aug: 8,
    agustus: 8,

    sep: 9,
    september: 9,

    oct: 10,
    okt: 10,
    october: 10,
    oktober: 10,

    nov: 11,
    november: 11,

    dec: 12,
    desember: 12
  };

  function monthNumber(value) {
    const text =
      String(value ?? "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z]/g, "");

    if (monthOrder[text]) {
      return monthOrder[text];
    }

    const num = Number(value);

    if (
      Number.isFinite(num) &&
      num >= 1 &&
      num <= 12
    ) {
      return num;
    }

    return 99;
  }

  function monthLabel(number) {
    const names = [
      "",
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agu",
      "Sep",
      "Okt",
      "Nov",
      "Des"
    ];

    return names[number] || "";
  }

  // =====================================================
  // 5 BULAN TERAKHIR
  //
  // PENTING:
  // Sekarang bukan hanya berdasarkan nomor bulan.
  // Tapi berdasarkan TAHUN + BULAN.
  //
  // Contoh:
  // 2025-11
  // 2025-12
  // 2026-01
  // 2026-02
  // 2026-03
  // =====================================================

  const monthMap = new Map();

  data.forEach(row => {
    const tahun =
      Number(getYear(row));

    const bulan =
      monthNumber(getMonth(row));

    if (
      !Number.isFinite(tahun) ||
      bulan < 1 ||
      bulan > 12
    ) {
      return;
    }

    const key =
      `${tahun}-${String(bulan).padStart(2, "0")}`;

    if (!monthMap.has(key)) {
      monthMap.set(key, {
        key,
        tahun,
        bulan,
        label: monthLabel(bulan)
      });
    }
  });

  const monthData = [
    ...monthMap.values()
  ]
    .sort((a, b) => {
      if (a.tahun !== b.tahun) {
        return a.tahun - b.tahun;
      }

      return a.bulan - b.bulan;
    })
    .slice(-5);

  // Label untuk grafik
  const months =
    monthData.map(item => {
      // Kalau semua tahun, tampilkan tahun
      // supaya tidak membingungkan.
      if (yearFilter === "all") {
        return `${item.label} ${item.tahun}`;
      }

      return item.label;
    });

  // =====================================================
  // 5 WEEK TERAKHIR
  // =====================================================

  const weekMap = new Map();

  data.forEach(row => {
    const week =
      getWeek(row);

    if (!week) {
      return;
    }

    const numbers =
      week.match(/\d+/g);

    let weekNumber = null;

    if (
      numbers &&
      numbers.length
    ) {
      weekNumber =
        Number(
          numbers[numbers.length - 1]
        );
    }

    const key = week;

    if (!weekMap.has(key)) {
      weekMap.set(key, {
        raw: week,
        number:
          Number.isFinite(weekNumber)
            ? weekNumber
            : 999999
      });
    }
  });

  const weeks = [
    ...weekMap.values()
  ]
    .sort((a, b) => {
      return a.number - b.number;
    })
    .slice(-5)
    .map(item => item.raw);

  // =====================================================
  // DAFTAR PG
  // =====================================================

  const pgs = [
    ...new Set(
      data
        .map(row => getPG(row))
        .filter(Boolean)
    )
  ].sort();

  // =====================================================
  // DAFTAR WILAYAH
  // =====================================================

  const wilayah = [
    ...new Set(
      data
        .map(row => getWilayah(row))
        .filter(Boolean)
    )
  ].sort();

  // =====================================================
  // RUMUS ALL PG BULANAN
  //
  // Equivalent:
  // AVERAGEIFS(TerProping; Bulan; Bulan; Tahun; Tahun)
  // =====================================================

  function averageAllByMonth(index) {
    const target =
      monthData[index];

    if (!target) {
      return null;
    }

    return average(
      data
        .filter(row => {
          const tahun =
            Number(getYear(row));

          const bulan =
            monthNumber(
              getMonth(row)
            );

          return (
            tahun === target.tahun &&
            bulan === target.bulan
          );
        })
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RUMUS PG BULANAN
  // =====================================================

  function averagePGByMonth(
    pg,
    index
  ) {
    const target =
      monthData[index];

    if (!target) {
      return null;
    }

    return average(
      data
        .filter(row => {
          const tahun =
            Number(getYear(row));

          const bulan =
            monthNumber(
              getMonth(row)
            );

          return (
            getPG(row) === pg &&
            tahun === target.tahun &&
            bulan === target.bulan
          );
        })
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RUMUS WILAYAH BULANAN
  // =====================================================

  function averageWilayahByMonth(
    w,
    index
  ) {
    const target =
      monthData[index];

    if (!target) {
      return null;
    }

    return average(
      data
        .filter(row => {
          const tahun =
            Number(getYear(row));

          const bulan =
            monthNumber(
              getMonth(row)
            );

          return (
            getWilayah(row) === w &&
            tahun === target.tahun &&
            bulan === target.bulan
          );
        })
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RUMUS ALL PG WEEKLY
  // =====================================================

  function averageAllByWeek(
    week
  ) {
    return average(
      data
        .filter(row =>
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RUMUS PG WEEKLY
  // =====================================================

  function averagePGByWeek(
    pg,
    week
  ) {
    return average(
      data
        .filter(row =>
          getPG(row) === pg &&
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RUMUS WILAYAH WEEKLY
  // =====================================================

  function averageWilayahByWeek(
    w,
    week
  ) {
    return average(
      data
        .filter(row =>
          getWilayah(row) === w &&
          getWeek(row) === week
        )
        .map(row =>
          getTerproping(row)
        )
    );
  }

  // =====================================================
  // RESET AREA CHART
  // =====================================================

  area.innerHTML = "";

  // =====================================================
  // BUAT CHART
  // =====================================================

  function addChart(
    title,
    labels,
    datasets
  ) {
    const wrapper =
      document.createElement("div");

    wrapper.style.cssText = `
      width:100%;
      height:400px;
      margin-bottom:35px;
      position:relative;
    `;

    wrapper.innerHTML = `
      <h3 style="
        margin-bottom:10px;
        font-size:18px;
        font-weight:700;
      ">
        ${title}
      </h3>

      <canvas></canvas>
    `;

    area.appendChild(wrapper);

    const canvas =
      wrapper.querySelector(
        "canvas"
      );

    new Chart(canvas, {
      type: "bar",

      data: {
        labels,
        datasets
      },

      options: {
        responsive: true,

        maintainAspectRatio: false,

        interaction: {
          mode: "index",
          intersect: false
        },

        datasets: {
          bar: {
            barPercentage: 0.55,
            categoryPercentage: 0.65
          }
        },

        scales: {
          y: {
            min: 0,
            max: 120,

            ticks: {
              callback:
                value =>
                  `${value}%`
            },

            title: {
              display: true,
              text:
                "Persentase TerProping"
            }
          },

          x: {
            title: {
              display: true,
              text: "Periode"
            }
          }
        },

        plugins: {
          legend: {
            position: "bottom"
          },

          tooltip: {
            callbacks: {
              label:
                context => {
                  const value =
                    context.raw;

                  if (
                    value === null ||
                    value === undefined
                  ) {
                    return `${context.dataset.label}: -`;
                  }

                  return `${context.dataset.label}: ${Number(value).toFixed(1)}%`;
                }
            }
          }
        }
      }
    });
  }

  // =====================================================
  // DATASET PG = BATANG
  // =====================================================

  function makePGDataset(
    pg,
    values
  ) {
    return {
      label: pg,

      data: values,

      type: "bar",

      borderWidth: 1
    };
  }

  // =====================================================
  // ALL PG = GARIS
  // =====================================================

  function makeAllPGDataset(
    values
  ) {
    return {
      label: "ALL PG",

      data: values,

      type: "line",

      fill: false,

      tension: 0.3,

      borderWidth: 3,

      pointRadius: 4,

      pointHoverRadius: 6,

      order: 1
    };
  }

  // =====================================================
  // STD 95% = GARIS
  // =====================================================

  function makeStdDataset(
    length
  ) {
    return {
      label: "Std 95%",

      type: "line",

      data:
        Array(length).fill(95),

      borderWidth: 3,

      borderDash: [
        8,
        5
      ],

      pointRadius: 0,

      pointHoverRadius: 0,

      fill: false,

      order: 0
    };
  }

  // =====================================================
  // 1. PG BULANAN
  // =====================================================

  if (
    modeFilter === "all" ||
    modeFilter === "pg"
  ) {
    const pgDatasets =
      pgs.map(pg =>
        makePGDataset(
          pg,
          months.map(
            (_, index) =>
              averagePGByMonth(
                pg,
                index
              )
          )
        )
      );

    addChart(
      "📊 TerProping PG — Per Bulan",
      months,

      [
        // ALL PG = GARIS
        makeAllPGDataset(
          months.map(
            (_, index) =>
              averageAllByMonth(
                index
              )
          )
        ),

        // PG1, PG2, PG3, PG4 = BATANG
        ...pgDatasets,

        // STD 95% = GARIS
        makeStdDataset(
          months.length
        )
      ]
    );
  }

  // =====================================================
  // 2. PG WEEKLY
  // =====================================================

  if (
    modeFilter === "all" ||
    modeFilter === "pg"
  ) {
    const pgDatasets =
      pgs.map(pg =>
        makePGDataset(
          pg,
          weeks.map(
            week =>
              averagePGByWeek(
                pg,
                week
              )
          )
        )
      );

    addChart(
      "📊 TerProping PG — Per Week",
      weeks,

      [
        // ALL PG = GARIS
        makeAllPGDataset(
          weeks.map(
            week =>
              averageAllByWeek(
                week
              )
          )
        ),

        // PG = BATANG
        ...pgDatasets,

        // STD = GARIS
        makeStdDataset(
          weeks.length
        )
      ]
    );
  }

  // =====================================================
  // 3. WILAYAH BULANAN
  // =====================================================

  if (
    modeFilter === "all" ||
    modeFilter === "wilayah"
  ) {
    const wilayahDatasets =
      wilayah.map(w => ({
        label: w,

        data: months.map(
          (_, index) =>
            averageWilayahByMonth(
              w,
              index
            )
        ),

        type: "bar",

        borderWidth: 1
      }));

    addChart(
      "📊 TerProping Wilayah — Per Bulan",
      months,

      [
        // ALL PG = GARIS
        makeAllPGDataset(
          months.map(
            (_, index) =>
              averageAllByMonth(
                index
              )
          )
        ),

        // WILAYAH = BATANG
        ...wilayahDatasets,

        // STD = GARIS
        makeStdDataset(
          months.length
        )
      ]
    );
  }

  // =====================================================
  // 4. WILAYAH WEEKLY
  // =====================================================

  if (
    modeFilter === "all" ||
    modeFilter === "wilayah"
  ) {
    const wilayahDatasets =
      wilayah.map(w => ({
        label: w,

        data: weeks.map(
          week =>
            averageWilayahByWeek(
              w,
              week
            )
        ),

        type: "bar",

        borderWidth: 1
      }));

    addChart(
      "📊 TerProping Wilayah — Per Week",
      weeks,

      [
        // ALL PG = GARIS
        makeAllPGDataset(
          weeks.map(
            week =>
              averageAllByWeek(
                week
              )
          )
        ),

        // WILAYAH = BATANG
        ...wilayahDatasets,

        // STD = GARIS
        makeStdDataset(
          weeks.length
        )
      ]
    );
  }

  // =====================================================
  // KALAU TIDAK ADA CHART
  // =====================================================

  if (!area.children.length) {
    area.innerHTML = `
      <div class="chart-empty">
        Belum ada data grafik untuk ditampilkan.
      </div>
    `;
  }
}

// =========================================================
// AGRONOMI - AMBIL DATA DARI SUPABASE
// =========================================================

async function getAgronomiFromSupabase() {

  console.log("🌿 Mengambil data Agronomi dari Supabase...");

  if (!qcSupabase) {
    console.error("❌ Supabase belum tersedia.");
    return [];
  }

  const allRows = [];

  const pageSize = 1000;

  let from = 0;


  while (true) {

    const { data, error } = await qcSupabase
      .from("agronomi_data")
      .select("id,row_data,headers,row_formats")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);


    if (error) {

      console.error(
        "❌ Gagal mengambil data Agronomi:",
        error
      );

      return [];

    }


    allRows.push(...(data || []));


    console.log(
      `📥 Mengambil data Agronomi ${from + 1} - ${from + (data?.length || 0)}`
    );


    if (!data || data.length < pageSize) {
      break;
    }


    from += pageSize;

  }


  console.log(
  `📊 TOTAL DATA AGRONOMI DARI SUPABASE: ${allRows.length}`
);

console.log(
  "🧾 HEADER DARI SUPABASE:",
  allRows[0]?.headers
);


  return allRows.map(row => ({
  id: row.id,

  values: Array.isArray(row.row_data)
    ? row.row_data
    : [],

  headers: Array.isArray(row.headers)
    ? row.headers
    : [],

  formats: Array.isArray(row.row_formats)
    ? row.row_formats
    : []
}));

}

// =========================================================
// AGRONOMI - IMPORT EXCEL
// =========================================================

async function importAgronomi(file) {
  console.log("📤 Mulai import Excel Agronomi...");

  if (!file) {
    console.warn("⚠️ File tidak ditemukan.");
    return;
  }

  if (!qcSupabase) {
    alert("Supabase belum tersedia.");
    return;
  }

  try {
    const arrayBuffer = await file.arrayBuffer();

    const workbook = XLSX.read(arrayBuffer, {
      type: "array",
      cellDates: false,
      cellNF: true
    });

    console.log("📚 Sheet Excel:", workbook.SheetNames);

    const sheetName = "Data Per week";

    if (!workbook.Sheets[sheetName]) {
      alert('Sheet "Data Per week" tidak ditemukan di Excel.');
      return;
    }

    const worksheet = workbook.Sheets[sheetName];

    
const rawData = XLSX.utils.sheet_to_json(worksheet, {
  header: 1,
  range: 3,
  defval: "",
  raw: true
});

const columnCount = 41;

// Header Excel baris 4
const headers = (rawData[0] || [])
  .slice(0, columnCount)
  .map(value => String(value ?? "").trim());


const dataRows = [];
const dataFormats = [];

rawData.slice(1).forEach((row, index) => {
  const values = row.slice(0, columnCount);

  const isEmpty = values.every(
    value => String(value ?? "").trim() === ""
  );

  if (isEmpty) return;

  const excelRowIndex = index + 4;

  const formats = Array.from(
    { length: columnCount },
    (_, colIndex) => {
      const address = XLSX.utils.encode_cell({
        r: excelRowIndex,
        c: colIndex
      });

      const cell = worksheet[address];
      return cell?.z || "General";
    }
  );

  // Simpan nilai numerik asli, termasuk tanggal Excel
  dataRows.push(values);
  dataFormats.push(formats);
});


console.log("Jumlah header:", headers.length);
console.log("Jumlah data:", dataRows.length);
console.log("Jumlah format:", dataFormats.length);


    if (!dataRows.length) {
      alert('Tidak ada data pada sheet "Data Per week".');
      return;
    }

    /*
      =====================================================
      CEK STRUKTUR
      =====================================================
    */

    if (headers.length !== 47) {
      console.warn(
        `⚠️ Jumlah kolom Excel = ${headers.length}, bukan 47.`
      );
    }

    /*
      =====================================================
      KONFIRMASI UPLOAD
      =====================================================
    */

    const lanjut = confirm(
      `Data Agronomi yang akan diupload:\n\n` +
      `${dataRows.length} baris\n` +
      `${headers.length} kolom\n\n` +
      `Data Agronomi lama di Supabase akan diganti dengan data baru.\n\n` +
      `Lanjutkan?`
    );

    if (!lanjut) {
      console.log("ℹ️ Upload Agronomi dibatalkan.");
      return;
    }

    /*
      =====================================================
      HAPUS DATA LAMA
      =====================================================
    */

    console.log("🗑️ Menghapus data Agronomi lama...");

    const { error: deleteError } = await qcSupabase
      .from("agronomi_data")
      .delete()
      .neq("id", 0);

    if (deleteError) {
      console.error(
        "❌ Gagal menghapus data Agronomi lama:",
        deleteError
      );

      alert(
        "Gagal menghapus data Agronomi lama.\n\n" +
        "Cek Console untuk detail error."
      );

      return;
    }

    console.log("✅ Data Agronomi lama berhasil dihapus.");

    /*
      =====================================================
      SIAPKAN DATA UNTUK SUPABASE
      =====================================================
    */

    const rowsToInsert = dataRows.map((row, index) => ({
      row_data: row,
      headers: headers,
      row_formats: dataFormats[index]
    }));

    /*
      =====================================================
      UPLOAD BERTAHAP
      =====================================================
    */

    const chunkSize = 500;

    for (let i = 0; i < rowsToInsert.length; i += chunkSize) {

      const chunk = rowsToInsert.slice(
        i,
        i + chunkSize
      );

      console.log(
        `📤 Upload Agronomi ${i + 1} - ` +
        `${Math.min(
          i + chunk.length,
          rowsToInsert.length
        )}`
      );

      const { error: insertError } = await qcSupabase
        .from("agronomi_data")
        .insert(chunk);

      if (insertError) {
        console.error(
          "❌ Gagal upload Agronomi:",
          insertError
        );

        alert(
          "Upload Agronomi gagal.\n\n" +
          "Cek Console untuk detail error."
        );

        return;
      }
    }

    console.log("✅ Upload Agronomi berhasil.");

    alert(
      `Upload Agronomi berhasil!\n\n` +
      `${dataRows.length} data berhasil disimpan.`
    );

    /*
      =====================================================
      AMBIL ULANG DATA DARI SUPABASE
      =====================================================
    */

    const latestRows = await getAgronomiFromSupabase();

    console.log(
      "📊 Data Agronomi setelah upload:",
      latestRows.length
    );

    renderAgronomi(latestRows);

  } catch (error) {

    console.error(
      "❌ Error import Agronomi:",
      error
    );

    alert(
      "Terjadi kesalahan saat membaca file Excel.\n\n" +
      "Cek Console untuk detail error."
    );
  }
}


function getQuarterFromMonth(monthValue) {
  const month = String(monthValue ?? "")
    .trim()
    .toLowerCase();

  const monthMap = {
    jan: 1, januari: 1, january: 1,
    feb: 2, februari: 2, february: 2,
    mar: 3, maret: 3, march: 3,
    apr: 4, april: 4,
    mei: 5, may: 5,
    jun: 6, juni: 6, june: 6,
    jul: 7, juli: 7, july: 7,
    agu: 8, agustus: 8, aug: 8, august: 8,
    sep: 9, september: 9,
    okt: 10, oktober: 10, oct: 10, october: 10,
    nov: 11, november: 11,
    des: 12, desember: 12, dec: 12, december: 12
  };

  // Mendukung format seperti Jan'26 atau Jan 2026
  const key = month.match(/^[a-z]+/)?.[0];
  const monthNumber = monthMap[key];

  if (!monthNumber) return null;

  
  if (monthNumber <= 3) return "Q1";
  if (monthNumber <= 5) return "Q2";
  if (monthNumber <= 9) return "Q3";
  return "Q4";
}

function buildAgronomiQuarterData(rows, year, age) {

  const config = {
    "2PSFC": {
      status: "PSFC",
      umur: 2,
      columns: {
        downGrade: 26,
        underStandard: 27,
        standard: 28,
        satisfactory: 29
      }
    },

    "4PSFC": {
      status: "PSFC",
      umur: 4,
      columns: {
        downGrade: 31,
        underStandard: 32,
        standard: 33,
        satisfactory: 34
      }
    },

    "4PSSC": {
      status: "PSSC",
      umur: 4,
      columns: {
        downGrade: 36,
        underStandard: 37,
        standard: 38,
        satisfactory: 39
      }
    }
  };

  const selected = config[age];

  if (!selected) {
    console.warn("⚠️ Umur Agronomi tidak dikenali:", age);
    return {};
  }

  const result = {
    Q1: {},
    Q2: {},
    Q3: {},
    Q4: {}
  };

  ["Q1", "Q2", "Q3", "Q4"].forEach(q => {

    ["PG1", "PG2", "PG3", "PG4"].forEach(pg => {

      result[q][pg] = {
        downGrade: [],
        underStandard: [],
        standard: [],
        satisfactory: []
      };

    });

  });
  console.log("TOTAL BARIS AGRONOMI:", rows.length);
  console.log("CONTOH DATA AGRONOMI:", rows.slice(0, 5));

  rows.forEach(row => {

    const values = Array.isArray(row.values)
      ? row.values
      : [];
      if (row === rows[0]) {
  console.table(
    row.headers.map((header, index) => ({
      index,
      header,
      value: values[index]
    }))
  );
}

    const rowYear = String(values[5] ?? "").trim();
    const pg = String(values[9] ?? "").trim();
    const status = String(values[11] ?? "").trim().toUpperCase();
    const umur = Number(values[12]);
    const quarter = getQuarterFromMonth(values[4]);

    if (!quarter) return;

    // Filter tahun
    if (
      year !== "all" &&
      rowYear !== String(year)
    ) {
      return;
    }

    // Filter umur + status
    if (status !== selected.status) {
      return;
    }

    if (umur !== selected.umur) {
      return;
    }

    // Hanya PG1 - PG4
    if (!["PG1", "PG2", "PG3", "PG4"].includes(pg)) {
      return;
    }


    const getNumber = index => {
      const rawValue = values[index];

      // Sel kosong harus diabaikan, bukan dihitung sebagai 0
      if (
        rawValue === null ||
        rawValue === undefined ||
        String(rawValue).trim() === ""
      ) {
        return null;
      }

      const value = Number(rawValue);

      if (!Number.isFinite(value)) {
        return null;
      }

      return value;
    };

    const downGrade =
      getNumber(selected.columns.downGrade);
      if (quarter === "Q1" && pg === "PG1") {
  console.log("🔬 DETAIL Q1 PG1:", {
    tahun: rowYear,
    bulan: values[4],
    minggu: values[3],
    pg,
    status,
    umur,
    downGrade: getNumber(selected.columns.downGrade),
    underStandard: getNumber(selected.columns.underStandard),
    standard: getNumber(selected.columns.standard),
    satisfactory: getNumber(selected.columns.satisfactory)
  });
}

    const underStandard =
      getNumber(selected.columns.underStandard);

    const standard =
      getNumber(selected.columns.standard);

    const satisfactory =
      getNumber(selected.columns.satisfactory);

      if (
  year === "2026" &&
  age === "2PSFC" &&
  quarter === "Q1" &&
  pg === "PG1"
) {
  console.log("DATA YANG DIHITUNG:", {
    tahun: rowYear,
    bulan: values[4],
    minggu: values[3],
    status,
    umur,
    downGrade
  });
}
    // 0 tetap dimasukkan karena 0% adalah data valid
    if (downGrade !== null) {
      result[quarter][pg].downGrade.push(downGrade);
    }

    if (underStandard !== null) {
      result[quarter][pg].underStandard.push(underStandard);
    }

    if (standard !== null) {
      result[quarter][pg].standard.push(standard);
    }

    if (satisfactory !== null) {
      result[quarter][pg].satisfactory.push(satisfactory);
    }

  });

  const average = values => {

    if (!values.length) {
      return null;
    }

    const total = values.reduce(
      (sum, value) => sum + value,
      0
    );

    return total / values.length;
  };

  const finalData = {};

  ["Q1", "Q2", "Q3", "Q4"].forEach(q => {

    finalData[q] = {};

    ["PG1", "PG2", "PG3", "PG4"].forEach(pg => {

      finalData[q][pg] = {

        downGrade:
          average(result[q][pg].downGrade),

        underStandard:
          average(result[q][pg].underStandard),

        standard:
          average(result[q][pg].standard),

        satisfactory:
          average(result[q][pg].satisfactory)

      };

    });

  });
  
  console.log("🔎 CEK Q1 PG1:", {
    jumlahDownGrade: result.Q1.PG1.downGrade.length,
    nilaiDownGrade: result.Q1.PG1.downGrade,
    rataRataDownGrade: finalData.Q1.PG1.downGrade,

    jumlahUnderStandard: result.Q1.PG1.underStandard.length,
    nilaiUnderStandard: result.Q1.PG1.underStandard,
    rataRataUnderStandard: finalData.Q1.PG1.underStandard
  });

  console.log("📊 DATA QUARTAL AGRONOMI:", {
    tahun: year,
    umur: age,
    data: finalData
  });
  console.log("🔎 PEMERIKSAAN RATA-RATA:", {
  tahun: year,
  umur: age,
  q1Pg1: {
    jumlah: result.Q1.PG1.downGrade.length,
    total: result.Q1.PG1.downGrade.reduce(
      (sum, value) => sum + value,
      0
    ),
    rataRata: finalData.Q1.PG1.downGrade
  }
});

  return finalData;
}


function renderAgronomiCharts(rows) {
  const yearFilter = document.getElementById("agronomiYearFilter");
  const ageFilter = document.getElementById("agronomiAgeFilter");
  const grid = document.getElementById("agronomiChartGrid");

  if (!grid) return;

  rows = Array.isArray(rows) ? rows : [];

  const ageOptions = [
    { key: "2PSFC", label: "2PSFC" },
    { key: "4PSFC", label: "4PSFC" },
    { key: "4PSSC", label: "4PSSC" }
  ];

  const metrics = [
  {
    key: "downGrade",
    title: "Down Grade",
    subtitles: {
      "2PSFC": "≤ 13 cm",
      "4PSFC": "< 36 cm",
      "4PSSC": "< 28 cm"
    }
  },
  {
    key: "underStandard",
    title: "Under Standard",
    subtitles: {
      "2PSFC": "13–18,9 cm",
      "4PSFC": "36–42,9 cm",
      "4PSSC": "28–33 cm"
    }
  },
  {
    key: "standard",
    title: "Standard",
    subtitles: {
      "2PSFC": "19–20,9 cm",
      "4PSFC": "43–45,9 cm",
      "4PSSC": "34–36 cm"
    }
  },
  {
    key: "satisfactory",
    title: "Satisfactory",
    subtitles: {
      "2PSFC": "≥ 21 cm",
      "4PSFC": "> 46 cm",
      "4PSSC": "> 36 cm"
    }
  }
];

  // Cari tahun terbaru yang tersedia pada data.
  const years = rows
    .map(row => String(row.values?.[5] ?? "").trim())
    .filter(year => /^\d{4}$/.test(year))
    .map(Number);

  const latestYear = years.length ? String(Math.max(...years)) : "";

  // Tahun terbaru menjadi default saat filter belum dipilih.
  if (yearFilter && !yearFilter.dataset.initialized) {
    if (latestYear) yearFilter.value = latestYear;
    yearFilter.dataset.initialized = "true";
  }

  const selectedYear = yearFilter?.value || latestYear;
  const selectedAge = ageFilter?.value || "all";

  // "all" berarti ketiga kelompok umur.
  const agesToShow = selectedAge === "all"
    ? ageOptions
    : ageOptions.filter(age => age.key === selectedAge);

  // Hapus grafik lama agar tidak menumpuk.
  grid.querySelectorAll("canvas").forEach(canvas => {
    const chart = Chart.getChart(canvas);
    if (chart) chart.destroy();
  });

  grid.innerHTML = "";

  if (!selectedYear) {
    grid.innerHTML = `
      <p class="table-empty">
        Belum ada data Agronomi yang memiliki informasi tahun.
      </p>`;
    return;
  }

  const yearRows = rows.filter(row =>
    String(row.values?.[5] ?? "").trim() === selectedYear
  );

  if (!yearRows.length) {
    grid.innerHTML = `
      <p class="table-empty">
        Belum ada data Agronomi untuk tahun ${selectedYear}.
      </p>`;
    return;
  }

  const labels = ["Q1", "Q2", "Q3", "Q4"];
  const pgColors = ["#176b87", "#ed7135", "#176b2c", "#159bd3"];

  let chartCount = 0;

  agesToShow.forEach(age => {
    const quarterData = buildAgronomiQuarterData(
      yearRows,
      selectedYear,
      age.key
    );

    metrics.forEach(metric => {
      const hasData = ["Q1", "Q2", "Q3", "Q4"].some(quarter =>
        ["PG1", "PG2", "PG3", "PG4"].some(pg => {
          const value = quarterData?.[quarter]?.[pg]?.[metric.key];
          return value !== null &&
            value !== undefined &&
            Number.isFinite(Number(value));
        })
      );

      if (!hasData) return;

      const card = document.createElement("div");
      card.className = "agronomi-chart-card";

      const heading = document.createElement("div");
      heading.className = "chart-card-title";

      const title = document.createElement("h3");
      title.textContent = `${metric.title} — ${age.label}`;

      const subtitle = document.createElement("span");
      subtitle.textContent = metric.subtitles[age.key] || "-";

      heading.append(title, subtitle);

      const wrap = document.createElement("div");
      wrap.className = "propping-chart-wrap";

      const canvas = document.createElement("canvas");
      canvas.id = `agronomi_${age.key}_${metric.key}`;

      wrap.appendChild(canvas);
      card.append(heading, wrap);
      grid.appendChild(card);

      const datasets = ["PG1", "PG2", "PG3", "PG4"].map((pg, index) => ({
        label: pg,
        data: labels.map(quarter => {
          const value = quarterData?.[quarter]?.[pg]?.[metric.key];
          return value === null || value === undefined
            ? null
            : Number((value * 100).toFixed(2));
        }),
        backgroundColor: [
  "rgba(23, 107, 135, 0.55)",
  "rgba(237, 113, 53, 0.55)",
  "rgba(23, 107, 44, 0.55)",
  "rgba(21, 155, 211, 0.55)"
][index]
      }));

      new Chart(canvas, {
        type: "bar",
        data: { labels, datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 18 } },
          
        plugins: {
          legend: { position: "bottom" },
          title: {
            display: true,
            text: `${metric.title} — ${age.label} (${selectedYear})`
          },
          tooltip: {
            callbacks: {
              label(context) {
                const value = context.raw;
                return value == null
                  ? `${context.dataset.label}: -`
                  : `${context.dataset.label}: ${value}%`;
              }
            }
          },
          
            datalabels: {
              display: true,
              anchor: "end",
              align: "top",
              formatter: value =>
                value == null ? "" : `${Number(value).toFixed(1)}%`,
              color: "#222",
              font: {
                weight: "bold",
                size: 10
              }
            }

        },
        scales: {
          y: {
            beginAtZero: true,
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              callback: value => `${value}%`
            }
          }
        }

        }
      });

      chartCount++;
    });
  });

  if (chartCount === 0) {
    grid.innerHTML = `
      <p class="table-empty">
        Belum ada data grafik untuk tahun ${selectedYear}
        dan kelompok umur yang dipilih.
      </p>`;
  }
}

// =========================================================
// AGRONOMI - RENDER TABEL
// =========================================================



function renderAgronomi(rows, page = 1) {
  const tbody = document.getElementById("agronomiTableBody");
  const thead = document.getElementById("agronomiTableHead");
  const recordCount = document.getElementById("agronomiRecordCount");
  const pagination = document.getElementById("agronomiPagination");

  if (!tbody || !thead) return;

  const PAGE_SIZE = 50;

  tbody.innerHTML = "";
  thead.innerHTML = "";

  if (pagination) pagination.innerHTML = "";

  if (!Array.isArray(rows) || !rows.length) {
    if (recordCount) recordCount.textContent = "0";

    tbody.innerHTML = `
      <tr>
        <td colspan="48" class="table-empty">
          Tidak ada data Agronomi.
        </td>
      </tr>`;

    return;
  }

  const selectedYear =
    document.getElementById("agronomiYearFilter")?.value || "all";

  const selectedPG =
    document.getElementById("agronomiPGFilter")?.value || "all";

  const selectedWilayah =
    document.getElementById("agronomiWilayahFilter")?.value || "all";

  const selectedWeek =
    document.getElementById("agronomiWeekFilter")?.value || "all";

  // FILTER DATA
  const filteredRows = rows.filter(row => {
    const v = row.values || [];

    return (
      (selectedYear === "all" ||
        String(v[5] ?? "").trim() === selectedYear) &&

      (selectedPG === "all" ||
        String(v[9] ?? "").trim() === selectedPG) &&

      (selectedWilayah === "all" ||
        String(v[7] ?? "").trim() === selectedWilayah) &&

      (selectedWeek === "all" ||
        String(v[3] ?? "").trim() === selectedWeek)
    );
  });

  const headers = rows[0]?.headers || [];

  // HEADER TABEL
  const headerRow = document.createElement("tr");

  headers.forEach(header => {
    const th = document.createElement("th");
    th.textContent = header || "-";
    headerRow.appendChild(th);
  });

  const actionHead = document.createElement("th");
  actionHead.textContent = "Aksi";
  headerRow.appendChild(actionHead);

  thead.appendChild(headerRow);

  if (!filteredRows.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${headers.length + 1}" class="table-empty">
          Tidak ada data yang sesuai dengan filter.
        </td>
      </tr>`;

    if (recordCount) recordCount.textContent = "0";

    return;
  }

  // PAGINATION
  const totalRows = filteredRows.length;
  const totalPages = Math.ceil(totalRows / PAGE_SIZE);

  page = Math.max(1, Math.min(page, totalPages));

  const startIndex = (page - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalRows);

  const pageRows = filteredRows.slice(startIndex, endIndex);

  // TAMPILKAN JUMLAH DATA
  if (recordCount) {
    recordCount.textContent = totalRows.toLocaleString("id-ID");
  }

  // RENDER BARIS MENGGUNAKAN DOCUMENT FRAGMENT
  const fragment = document.createDocumentFragment();

  pageRows.forEach(row => {
    const tr = document.createElement("tr");

    (row.values || []).forEach((value, index) => {
      const td = document.createElement("td");
      const format = row.formats?.[index] || "General";

      if (value === null || value === undefined || value === "") {
        td.textContent = "";
      } else if (
        typeof value === "number" &&
        format !== "General"
      ) {
        try {
          td.textContent = XLSX.SSF.format(format, value);
        } catch (error) {
          td.textContent = value;
        }
      } else {
        td.textContent = value;
      }

      tr.appendChild(td);
    });

    // KOLOM AKSI
    const actionTd = document.createElement("td");
    actionTd.className = "table-actions";

    if (staff()) {
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-light";
      editBtn.textContent = "✏️ Edit";
      editBtn.addEventListener("click", () => editAgronomiRow(row));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "🗑️ Hapus";
      deleteBtn.addEventListener("click", () => deleteAgronomiRow(row));

      actionTd.append(editBtn, deleteBtn);
    } else {
      actionTd.textContent = "—";
    }

    tr.appendChild(actionTd);
    fragment.appendChild(tr);
  });

  tbody.appendChild(fragment);

  // TOMBOL PAGINATION
  renderTablePagination({
    container: pagination,
    page,
    totalPages,
    startIndex,
    endIndex,
    totalRows,
    onPageChange: nextPage => renderAgronomi(rows, nextPage)
  });
}



async function editAgronomiRow(row) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas terlebih dahulu.");
    return;
  }

  const headers = row.headers || [];
  const values = [...(row.values || [])];

  // Form edit dibuat sesuai semua kolom Excel.
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.style.display = "flex";
  modal.style.zIndex = "9999";

  const dialog = document.createElement("div");
  dialog.className = "modal-dialog";
  dialog.style.maxHeight = "85vh";
  dialog.style.overflowY = "auto";

  const title = document.createElement("h2");
  title.textContent = "Edit Data Agronomi";

  const description = document.createElement("p");
  description.textContent = "Perubahan akan disimpan ke Supabase.";

  const form = document.createElement("form");
  const fields = [];

  headers.forEach((header, index) => {
    const label = document.createElement("label");
    label.textContent = header || `Kolom ${index + 1}`;

    const input = document.createElement("input");
    input.type = "text";
    input.value = String(values[index] ?? "");
    input.style.width = "100%";
    input.style.marginBottom = "12px";

    fields.push(input);
    form.append(label, input);
  });

  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "btn btn-primary";
  saveBtn.textContent = "💾 Simpan Perubahan";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn-light";
  cancelBtn.textContent = "Batal";
  cancelBtn.style.marginLeft = "8px";
  cancelBtn.addEventListener("click", () => modal.remove());

  form.append(saveBtn, cancelBtn);
  dialog.append(title, description, form);
  modal.appendChild(dialog);
  document.body.appendChild(modal);

  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!staff()) {
      alert("Sesi Petugas tidak aktif. Silakan login kembali.");
      return;
    }

    const updatedValues = fields.map(input => input.value);

    if (!confirm("Simpan perubahan data Agronomi ini?")) return;

    saveBtn.disabled = true;
    saveBtn.textContent = "Menyimpan...";

    const { error } = await qcSupabase
      .from("agronomi_data")
      .update({ row_data: updatedValues })
      .eq("id", row.id);

    if (error) {
      console.error("Gagal mengedit Agronomi:", error);
      alert("Data gagal diperbarui. Periksa Console dan policy UPDATE.");
      saveBtn.disabled = false;
      saveBtn.textContent = "💾 Simpan Perubahan";
      return;
    }

    modal.remove();

    const refreshedRows = await getAgronomiFromSupabase();
    updateAgronomiTableFilters(refreshedRows);
    renderAgronomi(refreshedRows);
    renderAgronomiCharts(refreshedRows);

    alert("Data Agronomi berhasil diperbarui.");
  });
}

async function deleteAgronomiRow(row) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas terlebih dahulu.");
    return;
  }

  if (!confirm("Yakin ingin menghapus baris data Agronomi ini?")) return;

  const { error } = await qcSupabase
    .from("agronomi_data")
    .delete()
    .eq("id", row.id);

  if (error) {
    console.error("Gagal menghapus Agronomi:", error);
    alert("Data gagal dihapus. Periksa Console dan policy DELETE.");
    return;
  }

  const refreshedRows = await getAgronomiFromSupabase();
  updateAgronomiTableFilters(refreshedRows);
  renderAgronomi(refreshedRows);
  renderAgronomiCharts(refreshedRows);

  alert("Data Agronomi berhasil dihapus.");
}

function showAgronomiLoading() {

  const tbody = document.getElementById("agronomiTableBody");

  if (!tbody) return;

  tbody.innerHTML = `
    <tr>
      <td colspan="47" class="agronomi-loading">
        Memuat data Agronomi...
      </td>
    </tr>
  `;
}


function updateAgronomiTableFilters(rows) {
  const yearFilter = document.getElementById("agronomiYearFilter");
  const pgFilter = document.getElementById("agronomiPGFilter");
  const wilayahFilter = document.getElementById("agronomiWilayahFilter");
  const weekFilter = document.getElementById("agronomiWeekFilter");

  if (!pgFilter || !wilayahFilter || !weekFilter) return;

  const selectedYear = yearFilter?.value || "all";
  const selectedPG = pgFilter.value || "all";
  const selectedWilayah = wilayahFilter.value || "all";
  const selectedWeek = weekFilter.value || "all";

  // 1. Data mengikuti Tahun
  const rowsByYear = rows.filter(row => {
    const v = row.values || [];
    return selectedYear === "all" ||
      String(v[5] ?? "").trim() === selectedYear;
  });

  // 2. Dropdown PG mengikuti Tahun
  const pgSet = new Set(
    rowsByYear
      .map(row => String(row.values?.[9] ?? "").trim())
      .filter(Boolean)
  );

  pgFilter.innerHTML = '<option value="all">Semua PG</option>';

  [...pgSet].sort().forEach(pg => {
    pgFilter.add(new Option(pg, pg));
  });

  pgFilter.value =
    selectedPG === "all" || pgSet.has(selectedPG)
      ? selectedPG
      : "all";

  // 3. Data mengikuti Tahun + PG
  const rowsByPG = rowsByYear.filter(row => {
    const pg = String(row.values?.[9] ?? "").trim();
    return pgFilter.value === "all" || pg === pgFilter.value;
  });

  // 4. Dropdown Wilayah mengikuti Tahun + PG
  const wilayahSet = new Set(
    rowsByPG
      .map(row => String(row.values?.[7] ?? "").trim())
      .filter(Boolean)
  );

  wilayahFilter.innerHTML =
    '<option value="all">Semua Wilayah</option>';

  [...wilayahSet].sort().forEach(wilayah => {
    wilayahFilter.add(new Option(wilayah, wilayah));
  });

  wilayahFilter.value =
    selectedWilayah === "all" || wilayahSet.has(selectedWilayah)
      ? selectedWilayah
      : "all";

  // 5. Data mengikuti Tahun + PG + Wilayah
  const rowsByWilayah = rowsByPG.filter(row => {
    const wilayah = String(row.values?.[7] ?? "").trim();
    return wilayahFilter.value === "all" ||
      wilayah === wilayahFilter.value;
  });

  // 6. Dropdown Week mengikuti Tahun + PG + Wilayah
  const weekSet = new Set(
    rowsByWilayah
      .map(row => String(row.values?.[3] ?? "").trim())
      .filter(Boolean)
  );

  weekFilter.innerHTML = '<option value="all">Semua Week</option>';

  [...weekSet].sort((a, b) => {
    const numA = parseInt(a);
    const numB = parseInt(b);

    if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
    return a.localeCompare(b);
  }).forEach(week => {
    weekFilter.add(new Option(week, week));
  });

  weekFilter.value =
    selectedWeek === "all" || weekSet.has(selectedWeek)
      ? selectedWeek
      : "all";
}

let agronomiDownGradeChart = null;
let agronomiUnderStandardChart = null;
let agronomiStandardChart = null;
let agronomiSatisfactoryChart = null;

// =========================================================
// AGRONOMI - SETUP HALAMAN
// =========================================================

async function setupAgronomi() {
  console.log("🌿 setupAgronomi aktif");

  // Tampilkan kondisi kosong/loading dulu
  showAgronomiLoading();

  const rows = await getAgronomiFromSupabase();

  console.log("📊 Data Agronomi dari Supabase:", rows.length);

  updateAgronomiTableFilters(rows);

  // =====================================================
  // UPLOAD EXCEL AGRONOMI
  // =====================================================

  const uploadBtn =
    document.getElementById("uploadExcelBtn");

  const excelInput =
    document.getElementById("excelFileInput");


  if (uploadBtn && excelInput) {

    uploadBtn.addEventListener("click", () => {

      // Cek login Petugas
      if (
        localStorage.getItem(LOGIN_KEY) !== "true"
      ) {

        alert(
          "Silakan login sebagai Petugas terlebih dahulu."
        );

        return;
      }


      excelInput.click();

    });


    excelInput.addEventListener(
      "change",
      async (event) => {

        const file =
          event.target.files?.[0];


        if (!file) return;


        await importAgronomi(file);


        // Supaya file yang sama
        // bisa dipilih lagi
        excelInput.value = "";

      }
    );

  }


  // =====================================================
  // TAMPILKAN DATA
  // =====================================================

  renderAgronomi(rows);
  renderAgronomiCharts(rows);


  // =====================================================
  // FILTER
  // =====================================================

  const yearFilter =
    document.getElementById(
      "agronomiYearFilter"
    );


  const ageFilter =
    document.getElementById(
      "agronomiAgeFilter"
    );


  const resetFilter =
    document.getElementById(
      "agronomiResetFilters"
    );


  
  yearFilter?.addEventListener("change", () => {
    console.log("📅 Tahun Agronomi:", yearFilter.value);

    // Perbarui pilihan filter tabel berdasarkan tahun
    updateAgronomiTableFilters(rows);

    // Tampilkan tabel dan grafik sesuai tahun terpilih
    renderAgronomi(rows);
    renderAgronomiCharts(rows);
  });



  ageFilter?.addEventListener("change", () => {

    console.log(
      "🌿 Umur Analisis:",
      ageFilter.value
    );

    // Umur Analisis hanya memengaruhi grafik
    renderAgronomiCharts(rows);

  });

  resetFilter?.addEventListener(
    "click",
    () => {

      if (yearFilter) {
        yearFilter.value = "all";
      }


      if (ageFilter) {
        ageFilter.value = "all";
      }


      renderAgronomi(rows);
      renderAgronomiCharts(rows);

    }
  );

    // =====================================================
  // FILTER TABEL: PG + WILAYAH + WEEK
  // =====================================================

  const pgFilter =
    document.getElementById("agronomiPGFilter");

  const wilayahFilter =
    document.getElementById("agronomiWilayahFilter");

  const weekFilter =
    document.getElementById("agronomiWeekFilter");

  const tableReset =
    document.getElementById("agronomiTableReset");

  [pgFilter, wilayahFilter, weekFilter].forEach(filter => {
  filter?.addEventListener("change", () => {

    // Update pilihan dropdown berdasarkan filter sebelumnya
    updateAgronomiTableFilters(rows);

    // Tampilkan tabel sesuai filter terbaru
    renderAgronomi(rows);

  });
});

  tableReset?.addEventListener("click", () => {
    if (pgFilter) pgFilter.value = "all";
    if (wilayahFilter) wilayahFilter.value = "all";
    if (weekFilter) weekFilter.value = "all";

    renderAgronomi(rows);
  });

  // =====================================================
  // DOKUMENTASI AGRONOMI
  // =====================================================

  const documentationUploadBtn =
    document.getElementById("agronomiDocumentationUploadBtn");

  const documentationInput =
    document.getElementById("agronomiDocumentationInput");

  const documentationSearch =
    document.getElementById("agronomiDocumentationSearch");

  // Tampilkan tombol hanya untuk Petugas
  if (documentationUploadBtn) {
    documentationUploadBtn.style.display =
      localStorage.getItem(LOGIN_KEY) === "true"
        ? ""
        : "none";
  }

  // Klik tombol Upload Foto
  documentationUploadBtn?.addEventListener("click", () => {
    if (!staff()) {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      return;
    }

    documentationInput?.click();
  });

  // Proses file yang dipilih
  documentationInput?.addEventListener("change", async (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) return;

    if (!staff()) {
      alert("Silakan login sebagai Petugas terlebih dahulu.");
      documentationInput.value = "";
      return;
    }

    const keterangan = prompt(
      "Masukkan keterangan untuk foto dokumentasi Agronomi:"
    );

    if (keterangan === null || !keterangan.trim()) {
      alert("Upload dibatalkan. Keterangan foto wajib diisi.");
      documentationInput.value = "";
      return;
    }

    let berhasil = 0;

    for (const file of files) {
      try {
        const fotoUrl = await uploadAgronomiDocumentation(file);

        if (!fotoUrl) continue;

        const { error } = await qcSupabase
          .from("agronomi_documentation")
          .insert({
            foto_url: fotoUrl,
            keterangan: keterangan.trim()
          });

        if (error) {
          console.error("Gagal menyimpan data foto:", error);
          alert("Foto terunggah, tetapi data gagal disimpan: " + error.message);
          continue;
        }

        berhasil++;
      } catch (error) {
        console.error("Gagal upload dokumentasi Agronomi:", error);
      }
    }

    documentationInput.value = "";

    if (berhasil > 0) {
      alert(`${berhasil} foto dokumentasi Agronomi berhasil disimpan.`);
    } else {
      alert("Belum ada foto yang berhasil disimpan.");
    }

    await loadAgronomiDocumentation(
      documentationSearch?.value || ""
    );
  });

  // Pencarian dokumentasi
  documentationSearch?.addEventListener("input", () => {
    loadAgronomiDocumentation(documentationSearch.value);
  });

  // Muat galeri saat halaman dibuka
  await loadAgronomiDocumentation(
    documentationSearch?.value || ""
  );

}


/* =========================================
   PREVIEW FOTO DOKUMENTASI
   Berlaku untuk Bibit dan Propping
========================================= */

(function initDocumentationPhotoPreview() {
  // Hindari memasang event listener berulang
  if (window.documentationPreviewInitialized) return;
  window.documentationPreviewInitialized = true;

  // Buat modal preview satu kali
  const modal = document.createElement("div");

  modal.id = "documentationPhotoPreview";

  modal.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(0, 0, 0, 0.88);
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
  `;

  modal.innerHTML = `
    <button
      type="button"
      id="documentationPreviewClose"
      aria-label="Tutup foto"
      style="
        position:absolute;
        top:15px;
        right:20px;
        width:44px;
        height:44px;
        border:0;
        border-radius:50%;
        background:white;
        color:#173f2a;
        font-size:30px;
        cursor:pointer;
      "
    >×</button>

    <img
      id="documentationPreviewImage"
      alt="Foto dokumentasi"
      style="
        display:block;
        max-width:95%;
        max-height:85vh;
        object-fit:contain;
        border-radius:8px;
        box-shadow:0 8px 30px rgba(0,0,0,.4);
      "
    >
  `;

  document.body.appendChild(modal);

  const previewImage = modal.querySelector(
    "#documentationPreviewImage"
  );

  function closePreview() {
    modal.style.display = "none";
    previewImage.removeAttribute("src");
  }

  // Klik foto di galeri Bibit atau Propping
  document.addEventListener("click", function (event) {
    const image = event.target.closest(
      "#bibitDocumentationGrid img, " +
      "#proppingDocumentationGrid img"
    );

    if (!image) return;

    if (!image.src) return;

    event.preventDefault();

    previewImage.src = image.src;
    previewImage.alt = image.alt || "Foto dokumentasi";

    modal.style.display = "flex";
  });

  // Tombol X
  modal.querySelector(
    "#documentationPreviewClose"
  ).addEventListener("click", closePreview);

  // Klik area gelap di luar foto
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closePreview();
    }
  });

  // Tombol Escape pada keyboard
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      modal.style.display === "flex"
    ) {
      closePreview();
    }
  });
})();

// DOKUMENTASI BUD INJECTION
const BI_DOC_BUCKET = "qc-documentation";
const BI_DOC_FOLDER = "bi-documentation";
const BI_DOC_TABLE = "bi_documentation";
let biDocumentationRows = [];

function getBIDocClient() {
  if (
    typeof qcSupabase === "undefined" ||
    !qcSupabase ||
    typeof qcSupabase.from !== "function"
  ) {
    throw new Error("Client Supabase qcSupabase belum tersedia.");
  }

  return qcSupabase;
}

async function loadBIDocumentation() {
  const grid = document.getElementById("biDocumentationGrid");
  const info = document.getElementById("biDocumentationInfo");

  if (!grid) return;

  try {
    const client = getBIDocClient();

    grid.innerHTML = `
      <div class="documentation-empty">Memuat dokumentasi...</div>
    `;

    const { data, error } = await client
      .from(BI_DOC_TABLE)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    biDocumentationRows = data || [];
    renderBIDocumentation();

    if (info) {
      info.textContent =
        `${biDocumentationRows.length} dokumentasi tersimpan.`;
    }
  } catch (error) {
    console.error("Gagal memuat dokumentasi BI:", error);

    grid.innerHTML = `
      <div class="documentation-empty">
        Dokumentasi gagal dimuat: ${escapeBIDocText(error.message)}
      </div>
    `;
  }
}

function escapeBIDocText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderBIDocumentation() {
  const grid = document.getElementById("biDocumentationGrid");
  const search = document.getElementById("biDocumentationSearch");

  if (!grid) return;

  const keyword = (search?.value || "").trim().toLowerCase();

  const filtered = biDocumentationRows.filter(row =>
    (row.keterangan || "").toLowerCase().includes(keyword)
  );

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="documentation-empty">
        ${keyword
          ? "Dokumentasi tidak ditemukan."
          : "Belum ada dokumentasi foto."}
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(row => `
    <article class="documentation-card">
      <img
        src="${escapeBIDocText(row.foto_url || "")}"
        alt="${escapeBIDocText(row.keterangan || "Dokumentasi Bud Injection")}"
        loading="lazy"
      >

      <div class="documentation-card-body">
        <p>${escapeBIDocText(row.keterangan || "Tanpa keterangan")}</p>

        <small>
          ${row.created_at
            ? new Date(row.created_at).toLocaleDateString("id-ID")
            : ""}
        </small>

        ${typeof staff === "function" && staff() ? `
          <button
            type="button"
            class="documentation-delete-btn"
            data-delete-bi-doc="${row.id}"
          >Hapus</button>
        ` : ""}
      </div>
    </article>
  `).join("");
}

function initBIDocumentation() {
  const uploadBtn =
    document.getElementById("biDocumentationUploadBtn");
  const fileInput =
    document.getElementById("biDocumentationInput");
  const searchInput =
    document.getElementById("biDocumentationSearch");
  const grid =
    document.getElementById("biDocumentationGrid");

  if (!uploadBtn || !fileInput || !grid) return;

  // Hindari memasang event listener berulang.
  if (uploadBtn.dataset.biDocReady === "true") return;
  uploadBtn.dataset.biDocReady = "true";

  uploadBtn.addEventListener("click", () => {
    if (typeof staff === "function" && !staff()) {
      alert("Silakan login sebagai petugas untuk mengunggah foto.");
      return;
    }

    fileInput.click();
  });

  searchInput?.addEventListener("input", renderBIDocumentation);

  fileInput.addEventListener("change", async () => {
    const files = Array.from(fileInput.files || []);
    if (!files.length) return;

    if (typeof staff === "function" && !staff()) {
      alert("Silakan login sebagai petugas.");
      fileInput.value = "";
      return;
    }

    uploadBtn.disabled = true;

    try {
      const client = getBIDocClient();

      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          throw new Error(`${file.name} bukan file gambar.`);
        }

        const keterangan = prompt(
          `Masukkan keterangan foto:\n${file.name}`,
          ""
        );

        if (keterangan === null) continue;

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniqueId = crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}_${Math.random().toString(36).slice(2)}`;

        const path = `${BI_DOC_FOLDER}/${Date.now()}_${uniqueId}_${safeName}`;

        const { error: uploadError } = await client.storage
          .from(BI_DOC_BUCKET)
          .upload(path, file, {
            upsert: false,
            contentType: file.type
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = client.storage
          .from(BI_DOC_BUCKET)
          .getPublicUrl(path);

        const { error: insertError } = await client
          .from(BI_DOC_TABLE)
          .insert([{
            foto_url: urlData.publicUrl,
            keterangan: keterangan.trim()
          }]);

        if (insertError) {
          await client.storage.from(BI_DOC_BUCKET).remove([path]);
          throw insertError;
        }
      }

      await loadBIDocumentation();
      alert("Upload dokumentasi selesai.");
    } catch (error) {
      console.error("Upload dokumentasi BI gagal:", error);
      alert(`Upload gagal: ${error.message}`);
    } finally {
      uploadBtn.disabled = false;
      fileInput.value = "";
    }
  });

  grid.addEventListener("click", async event => {
    const button = event.target.closest("[data-delete-bi-doc]");
    if (!button) return;

    if (typeof staff === "function" && !staff()) {
      alert("Silakan login sebagai petugas.");
      return;
    }

    const id = button.dataset.deleteBiDoc;
    const row = biDocumentationRows.find(
      item => String(item.id) === String(id)
    );

    if (!row || !confirm("Hapus dokumentasi ini?")) return;

    try {
      const client = getBIDocClient();

      const { error } = await client
        .from(BI_DOC_TABLE)
        .delete()
        .eq("id", id);

      if (error) throw error;

      await loadBIDocumentation();

      alert(
        "Data dokumentasi dihapus. File foto di Storage belum ikut dihapus."
      );
    } catch (error) {
      console.error("Hapus dokumentasi BI gagal:", error);
      alert(`Gagal menghapus dokumentasi: ${error.message}`);
    }
  });

  loadBIDocumentation();
}


/* =========================================
   DASHBOARD AGRONOMI
   4 GRADE + FILTER UMUR
========================================= */

async function renderDashboardAgronomi() {
  const grid = document.getElementById(
    "dashboardAgronomiChartGrid"
  );

  const ageFilter = document.getElementById(
    "dashboardAgronomiAgeFilter"
  );

  const yearLabel = document.getElementById(
    "dashboardAgronomiYear"
  );

  if (!grid || !ageFilter) return;

  // Ambil data aktual dari Supabase
  grid.innerHTML = `
    <div class="chart-empty">Memuat data Agronomi...</div>
  `;

  let rows;

  try {
    rows = await getAgronomiFromSupabase();
  } catch (error) {
    console.error("Gagal memuat grafik Agronomi:", error);

    grid.innerHTML = `
      <div class="chart-empty">
        Data Agronomi gagal dimuat. Silakan muat ulang halaman.
      </div>
    `;
    return;
  }

  if (!rows.length) {
    grid.innerHTML = `
      <div class="chart-empty">
        Belum ada data Agronomi di Supabase.
      </div>
    `;
    return;
  }

  // Tentukan tahun terbaru dari data Agronomi
  const years = rows
    .map(row => Number(row.values?.[5]))
    .filter(year => Number.isInteger(year) && year > 0);

  if (!years.length) {
    grid.innerHTML = `
      <div class="chart-empty">
        Tahun pada data Agronomi tidak ditemukan.
      </div>
    `;
    return;
  }

  const latestAgronomiYear = String(Math.max(...years));

  if (yearLabel) {
    yearLabel.textContent = latestAgronomiYear;
  }

  // Simpan grafik agar dapat dihancurkan sebelum digambar ulang
  window.dashboardAgronomiCharts =
    window.dashboardAgronomiCharts || [];

  function drawCharts() {
    window.dashboardAgronomiCharts.forEach(chart => {
      try {
        chart.destroy();
      } catch (error) {
        console.warn("Grafik lama tidak dapat dihapus:", error);
      }
    });

    window.dashboardAgronomiCharts = [];
    grid.innerHTML = "";

    const selectedAge = ageFilter.value || "2PSFC";

    const metrics = [
      {
        key: "downGrade",
        title: "Down Grade"
      },
      {
        key: "underStandard",
        title: "Under Standard"
      },
      {
        key: "standard",
        title: "Standard"
      },
      {
        key: "satisfactory",
        title: "Satisfactory"
      }
    ];

    // Gunakan fungsi perhitungan Agronomi yang sudah ada
    const quarterData = buildAgronomiQuarterData(
      rows,
      latestAgronomiYear,
      selectedAge
    );

    if (!quarterData || !Object.keys(quarterData).length) {
      grid.innerHTML = `
        <div class="chart-empty">
          Data perhitungan Agronomi tidak tersedia.
        </div>
      `;
      return;
    }

    const quarters = ["Q1", "Q2", "Q3", "Q4"];
    const pgs = ["PG1", "PG2", "PG3", "PG4"];

    const colors = [
      "#176b87",
      "#ed7135",
      "#176b2c",
      "#159bd3"
    ];

    let chartCount = 0;

    metrics.forEach(metric => {
      const hasData = quarters.some(quarter =>
        pgs.some(pg => {
          const value =
            quarterData?.[quarter]?.[pg]?.[metric.key];

          return value !== null &&
            value !== undefined &&
            Number.isFinite(Number(value));
        })
      );

      if (!hasData) return;

      const card = document.createElement("div");
      card.className = "agronomi-chart-card";

      const heading = document.createElement("div");
      heading.className = "chart-card-title";

      const title = document.createElement("h3");
      title.textContent = metric.title;

      const subtitle = document.createElement("span");
      subtitle.textContent =
        `${selectedAge} • ${latestAgronomiYear}`;

      heading.append(title, subtitle);

      const wrap = document.createElement("div");
      wrap.className = "propping-chart-wrap";

      const canvas = document.createElement("canvas");
      canvas.id = `dashboardAgronomi_${metric.key}`;

      wrap.appendChild(canvas);
      card.append(heading, wrap);
      grid.appendChild(card);

      
      const datasets = pgs.map((pg, index) => ({
        label: pg,
        data: quarters.map(quarter => {
          const value =
            quarterData?.[quarter]?.[pg]?.[metric.key];

          return value === null || value === undefined
            ? null
            : Number((value * 100).toFixed(2));
        }),
        backgroundColor: [
          "rgba(23, 107, 135, 0.55)",
          "rgba(237, 113, 53, 0.55)",
          "rgba(23, 107, 44, 0.55)",
          "rgba(21, 155, 211, 0.55)"
        ][index]
      }));


      const chart = new Chart(canvas, {
        type: "bar",
        data: {
          labels: quarters,
          datasets
        },
        plugins: [ChartDataLabels],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: {
            padding: { top: 12 }
          },
          
          plugins: {
            legend: {
              position: "bottom"
            },
            datalabels: {
              display: true,
              anchor: "end",
              align: "top",
              offset: 2,
              color: "#374151",
              font: {
                size: 10,
                weight: "bold"
              },
              formatter: function(value) {
                return value === null || value === undefined
                  ? ""
                  : value + "%";
              }
            },
            tooltip: {
              callbacks: {
                label(context) {
                  const value = context.raw;
                  return value == null
                    ? `${context.dataset.label}: -`
                    : `${context.dataset.label}: ${value}%`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              min: 0,
              max: 100,
              ticks: {
                stepSize: 20,
                callback: value => `${value}%`
              }
            }
          }
        }
      });

      window.dashboardAgronomiCharts.push(chart);
      chartCount++;
    });

    if (!chartCount) {
      grid.innerHTML = `
        <div class="chart-empty">
          Belum ada data grafik untuk ${selectedAge}
          pada tahun ${latestAgronomiYear}.
        </div>
      `;
    }
  }

  // Pertama kali tampil: 2PSFC
  if (!ageFilter.dataset.dashboardInitialized) {
    ageFilter.value = "2PSFC";
    ageFilter.dataset.dashboardInitialized = "true";
  }

  // Gambar grafik awal
  drawCharts();

  // Ganti umur tanpa memuat ulang halaman
  if (!ageFilter.dataset.dashboardListener) {
    ageFilter.addEventListener("change", drawCharts);
    ageFilter.dataset.dashboardListener = "true";
  }
}


let dashboardBICharts = {};

async function renderDashboardBICharts() {
  const container = document.getElementById("dashboardBICharts");
  if (!container || typeof Chart === "undefined") return;

  const rows = await getBIFromSupabase();

  if (!rows.length) {
    container.innerHTML =
      '<div class="chart-empty">Belum ada data Bud Injection.</div>';
    return;
  }

  const validRows = rows.filter(row => Array.isArray(row.values));

  const years = validRows
    .map(row => Number(row.values[3]))
    .filter(year => Number.isFinite(year) && year > 0);

  if (!years.length) return;

  const latestYear = Math.max(...years);

  const yearRows = validRows.filter(
    row => Number(row.values[3]) === latestYear
  );

  function weekNumber(value) {
    const match = String(value ?? "").match(/\d+/);
    return match ? Number(match[0]) : 999;
  }

  const weeks = [...new Set(
    yearRows
      .map(row => String(row.values?.[1] ?? "").trim())
      .filter(Boolean)
  )].sort((a, b) => weekNumber(a) - weekNumber(b));

  const lastWeeks = weeks.slice(-5);

  const chartRows = yearRows.filter(row =>
    lastWeeks.includes(String(row.values?.[1] ?? "").trim())
  );

  const colors = [
    "#FF6384",
    "#FF9F40",
    "#FFCD56",
    "#4BC0C0",
    "#9966FF",
    "#A5A5A5",
    "#36A2EB"
  ];

  function toPercent(value) {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    const n = Number(value);
    if (!Number.isFinite(n)) return null;

    return n >= 0 && n <= 1 ? n * 100 : n;
  }

  function average(values) {
    const valid = values.filter(Number.isFinite);
    if (!valid.length) return null;

    return valid.reduce((sum, n) => sum + n, 0) / valid.length;
  }

  function injectedPercentage(matching) {
    return average(
      matching
        .map(row => toPercent(row.values?.[10]))
        .filter(value => value !== null)
    );
  }

  function drawInjectedChart(groupKey, groupIndex, canvasId) {
    const names = [...new Set(
      chartRows
        .map(row => String(row.values?.[groupIndex] ?? "").trim())
        .filter(Boolean)
    )].sort();

    const bars = names.map((name, i) => ({
      label: name,
      type: "bar",
      data: lastWeeks.map(week => {
        const matching = chartRows.filter(row =>
          String(row.values?.[groupIndex] ?? "").trim() === name &&
          String(row.values?.[1] ?? "").trim() === week
        );

        return injectedPercentage(matching);
      }),
      backgroundColor: colors[i % 4],
      borderColor: colors[i % 4],
      borderWidth: 1,
      order: 2
    }));

    const allPG = {
      label: "ALL PG",
      type: "line",
      data: lastWeeks.map(week =>
        injectedPercentage(chartRows.filter(row =>
          String(row.values?.[1] ?? "").trim() === week
        ))
      ),
      borderColor: "#36A2EB",
      backgroundColor: "#36A2EB",
      borderWidth: 3,
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0.3,
      fill: false,
      order: 1
    };

    const standard = {
      label: "Std 95%",
      type: "line",
      data: lastWeeks.map(() => 95),
      borderColor: "#9966FF",
      backgroundColor: "#9966FF",
      borderWidth: 3,
      borderDash: [8, 5],
      pointRadius: 0,
      pointHoverRadius: 0,
      fill: false,
      order: 0
    };

    const oldChart = dashboardBICharts[groupKey];
    if (oldChart) oldChart.destroy();

    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    dashboardBICharts[groupKey] = new Chart(canvas, {
      type: "bar",
      data: {
        labels: lastWeeks.map(week => `Week ${week}`),
        datasets: [...bars, standard, allPG]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false
        },
        
        datasets: {
          bar: {
            barPercentage: 0.55,
            categoryPercentage: 0.65
          }
        },
        scales: {
          y: {
            min: 0,
            max: 120,
            beginAtZero: true,
            bounds: "ticks",
            afterBuildTicks: axis => {
              axis.ticks = [0, 20, 40, 60, 80, 100, 120]
                .map(value => ({ value }));
            },
            ticks: {
              stepSize: 20,
              autoSkip: false,
              callback: value => `${value}%`
            },
            title: {
              display: true,
              text: "Persentase"
            }
          },
          x: {
            title: {
              display: true,
              text: "Periode"
            }
          }
        },
        plugins: {
          datalabels: {
            display: false
          },
          legend: {
            position: "bottom"
          },
          tooltip: {
            callbacks: {
              label(context) {
                const value = context.raw;
                return value == null
                  ? `${context.dataset.label}: -`
                  : `${context.dataset.label}: ${Number(value).toFixed(1)}%`;
              }
            }
          }
        }
      }
    });
  }

  drawInjectedChart(
    "pg",
    6,
    "dashboardBIPGInjectedChart"
  );

  drawInjectedChart(
    "wilayah",
    5,
    "dashboardBIWilayahInjectedChart"
  );
}

// =========================================================
// AMBIL DATA BUAH 10 MG DARI SUPABASE (UNTUK DASHBOARD)
// =========================================================
async function getBuah10mgFromSupabase() {
  if (!qcSupabase) return [];

  const allRows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await qcSupabase
      .from("buah_10mg_data")
      .select("id,row_data,headers")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) {
      console.error("Gagal mengambil data Buah 10 MG:", error);
      return [];
    }

    allRows.push(...(data || []));
    if (!data || data.length < pageSize) break;
    from += pageSize;
  }

  const headers = allRows[0]?.headers || [];
  return allRows.map(item => ({
    id: item.id,
    headers: headers,
    values: Array.isArray(item.row_data) ? item.row_data : []
  }));
}

let dashboardBuahChartInstances = {};

async function renderDashboardBuah() {
  const container = document.getElementById("dashboardBuahChartGrid");
  if (!container) return;

  const rows = await getBuah10mgFromSupabase();
  if (!rows.length) {
    container.innerHTML = '<div class="chart-empty" style="grid-column: 1 / -1; text-align: center; padding: 30px;">Belum ada data Buah 10 MG.</div>';
    return;
  }

  const sampleHeaders = rows[0].headers || [];
  const yearIdx = buah10mgColumnIndex(sampleHeaders, "Tahun");
  const pgIdx = buah10mgColumnIndex(sampleHeaders, "PG");
  const weekIdx = buah10mgColumnIndex(sampleHeaders, "Week Aktual") >= 0
    ? buah10mgColumnIndex(sampleHeaders, "Week Aktual")
    : buah10mgColumnIndex(sampleHeaders, "Week");

  const pembagiIdx = sampleHeaders.findIndex(h => h.toLowerCase().includes("jumlah hand") || h.toLowerCase().includes("total hand"));
  const pembilangIdx = sampleHeaders.findIndex(h => h.toLowerCase().includes("hand bersih"));

  // Cari Tahun Terbaru
  const years = rows
    .map(r => Number(r.values[yearIdx]))
    .filter(y => Number.isFinite(y) && y > 0);

  if (!years.length) return;
  const latestYear = String(Math.max(...years));

  const pgList = ["PG1", "PG2", "PG3", "PG4"];

  pgList.forEach(pgName => {
    const canvasId = `dashboardBuahChart${pgName}`;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const filteredRows = rows.filter(row => {
      const v = row.values || [];
      const yVal = yearIdx >= 0 ? String(v[yearIdx] ?? "").trim() : "";
      const pgVal = pgIdx >= 0 ? String(v[pgIdx] ?? "").trim() : "";
      return yVal === latestYear && pgVal === pgName;
    });

    const weekDataMap = {};
    filteredRows.forEach(row => {
      const v = row.values || [];
      const week = weekIdx >= 0 ? String(v[weekIdx] ?? "").trim() : "";
      if (!week) return;

      const handBersih = pembilangIdx >= 0 ? (parseFloat(String(v[pembilangIdx] ?? "0").replace(",", ".")) || 0) : 0;
      const jumlahHand = pembagiIdx >= 0 ? (parseFloat(String(v[pembagiIdx] ?? "0").replace(",", ".")) || 0) : 0;

      if (!weekDataMap[week]) weekDataMap[week] = { sumHand: 0, sumTotal: 0 };
      weekDataMap[week].sumHand += handBersih;
      weekDataMap[week].sumTotal += jumlahHand;
    });

    const sortedWeeks = Object.keys(weekDataMap).sort((a, b) => {
      const na = parseInt(a.replace(/\D/g, ""), 10);
      const nb = parseInt(b.replace(/\D/g, ""), 10);
      return (isNaN(na) || isNaN(nb)) ? a.localeCompare(b) : na - nb;
    });

    const last5Weeks = sortedWeeks.slice(-5);
    const dataValues = last5Weeks.map(wk => {
      const item = weekDataMap[wk];
      if (!item || item.sumTotal === 0) return 0;
      return Number(((item.sumHand / item.sumTotal) * 100).toFixed(1));
    });

    if (dashboardBuahChartInstances[pgName]) {
      dashboardBuahChartInstances[pgName].destroy();
    }

    dashboardBuahChartInstances[pgName] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: last5Weeks,
        datasets: [{
          label: `Hand Bersih ${pgName}`,
          data: dataValues,
          borderColor: '#185a39',
          backgroundColor: 'rgba(24, 90, 57, 0.1)',
          borderWidth: 2,
          pointBackgroundColor: '#185a39',
          pointRadius: 3,
          tension: 0.1,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: false },
          datalabels: {
            display: true,
            align: 'top',
            formatter: (val) => val + '%',
            font: { size: 10, weight: 'bold' },
            color: '#183026'
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` Hand bersih: ${ctx.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: { callback: (val) => val + '%' },
            grid: { color: '#edf1ee' }
          },
          x: { grid: { display: false } }
        }
      },
      plugins: [ChartDataLabels]
    });
  });

  // Render Top 5 Defect tepat setelah grafik kebersihan buah selesai
  requestAnimationFrame(() => {
    renderDashboardBuahTop5DefectChart(latestYear, rows, sampleHeaders);
  });
}

let dashboardBuahDefectChartInstances = {};

function renderDashboardBuahTop5DefectChart(latestYearOverride = null, preloadedRows = null, preloadedHeaders = null) {
  const grid = document.getElementById("dashboardBuahDefectChartGrid");
  const rowsSource = Array.isArray(preloadedRows) && preloadedRows.length ? preloadedRows : buah10mgRows;
  const headersSource = Array.isArray(preloadedHeaders) && preloadedHeaders.length
    ? preloadedHeaders
    : (buah10mgHeaders.length ? buah10mgHeaders : (rowsSource[0]?.headers || []));

  if (!grid || !headersSource.length || !Array.isArray(rowsSource) || !rowsSource.length) return;

  const yearIdx = buah10mgColumnIndex(headersSource, "Tahun");
  const pgIdx = buah10mgColumnIndex(headersSource, "PG");
  const weekIdx = buah10mgColumnIndex(headersSource, "Week Aktual") >= 0
    ? buah10mgColumnIndex(headersSource, "Week Aktual")
    : buah10mgColumnIndex(headersSource, "Week");
  const handIdx = headersSource.findIndex(h =>
    String(h ?? "").trim().toLowerCase().includes("jumlah hand")
  );

  const defectCols = headersSource
    .map((h, idx) => ({
      idx,
      rawHeader: String(h ?? "").trim(),
      label: String(h ?? "").trim().replace(/^%\s*TOTAL\s*DEFECT-\s*/i, "")
    }))
    .filter(item => item.rawHeader.toUpperCase().startsWith("% TOTAL DEFECT-"));

  if (!defectCols.length || handIdx < 0 || weekIdx < 0 || pgIdx < 0) return;

  let targetYear = latestYearOverride;
  if (!targetYear && yearIdx >= 0) {
    const years = rowsSource
      .map(r => Number(r.values?.[yearIdx]))
      .filter(y => Number.isFinite(y) && y > 0);
    if (years.length) {
      targetYear = String(Math.max(...years));
    }
  }

  const pgList = ["PG1", "PG2", "PG3", "PG4"];
  const lineColors = ["#E67E22", "#27AE60", "#2980B9", "#8E44AD", "#D4AC0D"];

  pgList.forEach(pgName => {
    const canvas = document.getElementById(`dashboardBuahDefectChart${pgName}`);
    if (!canvas) return;

    if (dashboardBuahDefectChartInstances[pgName]) {
      dashboardBuahDefectChartInstances[pgName].destroy();
      delete dashboardBuahDefectChartInstances[pgName];
    }

    const pgRows = rowsSource.filter(row => {
      const v = row.values || [];
      const pgOk = String(v[pgIdx] ?? "").trim() === pgName;
      const yearOk = !targetYear || yearIdx < 0 || String(v[yearIdx] ?? "").trim() === String(targetYear);
      const handVal = parseBuahCount(v[handIdx]);
      return pgOk && yearOk && handVal > 0;
    });

    const weekMap = new Map();
    pgRows.forEach(row => {
      const wkStr = String(row.values?.[weekIdx] ?? "").trim();
      if (!wkStr) return;
      const sortKey = parseBuahWeekKey(wkStr);
      if (sortKey !== null && !weekMap.has(wkStr)) {
        weekMap.set(wkStr, sortKey);
      }
    });

    const last5Weeks = [...weekMap.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(-5)
      .map(entry => entry[0]);

    if (!last5Weeks.length) return;

    const rowsByWeek = new Map();
    last5Weeks.forEach(wk => rowsByWeek.set(wk, []));
    pgRows.forEach(r => {
      const wk = String(r.values?.[weekIdx] ?? "").trim();
      if (rowsByWeek.has(wk)) {
        rowsByWeek.get(wk).push(r);
      }
    });

    const totalHandByWeek = new Map();
    last5Weeks.forEach(wk => {
      const tot = (rowsByWeek.get(wk) || []).reduce(
        (acc, r) => acc + parseBuahCount(r.values?.[handIdx]),
        0
      );
      totalHandByWeek.set(wk, tot);
    });

    const latestWeek = last5Weeks[last5Weeks.length - 1];
    const latestRows = rowsByWeek.get(latestWeek) || [];
    const totalHandLatest = totalHandByWeek.get(latestWeek) || 0;

    const top5 = defectCols
      .map(col => {
        const weightedSumLatest = latestRows.reduce((acc, r) => {
          return acc + (parseBuahPct(r.values?.[col.idx]) * parseBuahCount(r.values?.[handIdx]));
        }, 0);
        const latestPct = totalHandLatest > 0 ? (weightedSumLatest / totalHandLatest) * 100 : 0;
        return { ...col, latestPct };
      })
      .sort((a, b) => b.latestPct - a.latestPct)
      .slice(0, 5);

    const datasets = top5.map((defect, i) => {
      const series = last5Weeks.map(wk => {
        const wRows = rowsByWeek.get(wk) || [];
        const totHandWk = totalHandByWeek.get(wk) || 0;
        const wSumWk = wRows.reduce((acc, r) => {
          return acc + (parseBuahPct(r.values?.[defect.idx]) * parseBuahCount(r.values?.[handIdx]));
        }, 0);
        return totHandWk > 0 ? Number(((wSumWk / totHandWk) * 100).toFixed(1)) : 0;
      });

      return {
        label: defect.label,
        data: series,
        borderColor: lineColors[i % lineColors.length],
        backgroundColor: lineColors[i % lineColors.length],
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.15,
        fill: false
      };
    });

    dashboardBuahDefectChartInstances[pgName] = new Chart(canvas, {
      type: "line",
      data: {
        labels: last5Weeks.map(w => w.split("'")[0]),
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom" },
          datalabels: {
            display: true,
            align: "top",
            font: { size: 9, weight: "bold" },
            formatter: v => (v > 0 ? `${v}%` : "")
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: v => `${v}%` },
            grid: { color: "#edf1ee" }
          },
          x: {
            grid: { display: false }
          }
        }
      },
      plugins: [ChartDataLabels]
    });
  });
}

// =========================================
// EDIT DATA BUAH 10 MG
// =========================================
async function editBuah10mgRow(id) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas.");
    return;
  }

  const row = buah10mgRows.find(item => Number(item.id) === Number(id));

  if (!row) {
    alert("Data Buah 10 MG tidak ditemukan.");
    return;
  }

  const values = [...(row.values || [])];
  const headers = buah10mgHeaders;

  // Hapus modal edit lama jika ada
  document.getElementById("buahEditModal")?.remove();

  const modal = document.createElement("div");
  modal.id = "buahEditModal";
  modal.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    background: rgba(16, 37, 27, .48);
    display: flex; align-items: center; justify-content: center;
    padding: 20px; font-family: Arial, sans-serif;
  `;

  modal.innerHTML = `
    <div style="background: #fff; width: min(100%, 960px); max-height: 92vh; overflow-y: auto; border-radius: 20px; padding: 28px; box-sizing: border-box; box-shadow: 0 15px 50px rgba(0,0,0,.2);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 22px;">
        <div>
          <div style="background: #e8f5ed; padding: 13px; border-radius: 14px; font-size: 23px; display: inline-block; margin-bottom: 14px;">📝</div>
          <h2 style="margin: 0 0 10px; color: #123e2b; font-size: 23px;">Edit Data Buah 10 MG</h2>
          <p style="margin: 0; color: #718078; font-size: 13px;">Ubah data yang diperlukan, lalu simpan perubahan.</p>
        </div>
        <button type="button" id="closeBuahEditModal" style="border: 0; background: transparent; font-size: 26px; color: #718078; cursor: pointer;">&times;</button>
      </div>

      <form id="buahEditForm">
        <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 12px; margin-bottom: 24px;">
          ${headers.map((header, index) => {
            const value = values[index] ?? "";
            return `
              <div>
                <label style="display: block; margin-bottom: 6px; font-size: 12px; font-weight: 600; color: #42554a;">
                  ${esc(String(header))}
                </label>
                <input
                  name="field_${index}"
                  type="text"
                  value="${esc(String(value))}"
                  data-index="${index}"
                  style="width: 100%; height: 38px; box-sizing: border-box; padding: 8px 10px; border: 1px solid #cbdcd0; border-radius: 8px; font-size: 13px; color: #304438;"
                >
              </div>
            `;
          }).join("")}
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 10px;">
          <button type="button" id="cancelBuahEditBtn" style="border: 0; border-radius: 9px; padding: 12px 18px; cursor: pointer; font-weight: 600; background: #edf1ee; color: #35473b;">Batal</button>
          <button type="submit" style="border: 0; border-radius: 9px; padding: 12px 18px; cursor: pointer; font-weight: 600; background: #155b39; color: white;">💾 Simpan Perubahan</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => modal.remove();
  modal.querySelector("#closeBuahEditModal").onclick = closeModal;
  modal.querySelector("#cancelBuahEditBtn").onclick = closeModal;
  modal.onclick = (e) => { if (e.target === modal) closeModal(); };

  modal.querySelector("#buahEditForm").onsubmit = async event => {
    event.preventDefault();

    if (!staff()) {
      alert("Sesi Petugas tidak aktif. Silakan login kembali.");
      return;
    }

    const saveButton = modal.querySelector('button[type="submit"]');
    const updatedValues = [...values];

    modal.querySelectorAll("[data-index]").forEach(input => {
      const index = Number(input.dataset.index);
      updatedValues[index] = input.value;
    });

    saveButton.disabled = true;
    saveButton.textContent = "Menyimpan...";

    try {
      const { error } = await qcSupabase
        .from("buah_10mg_data")
        .update({ row_data: updatedValues })
        .eq("id", id);

      if (error) throw error;

      await loadBuah10mgFromSupabase();
      modal.remove();
      alert("Data Buah 10 MG berhasil diperbarui.");
    } catch (error) {
      console.error("Gagal menyimpan Buah 10 MG:", error);
      alert("Gagal menyimpan perubahan: " + error.message);
      saveButton.disabled = false;
      saveButton.textContent = "💾 Simpan Perubahan";
    }
  };
}

// =========================================
// HAPUS DATA BUAH 10 MG
// =========================================
async function deleteBuah10mgRow(id) {
  if (!staff()) {
    alert("Silakan login sebagai Petugas.");
    return;
  }

  const confirmed = confirm(
    "Yakin ingin menghapus baris data Buah 10 MG ini?\nData yang dihapus tidak dapat dikembalikan."
  );

  if (!confirmed) return;

  try {
    const { error } = await qcSupabase
      .from("buah_10mg_data")
      .delete()
      .eq("id", id);

    if (error) throw error;

    await loadBuah10mgFromSupabase();
    alert("Data Buah 10 MG berhasil dihapus.");
  } catch (error) {
    console.error("Gagal menghapus data Buah 10 MG:", error);
    alert("Gagal menghapus data: " + error.message);
  }
}

function computeBuahTop5DefectLocations(pgName, selectedYear = "all") {
  if (!buah10mgHeaders.length || !Array.isArray(buah10mgRows)) return null;

  const yearIdx = buah10mgColumnIndex(buah10mgHeaders, "Tahun");
  const pgIdx = buah10mgColumnIndex(buah10mgHeaders, "PG");
  const lokasiIdx = buah10mgColumnIndex(buah10mgHeaders, "Lokasi");
  const weekIdx = buah10mgColumnIndex(buah10mgHeaders, "Week Aktual") >= 0
    ? buah10mgColumnIndex(buah10mgHeaders, "Week Aktual")
    : buah10mgColumnIndex(buah10mgHeaders, "Week");
  const handIdx = buah10mgHeaders.findIndex(h =>
    String(h ?? "").trim().toLowerCase().includes("jumlah hand")
  );

  const defectCols = buah10mgHeaders
    .map((h, idx) => ({
      idx,
      rawHeader: String(h ?? "").trim(),
      label: String(h ?? "").trim().replace(/^%\s*TOTAL\s*DEFECT-\s*/i, "")
    }))
    .filter(item => item.rawHeader.toUpperCase().startsWith("% TOTAL DEFECT-"));

  if (!defectCols.length || handIdx < 0 || weekIdx < 0 || pgIdx < 0 || lokasiIdx < 0) {
    return null;
  }

  const pgRows = buah10mgRows.filter(row => {
    const v = row.values || [];
    const pgOk = String(v[pgIdx] ?? "").trim() === pgName;
    const yearOk = selectedYear === "all" || yearIdx < 0 || String(v[yearIdx] ?? "").trim() === selectedYear;
    return pgOk && yearOk && parseBuahCount(v[handIdx]) > 0;
  });

  if (!pgRows.length) return null;

  const weekMap = new Map();
  pgRows.forEach(row => {
    const wkStr = String(row.values?.[weekIdx] ?? "").trim();
    const sortKey = parseBuahWeekKey(wkStr);
    if (wkStr && sortKey !== null && !weekMap.has(wkStr)) {
      weekMap.set(wkStr, sortKey);
    }
  });

  const sortedWeeks = [...weekMap.entries()].sort((a, b) => a[1] - b[1]);
  const latestWeek = sortedWeeks[sortedWeeks.length - 1]?.[0];
  if (!latestWeek) return null;

  const latestRows = pgRows.filter(
    r => String(r.values?.[weekIdx] ?? "").trim() === latestWeek
  );
  const totalHandLatest = latestRows.reduce(
    (acc, r) => acc + parseBuahCount(r.values?.[handIdx]),
    0
  );

  const top5Defects = defectCols
    .map(col => {
      const wSum = latestRows.reduce(
        (acc, r) => acc + (parseBuahPct(r.values?.[col.idx]) * parseBuahCount(r.values?.[handIdx])),
        0
      );
      const avgPct = totalHandLatest > 0 ? (wSum / totalHandLatest) * 100 : 0;
      return { ...col, avgPct };
    })
    .sort((a, b) => b.avgPct - a.avgPct)
    .slice(0, 5);

  const details = top5Defects.map(defect => {
    const byLokasi = new Map();

    latestRows.forEach(r => {
      const lokasi = String(r.values?.[lokasiIdx] ?? "").trim();
      if (!lokasi) return;
      const hand = parseBuahCount(r.values?.[handIdx]);
      const pct = parseBuahPct(r.values?.[defect.idx]);
      if (!byLokasi.has(lokasi)) byLokasi.set(lokasi, { wSum: 0, handSum: 0 });
      const cur = byLokasi.get(lokasi);
      cur.wSum += pct * hand;
      cur.handSum += hand;
    });

    const locations = [...byLokasi.entries()]
      .map(([lokasi, agg]) => ({
        lokasi,
        pct: agg.handSum > 0 ? (agg.wSum / agg.handSum) * 100 : 0
      }))
      .filter(item => item.pct > 0) // "yang 0 jangan dimasukin"
      .sort((a, b) => b.pct - a.pct); // terbesar ke terkecil

    return {
      defect: defect.label,
      locations
    };
  });

  return { latestWeek, details };
}

function renderBuahTop5DefectLocations(targetContainerId = "buahDefectLocationGrid") {
  const container = document.getElementById(targetContainerId);
  if (!container) return;

  const selectedYear = document.getElementById("yearFilter")?.value || "all";
  const selectedPG = document.getElementById("regionFilter")?.value || "all";
  const pgList = selectedPG === "all" ? ["PG1", "PG2", "PG3", "PG4"] : [selectedPG];

  const blocks = pgList.map(pg => {
    const res = computeBuahTop5DefectLocations(pg, selectedYear);
    if (!res) return "";

    const colsHtml = res.details.map(item => {
      const rowsHtml = item.locations.length
        ? item.locations.map(loc =>
            `<tr><td>${esc(loc.lokasi)}</td><td>${Math.round(loc.pct)}%</td></tr>`
          ).join("")
        : `<tr><td colspan="2" style="text-align:center;color:#7b8981;">Tidak ada (&gt;0%)</td></tr>`;

      return `
        <div class="defect-loc-col">
          <div class="defect-loc-head"><span>Lokasi</span><span>${esc(item.defect)}</span></div>
          <table><tbody>${rowsHtml}</tbody></table>
        </div>
      `;
    }).join("");

    return `
      <div class="defect-loc-card">
        <div class="defect-loc-topbar">
          <span class="defect-loc-week">${esc(res.latestWeek)}</span>
          <strong>${esc(pg)}</strong>
        </div>
        <div class="defect-loc-cols">${colsHtml}</div>
      </div>
    `;
  }).filter(Boolean);

  container.classList.toggle("single-pg", blocks.length === 1);
  container.innerHTML = blocks.length
    ? blocks.join("")
    : `<div class="chart-empty">Belum ada data lokasi defect untuk filter yang dipilih.</div>`;
}

function setupCalibrationSidebar() {
  const toggle = document.getElementById("calibrationSidebarToggle");
  const group = toggle?.closest(".calibration-sidebar-group");

  if (!toggle || !group) return;

  toggle.addEventListener("click", () => {
    const isOpen = group.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });
}