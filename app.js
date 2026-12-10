const APP_ROUTES = {
  dashboard: {
    title: 'Dashboard SIPPBJ',
    subtitle: 'Ringkasan informasi utama untuk monitoring dan analisis pengadaan.',
    type: 'internal'
  },


  'itkp74-ringkasan': {
    title: 'ITKP Kepka 74 2026',
    subtitle: 'Monitoring Pemanfaatan Sistem sesuai Kepka LKPP 74 Tahun 2026.',
    type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html',
    css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css',
    js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js',
    itkpView: 'ringkasan'
  },

  'itkp74-pengumuman': {
    title: 'Pengumuman RUP', subtitle: 'Monitoring indikator Pengumuman RUP.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'pengumuman'
  },
  'itkp74-penyedia': {
    title: 'RUP Penyedia', subtitle: 'Monitoring indikator RUP Penyedia.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'penyedia'
  },
  'itkp74-rup-tp': {
    title: 'RUP e-Tendering + e-Purchasing', subtitle: 'Monitoring rencana e-Tendering dan e-Purchasing.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'rup-tp'
  },
  'itkp74-realisasi-tp': {
    title: 'Realisasi e-Tendering + e-Purchasing', subtitle: 'Monitoring realisasi e-Tendering dan e-Purchasing.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'realisasi-tp'
  },
  'itkp74-pl': {
    title: 'Pengadaan Langsung Transaksional', subtitle: 'Monitoring realisasi Pengadaan Langsung transaksional.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'pl'
  },
  'itkp74-penunjukan': {
    title: 'Penunjukan Langsung Transaksional', subtitle: 'Monitoring realisasi Penunjukan Langsung transaksional.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'penunjukan'
  },
  'itkp74-digitalisasi': {
    title: 'Digitalisasi PBJ', subtitle: 'Monitoring realisasi digitalisasi PBJ.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'digitalisasi'
  },
  'itkp74-kontrol': {
    title: 'Kontrol Data ITKP', subtitle: 'Pemeriksaan data sumber dan hubungan Kode RUP.', type: 'module',
    html: 'modules/monitoring/itkp-kepka74/itkp-kepka74.html', css: 'modules/monitoring/itkp-kepka74/itkp-kepka74.css', js: 'modules/monitoring/itkp-kepka74/itkp-kepka74.js', itkpView: 'kontrol'
  },

  'admin-toko-daring': {
    title: 'Import Toko Daring',
    subtitle: 'Import dan sinkronisasi data Toko Daring untuk monitoring.',
    type: 'module',
    html: 'modules/admin/toko-daring-import/toko-daring-import.html',
    css: 'modules/admin/toko-daring-import/toko-daring-import.css',
    js: 'modules/admin/toko-daring-import/toko-daring-import.js'
  },

  'monitoring-sirup': {
    title: 'Monitoring SiRUP',
    subtitle: 'Monitoring paket perencanaan yang diumumkan di SIRUP dan indikator ITKP SIRUP.',
    type: 'module',
    html: 'modules/monitoring/itkp-sirup/itkp-sirup.html',
    css: 'modules/monitoring/itkp-sirup/itkp-sirup.css',
    js: 'modules/monitoring/itkp-sirup/itkp-sirup.js'
  },

  'monitoring-ekatalog': {
    title: 'Monitoring eKatalog',
    subtitle: 'Halaman ini disiapkan untuk monitoring indikator pemanfaatan eKatalog.',
    type: 'module',
    html: 'modules/monitoring/itkp-ekatalog/itkp-ekatalog.html',
    css: 'modules/monitoring/itkp-ekatalog/itkp-ekatalog.css',
    js: 'modules/monitoring/itkp-ekatalog/itkp-ekatalog.js'
  },

  'monitoring-etendering': {
    title: 'Monitoring eTendering',
    subtitle: 'Halaman ini disiapkan untuk monitoring indikator pemanfaatan eTendering.',
    type: 'module',
    html: 'modules/monitoring/itkp-etendering/itkp-etendering.html',
    css: 'modules/monitoring/itkp-etendering/itkp-etendering.css',
    js: 'modules/monitoring/itkp-etendering/itkp-etendering.js'
  },

  'monitoring-ekontrak': {
    title: 'Monitoring eKontrak',
    subtitle: 'Halaman ini disiapkan untuk monitoring indikator pemanfaatan eKontrak.',
    type: 'module',
    html: 'modules/monitoring/itkp-ekontrak/itkp-ekontrak.html',
    css: 'modules/monitoring/itkp-ekontrak/itkp-ekontrak.css',
    js: 'modules/monitoring/itkp-ekontrak/itkp-ekontrak.js'
  },

  'monitoring-nontender': {
    title: 'Non eTendering/Non ePurchasing',
    subtitle: 'Monitoring realisasi paket Non Tender dan capaian ITKP perangkat daerah.',
    type: 'module',
    html: 'modules/monitoring/itkp-nontender/itkp-nontender.html',
    css: 'modules/monitoring/itkp-nontender/itkp-nontender.css',
    js: 'modules/monitoring/itkp-nontender/itkp-nontender.js'
  },

  'rapor-pbj': {
    title: 'Rapor PBJ',
    subtitle: 'Portal laporan Rapor PBJ perangkat daerah.',
    type: 'module',
    html: 'modules/rapor-pbj/rapor-pbj.html',
    css: 'modules/rapor-pbj/rapor-pbj.css',
    js: 'modules/rapor-pbj/rapor-pbj.js',
    externalScripts: [
      'https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js'
    ]
  },

  'monitoring-perencanaan': {
    title: 'Monitoring Realisasi',
    subtitle: 'Pemantauan progres realisasi paket pengadaan perangkat daerah.',
    type: 'module',
    html: 'modules/monitoring/perencanaan/monitoring.html',
    css: 'modules/monitoring/perencanaan/monitoring.css',
    js: 'modules/monitoring/perencanaan/monitoring.js',
    externalScripts: [
      'https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js'
    ]
  },

'monitoring-konsolidasi': {
  title: 'Monitoring Paket Konsolidasi',
  subtitle: '',
  type: 'iframe',
  url: 'https://pbjkotabogor.github.io/atk-monitoring/',
  fullPage: true
},

  'pemenang-pengadaan': {
    title: 'Pemenang Pengadaan',
    subtitle: 'Portal pencarian paket penyedia dan paket pengadaan aktif.',
    type: 'module',
    html: 'modules/pemenang-pengadaan/pemenang-pengadaan.html',
    css: 'modules/pemenang-pengadaan/pemenang-pengadaan.css',
    js: 'modules/pemenang-pengadaan/pemenang-pengadaan.js'
  },

  'simulasi-procurement-stacker': {
    title: 'Procurement Stacker',
    subtitle: 'Game edukasi interaktif untuk memahami alur, metode, risiko, adendum, dan keputusan PBJ.',
    type: 'module',
    html: 'modules/simulasi/procurement-stacker/procurement-stacker.html',
    css: 'modules/simulasi/procurement-stacker/procurement-stacker.css',
    js: 'modules/simulasi/procurement-stacker/procurement-stacker.js'
  },

  'simulasi-timeline': {
    title: 'Simulasi Timeline Pengadaan',
    subtitle: 'Simulasi penyusunan timeline pengadaan barang dan jasa.',
    type: 'module',
    html: 'modules/timeline/simulasi-timeline.html',
    css: 'modules/timeline/simulasi-timeline.css',
    js: 'modules/timeline/simulasi-timeline.js'
  },

  'simulasi-nontender': {
    title: 'Pencatatan Non Tender',
    subtitle: 'Simulasi PPK untuk pencatatan paket non tender.',
    type: 'iframe',
    url: 'https://pbjkotabogor.github.io/SIMPPK/login.html'
  },

  'rapor-pbj-input-internal': {
    title: 'Input Rapor PBJ',
    subtitle: 'Form internal pegawai untuk input dan upload dokumen Rapor PBJ.',
    type: 'iframe',
    url: 'https://script.google.com/macros/s/AKfycbx7r228pPRdeO6egj_6bDsJu0-V4TY64XiQOG0sZCjhTLexaUV-oqk3PJCKpc3oSsIbTA/exec?embed=1',
    fullPage: true,
    persistIframe: true
  },

  'rapor-pbj-qc-internal': {
    title: 'QC Rapor PBJ',
    subtitle: 'Panel internal QC untuk review dan persetujuan rapor.',
    type: 'iframe',
    url: 'https://script.google.com/macros/s/AKfycbx7r228pPRdeO6egj_6bDsJu0-V4TY64XiQOG0sZCjhTLexaUV-oqk3PJCKpc3oSsIbTA/exec?page=qc&embed=1',
    fullPage: true
  }
};

// Tautan langsung per ID Rapor: tetap menggunakan shell SIPPBJ yang sama.
// Path dasar dibaca dari app.js, agar link modul dan aset tidak salah alamat.
const SIPPBJ_ROOT_PATH = new URL('.', document.currentScript.src).pathname;
// Alamat resmi Rapor PBJ hanya /RaporPBJ dan /RaporPBJ/ID.
const SIPPBJ_RAPOR_INDEX_PATH = SIPPBJ_ROOT_PATH + 'RaporPBJ';
const SIPPBJ_RAPOR_DETAIL_PREFIX = SIPPBJ_RAPOR_INDEX_PATH + '/';
// URL huruf kecil /raporpbj sengaja dinonaktifkan; TIDAK dialihkan otomatis.
const SIPPBJ_RAPOR_DISABLED_PREFIX = SIPPBJ_ROOT_PATH + 'raporpbj';
function isDisabledRaporPath() {
  const pathname = window.location.pathname;
  return pathname === SIPPBJ_RAPOR_DISABLED_PREFIX ||
    pathname.startsWith(SIPPBJ_RAPOR_DISABLED_PREFIX + '/');
}
function isRaporListPath() {
  return window.location.pathname.replace(/\/$/, '') === SIPPBJ_RAPOR_INDEX_PATH;
}
function getRaporIdFromPath() {
  const pathname = window.location.pathname;
  if (!pathname.startsWith(SIPPBJ_RAPOR_DETAIL_PREFIX)) return '';
  let id;
  try { id = decodeURIComponent(pathname.slice(SIPPBJ_RAPOR_DETAIL_PREFIX.length).replace(/\/$/, '')); }
  catch (_) { return ''; }
  return /^[A-Za-z0-9_-]{5,80}$/.test(id) ? id : '';
}
function isRaporPath() {
  // Termasuk alamat nonaktif agar klik menu lain mengganti URL lama di address bar.
  return isRaporListPath() || !!getRaporIdFromPath() || isDisabledRaporPath();
}
function setRaporAddress(raporId, options = {}) {
  const id = String(raporId || '').trim();
  if (id && !/^[A-Za-z0-9_-]{5,80}$/.test(id)) return;
  const page = options.page || 'rapor-pbj';
  const target = id ? SIPPBJ_RAPOR_DETAIL_PREFIX + encodeURIComponent(id)
    : page === 'rapor-pbj' ? SIPPBJ_RAPOR_INDEX_PATH : SIPPBJ_ROOT_PATH;
  if (window.location.pathname === target && !window.location.search && !window.location.hash) return;
  const method = options.replace ? 'replaceState' : 'pushState';
  window.history[method]({sippbjPage: page, raporId: id}, '', target);
}
window.__sippbjSetRaporUrl = setRaporAddress;

const contentArea = document.getElementById('contentArea');
const sidebar = document.getElementById('sidebar');
const sidebarToggleButton = document.getElementById('sidebarToggleButton');

const secretTrigger = document.getElementById('secretTrigger');
const secretLoginOverlay = document.getElementById('secretLoginOverlay');
const secretLoginForm = document.getElementById('secretLoginForm');
const secretUsername = document.getElementById('secretUsername');
const secretPassword = document.getElementById('secretPassword');
const secretLoginError = document.getElementById('secretLoginError');
const secretLoginCancel = document.getElementById('secretLoginCancel');
const secretLoginToast = document.getElementById('secretLoginToast');
const internalNavGroup = document.getElementById('internalNavGroup');
const itkp74ControlMenu = document.getElementById('itkp74ControlMenu');
const SECRET_LOGIN_USER = 'admin';
const SECRET_LOGIN_PASS = 'adminpbjkota123#';
const SECRET_SESSION_KEY = 'sippbj_internal_menu_unlocked';
window.__sippbjIsAdmin = () => sessionStorage.getItem(SECRET_SESSION_KEY) === '1';
let secretTriggerCount = 0;
let secretTriggerTimer = null;

let activeModuleToken = 0;
let currentModuleDestroy = null;
let activeFlyout = null;
let activePageKey = '';
let loadingPageKey = '';
let scrollAnimationDestroy = null;

let dashboardBootShownThisSession = false;
let dashboardRenderToken = 0;
let dashboardLoadGeneration = 0;
let dashboardWarningPromise = null;
let dashboardMonitoringEnginePromise = null;
let dashboardMonitoringRows = null;
let dashboardMonitoringRowsPromise = null;

let dashboardLastManualRefreshAt = 0;
let dashboardSnapshotUiPending = false;
let dashboardSnapshotApplyToken = 0;
let dashboardBootOverlayEl = null;
let dashboardBootProgressTimer = null;

function ensureDashboardBootOverlay() {
  if (dashboardBootOverlayEl && document.body.contains(dashboardBootOverlayEl)) {
    return dashboardBootOverlayEl;
  }

  if (!document.getElementById('dashboardBootOverlayStyle')) {
    const style = document.createElement('style');
    style.id = 'dashboardBootOverlayStyle';
    style.textContent = `
      .dashboard-boot-overlay{
        position:fixed;
        inset:0;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:24px;
        background:rgba(239,244,251,.58);
        backdrop-filter:blur(10px);
        -webkit-backdrop-filter:blur(10px);
        z-index:999999;
        opacity:0;
        pointer-events:none;
        transition:opacity .28s ease;
      }
      .dashboard-boot-overlay.show{
        opacity:1;
        pointer-events:auto;
      }
      .dashboard-boot-card{
        width:min(100%, 380px);
        border-radius:26px;
        padding:18px 18px 16px;
        color:#fff;
        background:linear-gradient(135deg,#123a72 0%,#245a9b 58%,#2f9a8f 100%);
        box-shadow:0 26px 60px rgba(18,58,114,.24);
        border:1px solid rgba(255,255,255,.16);
      }
      .dashboard-boot-kicker{
        display:inline-flex;
        align-items:center;
        min-height:22px;
        padding:0 10px;
        border-radius:999px;
        background:rgba(255,255,255,.14);
        border:1px solid rgba(255,255,255,.18);
        color:rgba(255,255,255,.92);
        font-size:10px;
        font-weight:900;
        letter-spacing:.08em;
        text-transform:uppercase;
      }
      .dashboard-boot-title{
        margin:12px 0 6px;
        font-size:18px;
        font-weight:900;
        line-height:1.15;
      }
      .dashboard-boot-text{
        margin:0;
        font-size:12px;
        line-height:1.55;
        color:rgba(255,255,255,.86);
      }
      .dashboard-boot-progress-row{
        display:grid;
        grid-template-columns:1fr auto;
        gap:12px;
        align-items:center;
        margin-top:14px;
      }
      .dashboard-boot-track{
        position:relative;
        height:10px;
        border-radius:999px;
        overflow:hidden;
        background:rgba(255,255,255,.18);
      }
      .dashboard-boot-bar{
        height:100%;
        width:0%;
        border-radius:inherit;
        background:linear-gradient(90deg,#ffffff,#8ce7d7);
        box-shadow:0 0 18px rgba(255,255,255,.26);
        transition:width .26s ease;
      }
      .dashboard-boot-percent{
        font-size:15px;
        font-weight:900;
        color:#fff;
        min-width:44px;
        text-align:right;
      }
    `;
    document.head.appendChild(style);
  }

  dashboardBootOverlayEl = document.createElement('div');
  dashboardBootOverlayEl.className = 'dashboard-boot-overlay';
  dashboardBootOverlayEl.innerHTML = `
    <div class="dashboard-boot-card">
      <div class="dashboard-boot-kicker">SIPPBJ · Dashboard Monitoring</div>
      <div class="dashboard-boot-title" id="dashboardBootTitle">Memuat dashboard...</div>
      <p class="dashboard-boot-text" id="dashboardBootText">Menyiapkan dashboard dan rekap ITKP.</p>
      <div class="dashboard-boot-progress-row">
        <div class="dashboard-boot-track"><div class="dashboard-boot-bar" id="dashboardBootBar"></div></div>
        <div class="dashboard-boot-percent" id="dashboardBootPercent">0%</div>
      </div>
    </div>
  `;
  document.body.appendChild(dashboardBootOverlayEl);
  return dashboardBootOverlayEl;
}

function setDashboardBootProgress(percent, title, text) {
  const overlay = ensureDashboardBootOverlay();
  const safePercent = Math.max(0, Math.min(100, Number(percent || 0)));
  const titleEl = overlay.querySelector('#dashboardBootTitle');
  const textEl = overlay.querySelector('#dashboardBootText');
  const barEl = overlay.querySelector('#dashboardBootBar');
  const percentEl = overlay.querySelector('#dashboardBootPercent');

  if (titleEl && title) titleEl.textContent = title;
  if (textEl && text) textEl.textContent = text;
  if (barEl) barEl.style.width = `${safePercent}%`;
  if (percentEl) percentEl.textContent = `${Math.round(safePercent)}%`;
}

function clearDashboardBootTimer() {
  if (dashboardBootProgressTimer) {
    window.clearInterval(dashboardBootProgressTimer);
    dashboardBootProgressTimer = null;
  }
}

function showDashboardBootLoading() {
  const overlay = ensureDashboardBootOverlay();
  clearDashboardBootTimer();
  setDashboardBootProgress(4, 'Menyiapkan SIPPBJ...', 'Mengambil dashboard dan ITKP Kepka 74 bersamaan.');
  overlay.classList.add('show');
}

function hideDashboardBootLoading(success = true) {
  const overlay = ensureDashboardBootOverlay();
  clearDashboardBootTimer();

  if (success) {
    setDashboardBootProgress(100, 'Merapikan tampilan dashboard...', 'Hampir selesai, panel dan kartu sedang ditampilkan.');
    requestAnimationFrame(() => overlay.classList.remove('show'));
    return;
  }

  overlay.classList.remove('show');
}

function uiIcon(name, className = 'ui-icon') {
  const paths = {
    chart: '<path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M3 20h18"/>',
    clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 9h6M9 13h6M9 17h4"/>',
    coins: '<ellipse cx="9" cy="7" rx="5" ry="3"/><path d="M4 7v4c0 1.7 2.2 3 5 3s5-1.3 5-3V7M4 11v4c0 1.7 2.2 3 5 3 1 0 2-.2 2.8-.5"/><path d="M14 13c3 0 5 1.3 5 3s-2 3-5 3-5-1.3-5-3"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.2 7.5-4.2M12 12v9"/>',
    trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4M12 12v5M9 21h6M10 17h4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    linechart: '<path d="M4 19V5M4 19h16M7 15l4-4 3 2 5-6"/>',
    chevron: '<path d="m7 9 5 5 5-5"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    alert: '<path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v4M12 17h.01"/>'
  };
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.package}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const SIPPBJ_ASSET_VERSION = '20261123-rapor-id-route-v1';
function cacheBust(url) {
  const joiner = url.includes('?') ? '&' : '?';
  return `${url}${joiner}v=${SIPPBJ_ASSET_VERSION}`;
}

function showModuleLoading(title = 'Memuat modul...') {
  contentArea.classList.remove('iframe-fullpage-mode');
  contentArea.innerHTML = `
    <section class="card">
      <h3>${escapeHtml(title)}</h3>
      <p>Mohon tunggu sebentar, sistem sedang menyiapkan tampilan dan data.</p>
    </section>
  `;
}

function initScrollAnimation() {
  if (typeof scrollAnimationDestroy === 'function') {
    scrollAnimationDestroy();
    scrollAnimationDestroy = null;
  }

  let progress = document.getElementById('luxScrollProgress');

  if (!progress) {
    progress = document.createElement('div');
    progress.id = 'luxScrollProgress';
    progress.className = 'lux-scroll-progress';
    document.body.appendChild(progress);
  }

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };

  const revealItems = contentArea.querySelectorAll(
    '.hero-card, .card, .quick-card, .embed-card, .module-page--native > *'
  );

  revealItems.forEach((item, index) => {
    item.classList.add('lux-reveal');
    item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  revealItems.forEach((item) => observer.observe(item));

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });

  scrollAnimationDestroy = () => {
    window.removeEventListener('scroll', updateProgress);
    observer.disconnect();
  };
}

const DASHBOARD_SHEETS = {
  itkp: {
    title: 'FIX ITKP OPD',
    spreadsheetId: '1OCmZUvwa48ieHrswASks4J1v9JY8ikIZ4hKwiIXSWyU',
    sheetName: 'FIX ITKP OPD',
    gid: '211847775',
    requiredHeaders: [
      'Satuan Kerja',
      'Nilai ITKP Indikator Pemanfaatan Sistem - skor maksimal 30 (point)'
    ]
  },
  perencanaan: {
    title: 'D_PERENCANAAN',
    spreadsheetId: '1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU',
    gid: '1819757327'
  },
  realisasi: {
    title: 'D_REALISASI',
    spreadsheetId: '1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU',
    gid: '325886021'
  },
  allprog: {
    title: 'ALLPROG',
    spreadsheetId: '14i9ni_b0X_3D681j_GHNxap2nfJBmIoaOmy8KNCIHRc',
    gid: '693324486'
  }
};

const DASHBOARD_STATE = {
  loading: false,
  promise: null,
  loadedAt: null,
  error: null,
  data: null,
  selectedItkpSatker: 'PEMERINTAH KOTA BOGOR'
};

const WARNING_MODAL_STATE = {
  rows: [],
  filteredRows: [],
  type: '',
  title: '',
  page: 1,
  pageSize: 10
};

const DASHBOARD_CONTEXT_KEY = 'traxpbj_dashboard_context';

function getDashboardContext() {
  try {
    const raw = localStorage.getItem(DASHBOARD_CONTEXT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    return {};
  }
}

function persistDashboardContext() {
  const payload = {
    selectedSatker: DASHBOARD_STATE.selectedItkpSatker || 'PEMERINTAH KOTA BOGOR',
    updatedAt: Date.now()
  };

  try {
    localStorage.setItem(DASHBOARD_CONTEXT_KEY, JSON.stringify(payload));
  } catch (error) {
    // ignore storage issues
  }

  window.__dashboardSelectedSatker = payload.selectedSatker;
  return payload;
}

function escapeSelectorValue(value) {
  if (window.CSS && typeof window.CSS.escape === 'function') {
    return window.CSS.escape(String(value || ''));
  }
  return String(value || '').replace(/(["'\\.#:[\]()])/g, '\\$1');
}

function applyDashboardSatkerToModule(moduleContainer) {
  const context = getDashboardContext();
  const selectedSatker = String(context.selectedSatker || '').trim();
  if (!selectedSatker) return false;

  const root = moduleContainer || contentArea || document;
  let applied = false;

  const selectCandidates = Array.from(root.querySelectorAll('select'));
  selectCandidates.forEach((select) => {
    if (applied) return;
    const descriptor = [select.id, select.name, select.getAttribute('aria-label'), select.getAttribute('data-filter'), select.closest('label')?.textContent]
      .join(' ')
      .toLowerCase();
    if (!/satker|satuan kerja|perangkat daerah|opd/.test(descriptor)) return;

    const option = Array.from(select.options || []).find((item) => String(item.textContent || item.value || '').trim().toUpperCase() === selectedSatker.toUpperCase());
    if (!option) return;

    select.value = option.value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    select.dispatchEvent(new Event('input', { bubbles: true }));
    applied = true;
  });

  if (applied) return true;

  const inputCandidates = Array.from(root.querySelectorAll('input[type="search"], input[type="text"], .choices__input, [role="combobox"] input'));
  inputCandidates.forEach((input) => {
    if (applied) return;
    const descriptor = [input.id, input.name, input.placeholder, input.getAttribute('aria-label'), input.closest('label')?.textContent]
      .join(' ')
      .toLowerCase();
    if (!/satker|satuan kerja|perangkat daerah|opd/.test(descriptor)) return;

    input.value = selectedSatker;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    applied = true;
  });

  return applied;
}

function applyDashboardContextToModule(page, moduleContainer) {
  if (!page || !page.html) return;
  if (!/itkp-sirup|itkp-ekatalog|itkp-etendering|itkp-ekontrak|itkp-nontender/.test(page.html)) return;

  [120, 400, 900, 1600].forEach((delay) => {
    window.setTimeout(() => {
      applyDashboardSatkerToModule(moduleContainer);
    }, delay);
  });
}

function normalizeHeader(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^\w\s%()-]/g, '')
    .trim();
}

// Memoisasi pencocokan kolom berdasar skema sumber: ribuan baris berbagi
// header yang sama, sehingga tidak perlu scan semua kolom untuk setiap nilai.
const DASH_FIELD_KEY_CACHE = new Map();
const DASH_FIELD_SCHEMA_CACHE = new WeakMap();
function getField(row, candidates) {
  const map = (row && row.__normalized) || {};
  const signature = candidates.join('\u001f');
  let names = DASH_FIELD_KEY_CACHE.get(signature);
  if (!names) {
    names = candidates.map(normalizeHeader);
    DASH_FIELD_KEY_CACHE.set(signature, names);
  }
  const schema = row && row.__headers;
  if (Array.isArray(schema)) {
    let resolved = DASH_FIELD_SCHEMA_CACHE.get(schema);
    if (!resolved) {
      resolved = new Map();
      DASH_FIELD_SCHEMA_CACHE.set(schema, resolved);
    }
    if (resolved.has(signature)) {
      const key = resolved.get(signature);
      return key === null ? '' : (map[key] ?? '');
    }
    let column = names.find(key => Object.prototype.hasOwnProperty.call(map, key));
    if (column === undefined) {
      column = Object.keys(map).find(key => names.some(item => key.includes(item) || item.includes(key)));
    }
    resolved.set(signature, column === undefined ? null : column);
    return column === undefined ? '' : (map[column] ?? '');
  }
  for (const name of names) {
    if (Object.prototype.hasOwnProperty.call(map, name)) return map[name];
  }
  for (const [key, value] of Object.entries(map)) {
    if (names.some(item => key.includes(item) || item.includes(key))) return value;
  }
  return '';
}

function toNumber(value) {
  if (value === null || value === undefined) return 0;

  const raw = String(value)
    .trim()
    .replace(/\s/g, '');

  if (!raw || raw === '-' || raw.toLowerCase() === 'nan') return 0;

  const hasComma = raw.includes(',');
  const hasDot = raw.includes('.');

  let cleaned = raw.replace(/[^\d,.-]/g, '');

  if (hasComma && hasDot) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (hasComma && !hasDot) {
    const parts = cleaned.split(',');
    if (parts.length === 2 && parts[1].length <= 2) {
      cleaned = `${parts[0]}.${parts[1]}`;
    } else {
      cleaned = cleaned.replace(/,/g, '');
    }
  } else if (!hasComma && hasDot) {
    const parts = cleaned.split('.');
    if (parts.length > 2) {
      cleaned = cleaned.replace(/\./g, '');
    }
  }

  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatNumber(value) {
  return Math.round(toNumber(value)).toLocaleString('id-ID');
}

function formatMoney(value) {
  const number = toNumber(value);
  if (number >= 1_000_000_000_000) return `Rp ${(number / 1_000_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} T`;
  if (number >= 1_000_000_000) return `Rp ${(number / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
  if (number >= 1_000_000) return `Rp ${(number / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} Jt`;
  return `Rp ${formatNumber(number)}`;
}

function formatCompactMetric(value) {
  const number = toNumber(value);
  if (number >= 1_000_000_000_000) return `${(number / 1_000_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} T`;
  if (number >= 1_000_000_000) return `${(number / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`;
  if (number >= 1_000_000) return `${(number / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} Jt`;
  return formatNumber(number);
}

function formatCompactPair(leftValue, rightValue) {
  return `${formatCompactMetric(leftValue)} / ${formatCompactMetric(rightValue)}`;
}

function formatPlainPair(leftValue, rightValue) {
  return `${formatNumber(leftValue)} / ${formatNumber(rightValue)}`;
}

function getToneByPercent(percent) {
  const value = Math.max(0, Math.min(100, toNumber(percent)));
  if (value < 50) return 'danger';
  if (value < 80) return 'warning';
  return 'success';
}

function getToneColor(percent) {
  const tone = getToneByPercent(percent);
  if (tone === 'danger') return '#dc2626';
  if (tone === 'warning') return '#f59e0b';
  return '#16a34a';
}

function formatPercent(value) {
  const number = toNumber(value);
  return `${number.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

function formatScore(value) {
  return toNumber(value).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = '';
  let quote = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"' && quote && next === '"') {
      value += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      quote = !quote;
      continue;
    }

    if (char === ',' && !quote) {
      row.push(value);
      value = '';
      continue;
    }

    if ((char === '\n' || char === '\r') && !quote) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(value);
      if (row.some((cell) => String(cell).trim() !== '')) rows.push(row);
      row = [];
      value = '';
      continue;
    }

    value += char;
  }

  row.push(value);
  if (row.some((cell) => String(cell).trim() !== '')) rows.push(row);

  return rows;
}

async function fetchSheetRows(config, force = false) {
  const sourceParam = config.sheetName
    ? `sheet=${encodeURIComponent(config.sheetName)}`
    : `gid=${encodeURIComponent(config.gid || '')}`;
  const url = `https://docs.google.com/spreadsheets/d/${config.spreadsheetId}/gviz/tq?tqx=out:csv&${sourceParam}`;
  const text = await window.SippbjFastData.fetchText(url, {force, persist:true, ttlMs:120000});

  if (/googlevisualization|DOCTYPE html|<html/i.test(text.slice(0, 300))) {
    throw new Error(`${config.title} belum bisa dibaca publik. Pastikan spreadsheet/share link dapat diakses viewer.`);
  }

  const matrix = parseCsv(text);
  const headers = (matrix.shift() || []).map(header => String(header || '').trim());
  const normalizedHeaders = headers.map(normalizeHeader);

  if (Array.isArray(config.requiredHeaders) && config.requiredHeaders.length) {
    const missingHeaders = config.requiredHeaders.filter((header) => !normalizedHeaders.includes(normalizeHeader(header)));
    if (missingHeaders.length) {
      throw new Error(`${config.title} terbaca dari tab yang tidak sesuai. Header tidak ditemukan: ${missingHeaders.join(', ')}`);
    }
  }

  return matrix.map((cells) => {
    const row = {};
    const normalized = {};
    const cleanedCells = cells.map(cell => String(cell || '').trim());
    headers.forEach((header, index) => {
      const cell = cleanedCells[index] || '';
      row[header] = cell;
      normalized[normalizedHeaders[index]] = cell;
    });

    // Seluruh baris berbagi array header yang sama; data tetap kompatibel
    // dengan ALLPROG yang membaca berdasarkan posisi kolom.
    row.__headers = headers;
    row.__cells = cleanedCells;
    row.__normalized = normalized;
    return row;
  }).filter(row => Object.values(row.__normalized).some(Boolean));
}

function groupSum(rows, keyGetter, valueGetter) {
  const map = new Map();

  rows.forEach((row) => {
    const key = String(keyGetter(row) || 'Tidak Terisi').trim() || 'Tidak Terisi';
    const prev = map.get(key) || { name: key, count: 0, value: 0 };

    prev.count += 1;
    prev.value += toNumber(valueGetter(row));
    map.set(key, prev);
  });

  return Array.from(map.values()).sort((a, b) => b.value - a.value);
}

function avg(values) {
  const cleaned = values.map(toNumber).filter((value) => Number.isFinite(value));
  if (!cleaned.length) return 0;
  return cleaned.reduce((total, value) => total + value, 0) / cleaned.length;
}

function sum(values) {
  return values.reduce((total, value) => total + toNumber(value), 0);
}

function isCityAggregateName(name) {
  return String(name || '').trim().toUpperCase() === 'PEMERINTAH KOTA BOGOR';
}

function findNumericByHeader(row, requiredWords = [], optionalWords = []) {
  const map = row && row.__normalized ? row.__normalized : {};
  const required = requiredWords.map(normalizeHeader).filter(Boolean);
  const optional = optionalWords.map(normalizeHeader).filter(Boolean);

  let bestValue = 0;
  let bestWeight = -1;

  Object.entries(map).forEach(([key, value]) => {
    const number = toNumber(value);

    if (!Number.isFinite(number) || number <= 0) {
      return;
    }

    const isMatch = required.every((word) => key.includes(word));

    if (!isMatch) {
      return;
    }

    let weight = 0;
    optional.forEach((word) => {
      if (key.includes(word)) weight += 1;
    });

    if (weight > bestWeight) {
      bestWeight = weight;
      bestValue = number;
    }
  });

  return bestValue;
}

function getLastReasonableItkpNumber(row) {
  const map = row && row.__normalized ? row.__normalized : {};
  const values = Object.entries(map)
    .filter(([key]) => {
      return !key.includes('total rup')
        && !key.includes('total komitmen')
        && !key.includes('total pagu')
        && !key.includes('total realisasi')
        && !key.includes('paket')
        && !key.includes('pagu');
    })
    .map(([, value]) => toNumber(value))
    .filter((value) => Number.isFinite(value) && value > 0 && value <= 30);

  return values.length ? values[values.length - 1] : 0;
}

function getItkpScore(row) {
  const exactValue = toNumber(getField(row, [
    'Nilai ITKP Indikator Pemanfaatan Sistem - skor maksimal 30 (point)',
    'Nilai ITKP - Pemanfaatan Sistem - skor maksimal 30 (point)',
    'Nilai ITKP Pemanfaatan Sistem - skor maksimal 30 (point)',
    'Nilai ITKP Pemanfaatan Sistem',
    'Nilai ITKP Indikator Pemanfaatan Sistem',
    'Pemanfaatan Sistem - skor maksimal 30',
    'Pemanfaatan Sistem'
  ]));

  if (exactValue > 0) {
    return exactValue;
  }

  const headerValue = findNumericByHeader(
    row,
    ['nilai itkp', 'pemanfaatan sistem'],
    ['skor maksimal 30', '30', 'point']
  );

  if (headerValue > 0) {
    return headerValue;
  }

  if (isCityAggregateName(getField(row || {}, ['Satuan Kerja', 'Nama Satuan Kerja', 'nama_satker']))) {
    return getLastReasonableItkpNumber(row || {});
  }

  return 0;
}

function buildItkpProfile(row, fallbackName = 'PEMERINTAH KOTA BOGOR') {
  const sourceRow = row || {};
  const name = getField(sourceRow, ['Satuan Kerja', 'Nama Satuan Kerja', 'nama_satker']) || fallbackName;

  const rupPengumuman = getField(sourceRow, ['Nilai RUP (SIRUP)']);
  const totalKomitmen = getField(sourceRow, ['Total Komitmen (SIRUP)']);

  const rupPenyediaDiumumkan = getField(sourceRow, ['Nilai RUP Penyedia (Indikator B)']);
  const totalKomitmenDiumumkan = getField(sourceRow, ['Total Komitmen Diumumkan']);

  const rupTenderEpurchasing = getField(sourceRow, ['Nilai RUP e-Tendering + ePurchasing']);
  const rupPenyediaIndikatorC = getField(sourceRow, ['Nilai RUP Penyedia (Indikator C)']);

  const realisasiTenderEpurchasing = getField(sourceRow, ['Realisasi e-Tendering + ePurchasing']);
  const rupPenyediaIndikatorD = getField(sourceRow, ['Nilai RUP Penyedia (Indikator D)']);

  const realisasiPengadaanLangsung = getField(sourceRow, ['Realisasi Pengadaan Langsung']);
  const rupPengadaanLangsung = getField(sourceRow, ['Nilai RUP Pengadaan Langsung']);

  const realisasiPenunjukanLangsung = getField(sourceRow, ['Realisasi Penunjukan Langsung']);
  const rupPenunjukanLangsung = getField(sourceRow, ['Nilai RUP Penunjukan Langsung']);

  const rupDigitalisasi = getField(sourceRow, ['Nilai RUP Diumumkan']);
  const realisasiDigitalisasi = getField(sourceRow, ['Nilai Realisasi P&SW']);

  return {
    name,
    __sourceRow: sourceRow,
    score: getItkpScore(sourceRow),
    dimensions: [
      {
        name: 'Pengumuman RUP',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 5 (point) (SIRUP)'])),
        max: 5,
        accent: 'blue',
        route: '',
        hint: 'Rencana Pengadaan',
        detailText: formatCompactPair(rupPengumuman, totalKomitmen)
      },
      {
        name: 'RUP Penyedia diumumkan',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 2.5 (point) (SIRUP)'])),
        max: 2.5,
        accent: 'teal',
        route: '',
        hint: 'Rencana Pengadaan',
        detailText: formatCompactPair(rupPenyediaDiumumkan, totalKomitmenDiumumkan)
      },
      {
        name: 'RUP e-Tendering + e-Purchasing',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 2.5 (point) (et+ep)'])),
        max: 2.5,
        accent: 'purple',
        route: '',
        hint: 'Rencana Pengadaan',
        detailText: formatCompactPair(rupTenderEpurchasing, rupPenyediaIndikatorC)
      },
      {
        name: 'Realisasi e-Tendering + e-Purchasing',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 10 (point) (et+ep)'])),
        max: 10,
        accent: 'orange',
        route: '',
        hint: 'Realisasi',
        detailText: formatCompactPair(realisasiTenderEpurchasing, rupPenyediaIndikatorD)
      },
      {
        name: 'Realisasi Pengadaan Langsung',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 2,5 point (Indikator E)'])),
        max: 2.5,
        accent: 'green',
        route: '',
        hint: 'Realisasi',
        detailText: formatCompactPair(realisasiPengadaanLangsung, rupPengadaanLangsung)
      },
      {
        name: 'Realisasi Penunjukan Langsung',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 2,5 point (Indikator F)'])),
        max: 2.5,
        accent: 'red',
        route: '',
        hint: 'Realisasi',
        detailText: formatCompactPair(realisasiPenunjukanLangsung, rupPenunjukanLangsung)
      },
      {
        name: 'Realisasi Digitalisasi PBJ',
        value: toNumber(getField(sourceRow, ['Nilai ITKP - skor maksimal 5 (point) (P/SW)'])),
        max: 5,
        accent: 'blue',
        route: '',
        hint: 'Realisasi',
        detailText: formatCompactPair(realisasiDigitalisasi, rupDigitalisasi)
      }
    ]
  };
}

function isBlankDash(v) {
  const s = String(v || '').trim();
  return s === '' || s === '-';
}

function containsAny(text, words) {
  const t = String(text || '').toLowerCase();
  return (words || []).some((w) => t.includes(String(w).toLowerCase()));
}

function getMonthOrder(label) {
  const months = {
    januari: 1,
    februari: 2,
    maret: 3,
    april: 4,
    mei: 5,
    juni: 6,
    juli: 7,
    agustus: 8,
    september: 9,
    oktober: 10,
    november: 11,
    desember: 12
  };

  const parts = String(label || '').trim().toLowerCase().split(/\s+/);
  if (parts.length < 2) return 0;
  const bulan = months[parts[0]] || 0;
  const tahun = Number(parts[1] || 0);
  return (tahun * 100) + bulan;
}

function getCurrentMonthOrder() {
  const now = new Date();
  return (now.getFullYear() * 100) + (now.getMonth() + 1);
}

function analyzeDashboardPackageStatuses(rows, metodeRup) {
  const summary = {
    selesai: 0,
    berjalan: 0,
    selesaiPemilihan: 0,
    adendum: 0,
    onProcess: 0,
    completed: 0,
    paymentOutsideSystem: 0
  };

  const isEPurchasing = String(metodeRup || '').toLowerCase().includes('e-purchasing');

  (rows || []).forEach((item) => {
    const status = String(item.status_paket || '').toLowerCase();
    const sumber = String(item.sumber_transaksi || '').toLowerCase();
    const bast = String(item.bast || '').trim();

    if (containsAny(status, ['adendum'])) {
      summary.adendum += 1;
    }

    if (isEPurchasing) {
      if (containsAny(status, ['on process'])) {
        summary.berjalan += 1;
        summary.onProcess += 1;
      } else if (containsAny(status, ['completed'])) {
        summary.selesai += 1;
        summary.completed += 1;
      } else if (containsAny(status, ['payment outside system'])) {
        summary.selesai += 1;
        summary.paymentOutsideSystem += 1;
      } else {
        summary.berjalan += 1;
      }
      return;
    }

    if (sumber === 'non tender' || sumber === 'tender') {
      if (!isBlankDash(bast)) {
        summary.selesai += 1;
      } else if (containsAny(status, ['selesai'])) {
        summary.selesaiPemilihan += 1;
      } else {
        summary.berjalan += 1;
      }
      return;
    }

    if (containsAny(status, ['selesai', 'completed', 'payment outside system'])) {
      summary.selesai += 1;
    } else {
      summary.berjalan += 1;
    }
  });

  return summary;
}

// Status dan perhitungan berikut berasal dari hasil buildMonitoringData() yang
// digunakan persis sama oleh halaman Monitoring Realisasi.
function normalizeSatkerName(value) {
  return String(value || '').trim().toUpperCase().replace(/\s+/g, ' ');
}

function scopeDashboardMonitoringRows(rows, profileName, isCity) {
  if (isCity) return rows || [];
  const key = normalizeSatkerName(profileName);
  return (rows || []).filter(row => normalizeSatkerName(row.satuan_kerja) === key);
}

function buildMonitoringWarningSummary(rows) {
  const summary = {
    totalPaket: (rows || []).length,
    selesai: 0,
    sedangBerjalan: 0,
    belumBerjalan: 0,
    selesaiPemilihan: 0,
    melewatiWaktuPemilihan: 0,
    melebihiPagu: 0,
    perluSesuaikanRup: 0,
    perluCekRiwayat: 0
  };
  (rows || []).forEach(row => {
    if (row.status === 'Selesai') summary.selesai++;
    else if (row.status === 'Berjalan') summary.sedangBerjalan++;
    else if (row.status === 'Belum Berjalan') summary.belumBerjalan++;
    else if (row.status === 'Selesai Proses Pemilihan') summary.selesaiPemilihan++;
    if (row.posisi_jadwal === 'Melewati') summary.melewatiWaktuPemilihan++;
    if (row.progres === 'Melebihi Pagu') summary.melebihiPagu++;
    if (row.kecocokan_rup === 'Perlu Penyesuaian') summary.perluSesuaikanRup++;
    if (row.kecocokan_rup === 'Perlu Verifikasi') summary.perluCekRiwayat++;
  });
  return summary;
}

function getWarningTypeTitle(type) {
  return ({
    selesai: 'Selesai',
    sedangBerjalan: 'Berjalan',
    belumBerjalan: 'Belum Berjalan',
    selesaiPemilihan: 'Selesai Proses Pemilihan',
    melewatiWaktuPemilihan: 'Melewati Waktu Pemilihan',
    melebihiPagu: 'Melebihi Pagu'
  })[type] || 'Detail Paket';
}

function filterWarningRowsByType(rows, type) {
  return (rows || []).filter(row => {
    if (type === 'selesai') return row.status === 'Selesai';
    if (type === 'sedangBerjalan') return row.status === 'Berjalan';
    if (type === 'belumBerjalan') return row.status === 'Belum Berjalan';
    if (type === 'selesaiPemilihan') return row.status === 'Selesai Proses Pemilihan';
    if (type === 'melewatiWaktuPemilihan') return row.posisi_jadwal === 'Melewati';
    if (type === 'melebihiPagu') return row.progres === 'Melebihi Pagu';
    return false;
  });
}

function ensureWarningModalStyle() {
  if (document.getElementById('warningModalStyle')) return;

  const style = document.createElement('style');
  style.id = 'warningModalStyle';
  style.textContent = `
    .warning-modal-overlay{position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,.42);display:flex;align-items:center;justify-content:center;padding:24px;}
    .warning-modal-card{width:min(1180px,100%);max-height:min(86vh,920px);background:#fff;border-radius:24px;border:1px solid #dbe7f3;box-shadow:0 26px 60px rgba(15,23,42,.22);display:flex;flex-direction:column;overflow:hidden;}
    .warning-modal-header,.warning-modal-toolbar,.warning-modal-footer{padding:14px 18px;}
    .warning-modal-header{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;border-bottom:1px solid #e8eff7;}
    .warning-modal-kicker{color:#64748b;font-size:11px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;}
    .warning-modal-header h3{margin:6px 0 0;color:#102544;font-size:28px;line-height:1.1;}
    .warning-modal-close{border:none;width:38px;height:38px;border-radius:999px;cursor:pointer;background:#eef5fb;color:#123a72;font-size:24px;}
    .warning-modal-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #e8eff7;}
    .warning-modal-caption{color:#64748b;font-size:13px;font-weight:700;}
    .warning-modal-button{border:none;background:#123a72;color:#fff;border-radius:12px;padding:10px 14px;cursor:pointer;font-size:13px;font-weight:800;}
    .warning-modal-button:disabled{opacity:.45;cursor:not-allowed;}
    .warning-modal-body{padding:16px 18px;overflow:auto;min-height:220px;}
    .warning-empty{padding:24px;border:1px dashed #dbe7f3;border-radius:18px;color:#64748b;font-weight:700;}
    .warning-table-top-scroll{height:16px;overflow-x:auto;overflow-y:hidden;margin:0 0 8px;border-radius:999px;background:#f3f7fc;}
    .warning-table-top-scroll-inner{height:1px;min-width:1280px;}
    .warning-table-wrap{overflow:auto;}
    .warning-table{width:100%;border-collapse:collapse;min-width:1280px;}
    .warning-table th,.warning-table td{padding:10px 12px;border-bottom:1px solid #edf3f9;text-align:left;font-size:13px;vertical-align:top;}
    .warning-table th{position:sticky;top:0;background:#f8fbff;color:#123a72;font-size:12px;text-transform:uppercase;letter-spacing:.04em;z-index:2;}
    .warning-table tbody tr.warning-row--selesai{background:linear-gradient(90deg,rgba(34,197,94,.11),rgba(255,255,255,.96));}
    .warning-table tbody tr.warning-row--sedang{background:linear-gradient(90deg,rgba(59,130,246,.10),rgba(255,255,255,.96));}
    .warning-table tbody tr.warning-row--belum{background:linear-gradient(90deg,rgba(100,116,139,.10),rgba(255,255,255,.96));}
    .warning-table tbody tr.warning-row--melewati{background:linear-gradient(90deg,rgba(239,68,68,.12),rgba(255,255,255,.96));}
    .warning-table tbody tr.warning-row--melebihi{background:linear-gradient(90deg,rgba(245,158,11,.14),rgba(255,255,255,.96));}
    .warning-badge{display:inline-flex;align-items:center;border-radius:999px;padding:5px 8px;font-size:11px;font-weight:900;white-space:nowrap;}
    .warning-badge--selesai{background:#dcfce7;color:#166534;}
    .warning-badge--sedang{background:#dbeafe;color:#1d4ed8;}
    .warning-badge--belum{background:#f1f5f9;color:#475569;}
    .warning-badge--melewati{background:#fee2e2;color:#b91c1c;}
    .warning-badge--melebihi{background:#fef3c7;color:#b45309;}
    .summary-stat--clickable{width:100%;text-align:left;cursor:pointer;transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease;}
    .summary-stat--clickable:hover{transform:translateY(-1px);box-shadow:0 10px 24px rgba(18,58,114,.10);border-color:#b8d4ef;}
    .summary-stat--success{border-left-color:#22c55e!important;}
    .summary-stat--success b{color:#166534!important;}
    .summary-stat--info{border-left-color:#3b82f6!important;}
    .summary-stat--info b{color:#1d4ed8!important;}
    .summary-stat--muted{border-left-color:#94a3b8!important;}
    .summary-stat--muted b{color:#475569!important;}
    @media (max-width:900px){.warning-modal-card{max-height:92vh;border-radius:18px;}.warning-modal-header h3{font-size:22px;}}
  `;
  document.head.appendChild(style);
}

function closeWarningModal() {
  const overlay = document.getElementById('warningModalOverlay');
  if (overlay) overlay.remove();
  // Tampilan dashboard ditunda saat dialog terbuka, lalu diperbarui ketika ditutup.
  if (overlay && dashboardSnapshotUiPending) {
    requestAnimationFrame(() => {
      if (!document.getElementById('warningModalOverlay') && activePageKey === 'dashboard' && DASHBOARD_STATE.data) {
        dashboardSnapshotUiPending = false;
        renderDashboardReady(DASHBOARD_STATE.data);
        bindDashboardEvents();
        initScrollAnimation();
      }
    });
  }
}


function getWarningUiKey(value) {
  const key = String(value || '').trim().toLowerCase();
  if (key === 'selesai') return 'selesai';
  if (key === 'berjalan') return 'sedang';
  if (key === 'belum berjalan') return 'belum';
  if (key === 'selesai proses pemilihan') return 'selesai';
  if (key === 'melewati') return 'melewati';
  if (key === 'melebihi pagu') return 'melebihi';
  return 'belum';
}

function renderWarningBadge(value) {
  const key = getWarningUiKey(value);
  return `<span class="warning-badge warning-badge--${key}">${escapeHtml(value || '-')}</span>`;
}

function syncWarningModalScrollers() {
  const topScroll = document.getElementById('warningTableTopScroll');
  const topInner = document.getElementById('warningTableTopScrollInner');
  const tableWrap = document.getElementById('warningTableWrap');
  const table = tableWrap ? tableWrap.querySelector('.warning-table') : null;
  if (!topScroll || !topInner || !tableWrap || !table) return;

  topInner.style.width = `${Math.max(table.scrollWidth, tableWrap.scrollWidth)}px`;

  let syncing = false;
  topScroll.onscroll = () => {
    if (syncing) return;
    syncing = true;
    tableWrap.scrollLeft = topScroll.scrollLeft;
    syncing = false;
  };
  tableWrap.onscroll = () => {
    if (syncing) return;
    syncing = true;
    topScroll.scrollLeft = tableWrap.scrollLeft;
    syncing = false;
  };
}

function renderWarningModalPage() {
  const body = document.getElementById('warningModalBody');
  const titleEl = document.getElementById('warningModalTitle');
  const pageInfo = document.getElementById('warningModalPageInfo');
  const prevBtn = document.getElementById('warningModalPrev');
  const nextBtn = document.getElementById('warningModalNext');

  if (!body || !titleEl) return;

  const totalRows = WARNING_MODAL_STATE.filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / WARNING_MODAL_STATE.pageSize));
  WARNING_MODAL_STATE.page = Math.min(Math.max(1, WARNING_MODAL_STATE.page), totalPages);

  const start = (WARNING_MODAL_STATE.page - 1) * WARNING_MODAL_STATE.pageSize;
  const pageRows = WARNING_MODAL_STATE.filteredRows.slice(start, start + WARNING_MODAL_STATE.pageSize);

  titleEl.textContent = `${WARNING_MODAL_STATE.title} · ${totalRows.toLocaleString('id-ID')} paket`;

  if (!pageRows.length) {
    body.innerHTML = `<div class="warning-empty">Tidak ada data untuk kategori ini.</div>`;
  } else {
    body.innerHTML = `
      <div class="warning-table-top-scroll" id="warningTableTopScroll"><div class="warning-table-top-scroll-inner" id="warningTableTopScrollInner"></div></div>
      <div class="warning-table-wrap" id="warningTableWrap">
        <table class="warning-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Kode RUP</th>
              <th>Nama Paket</th>
              <th>Satuan Kerja</th>
              <th>Program</th>
              <th>Kegiatan</th>
              <th>Sub Kegiatan</th>
              <th>Metode</th>
              <th>Pagu RUP</th>
              <th>Nilai Kontrak</th>
              <th>Realisasi Keuangan</th>
              <th>Status</th>
              <th>Posisi Jadwal</th>
              <th>Kesesuaian Kode RUP</th>
              <th>RUP Realisasi</th>
              <th>Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody>
            ${pageRows.map((item, index) => `
              <tr class="warning-row--${getWarningUiKey(item.posisi_jadwal === 'Melewati' ? 'Melewati' : item.status)}">
                <td>${start + index + 1}</td>
                <td>${escapeHtml(item.kode_rup || '-')}</td>
                <td>${escapeHtml(item.nama_paket || '-')}</td>
                <td>${escapeHtml(item.satuan_kerja || '-')}</td>
                <td>${escapeHtml(item.program || '-')}</td>
                <td>${escapeHtml(item.kegiatan || '-')}</td>
                <td>${escapeHtml(item.sub_kegiatan || '-')}</td>
                <td>${escapeHtml(item.metode || '-')}</td>
                <td>${escapeHtml(formatMoney(item.pagu || 0))}</td>
                <td>${escapeHtml(formatMoney(item.nilai_kontrak || 0))}</td>
                <td>${escapeHtml(formatMoney(item.realisasi_keuangan || 0))}</td>
                <td>${renderWarningBadge(item.status)}</td>
                <td>${escapeHtml(item.posisi_jadwal || '-')}</td>
                <td>${escapeHtml(item.kecocokan_rup || '-')}</td>
                <td>${escapeHtml(item.kode_rup_realisasi || '-')}</td>
                <td>${escapeHtml(item.tindak_lanjut_rup !== '-' ? item.tindak_lanjut_rup : (item.warning || 'OK'))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  window.setTimeout(syncWarningModalScrollers, 0);

  if (pageInfo) pageInfo.textContent = `Page ${WARNING_MODAL_STATE.page} / ${totalPages}`;
  if (prevBtn) prevBtn.disabled = WARNING_MODAL_STATE.page <= 1;
  if (nextBtn) nextBtn.disabled = WARNING_MODAL_STATE.page >= totalPages;
}

function ensureXlsxLibrary() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((resolve, reject) => {
    const existing = document.getElementById('xlsxLibraryLoader');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.XLSX), { once: true });
      existing.addEventListener('error', reject, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.id = 'xlsxLibraryLoader';
    script.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
    script.onload = () => resolve(window.XLSX);
    script.onerror = () => reject(new Error('Gagal memuat library XLSX'));
    document.body.appendChild(script);
  });
}

window.SippbjEnsureXlsx = ensureXlsxLibrary;

function mapDashboardWarningExcelRow(item) {
  return {
    'Kode RUP': item.kode_rup || '',
    'Nama Paket': item.nama_paket || '',
    'Satuan Kerja': item.satuan_kerja || '',
    'Program': item.program || '-',
    'Kegiatan': item.kegiatan || '-',
    'Sub Kegiatan': item.sub_kegiatan || '-',
    'Metode Pengadaan': item.metode || '-',
    'Pagu RUP': Number(item.pagu || 0),
    'Nilai Kontrak': Number(item.nilai_kontrak || 0),
    'Realisasi Keuangan': Number(item.realisasi_keuangan || 0),
    'Status': item.status || '',
    'Posisi Jadwal': item.posisi_jadwal || '',
    'Kesesuaian Kode RUP': item.kecocokan_rup || '',
    'Kode RUP Realisasi': item.kode_rup_realisasi || '-',
    'Riwayat Kode RUP': item.riwayat_kode_rup || '-',
    'Tindak Lanjut': item.tindak_lanjut_rup !== '-' ? item.tindak_lanjut_rup : (item.warning || 'OK')
  };
}

async function exportWarningRowsToXlsx() {
  await ensureXlsxLibrary();
  const rows = WARNING_MODAL_STATE.filteredRows.map(mapDashboardWarningExcelRow);
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Monitoring');
  const safeName = WARNING_MODAL_STATE.title.replace(/[^\w\s-]/g, '').replace(/\s+/g, '_');
  XLSX.writeFile(wb, `${safeName || 'monitoring'}_${Date.now()}.xlsx`);
}

async function exportAllWarningRowsToXlsx() {
  await ensureXlsxLibrary();
  const rows = ((DASHBOARD_STATE.data && DASHBOARD_STATE.data.monitoringWarningRows) || []).map(mapDashboardWarningExcelRow);
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Monitoring');
  XLSX.writeFile(wb, `monitoring_realisasi_${Date.now()}.xlsx`);
}

function openWarningModal(type) {
  ensureWarningModalStyle();
  const rows = filterWarningRowsByType((DASHBOARD_STATE.data && DASHBOARD_STATE.data.monitoringWarningRows) || [], type);
  WARNING_MODAL_STATE.rows = rows;
  WARNING_MODAL_STATE.filteredRows = rows;
  WARNING_MODAL_STATE.type = type;
  WARNING_MODAL_STATE.title = getWarningTypeTitle(type);
  WARNING_MODAL_STATE.page = 1;
  closeWarningModal();

  const overlay = document.createElement('div');
  overlay.id = 'warningModalOverlay';
  overlay.className = 'warning-modal-overlay';
  overlay.innerHTML = `
    <div class="warning-modal-card" role="dialog" aria-modal="true">
      <div class="warning-modal-header">
        <div>
          <div class="warning-modal-kicker">Detail Monitoring Realisasi</div>
          <h3 id="warningModalTitle">${escapeHtml(WARNING_MODAL_STATE.title)}</h3>
        </div>
        <button type="button" class="warning-modal-close" id="warningModalClose" aria-label="Tutup"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="warning-modal-toolbar">
        <div class="warning-modal-caption">Data dan status sama dengan Monitoring Realisasi, sesuai satuan kerja yang dipilih.</div>
        <button type="button" class="warning-modal-button" id="warningModalExport">Export Status Ini</button>
        <button type="button" class="warning-modal-button warning-modal-button--all" id="warningModalExportAll">Export Semua Paket</button>
      </div>
      <div class="warning-modal-body" id="warningModalBody"></div>
      <div class="warning-modal-footer">
        <button type="button" class="warning-modal-button" id="warningModalPrev">Prev</button>
        <span id="warningModalPageInfo">Page 1 / 1</span>
        <button type="button" class="warning-modal-button" id="warningModalNext">Next</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  renderWarningModalPage();

  document.getElementById('warningModalClose')?.addEventListener('click', closeWarningModal);
  document.getElementById('warningModalPrev')?.addEventListener('click', () => {
    WARNING_MODAL_STATE.page -= 1;
    renderWarningModalPage();
  });
  document.getElementById('warningModalNext')?.addEventListener('click', () => {
    WARNING_MODAL_STATE.page += 1;
    renderWarningModalPage();
  });
  document.getElementById('warningModalExport')?.addEventListener('click', () => {
    exportWarningRowsToXlsx().catch((error) => alert(error.message || 'Gagal export XLSX'));
  });
  document.getElementById('warningModalExportAll')?.addEventListener('click', () => {
    exportAllWarningRowsToXlsx().catch((error) => alert(error.message || 'Gagal export XLSX'));
  });
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeWarningModal();
  });
}

function analyzeDashboardData(raw) {
  const itkpAllRows = raw.itkp || [];
  const planningRows = raw.perencanaan || [];
  const realRows = raw.realisasi || [];

  const getSatker = (row) => getField(row, ['Satuan Kerja', 'Nama Satuan Kerja', 'nama_satker']);
  const getMetode = (row) => getField(row, ['Metode Pengadaan', 'mtd_pemilihan', 'Sumber Transaksi']);
  const getPagu = (row) => getField(row, ['Nilai Pagu', 'Pagu', 'Total Pagu']);
  const getRealisasi = (row) => getField(row, ['Nilai Realisasi', 'Total Realisasi', 'nilai_realisasi']);
  const getStatus = (row) => getField(row, ['Status Paket', 'status_paket', 'Status']);

  const itkpOpdRows = itkpAllRows.filter((row) => !isCityAggregateName(getSatker(row)));
  const cityRow = itkpAllRows.find((row) => isCityAggregateName(getSatker(row))) || null;
  const cityProfile = buildItkpProfile(cityRow || {}, 'PEMERINTAH KOTA BOGOR');

  const profiles = [cityProfile]
    .concat(itkpOpdRows.map((row) => buildItkpProfile(row, getSatker(row))))
    .filter((profile) => profile.name);

  const selectedName = DASHBOARD_STATE.selectedItkpSatker || cityProfile.name;
  const selectedProfile = profiles.find((profile) => profile.name === selectedName) || cityProfile;
  DASHBOARD_STATE.selectedItkpSatker = selectedProfile.name;

  const selectedIsCity = isCityAggregateName(selectedProfile.name);

  const selectedSatkerKey = normalizeSatkerName(selectedProfile.name);
  const isSelectedSatkerRow = (row) => {
    if (selectedIsCity) return true;
    return normalizeSatkerName(getSatker(row)) === selectedSatkerKey;
  };

  const scopedPlanningRows = planningRows.filter(isSelectedSatkerRow);
  const scopedRealRows = realRows.filter(isSelectedSatkerRow);

  const totalPagu = sum(scopedPlanningRows.map(getPagu));
  const totalRealisasi = sum(scopedRealRows.map(getRealisasi));
  const realisasiPersen = totalPagu > 0 ? (totalRealisasi / totalPagu) * 100 : 0;

  const selesaiRows = scopedRealRows.filter((row) => /selesai|completed|paket selesai/i.test(getStatus(row)));
  const processRows = scopedRealRows.filter((row) => /process|proses|berlangsung|sedang/i.test(getStatus(row)));
  const bastRows = scopedRealRows.filter((row) => String(getField(row, ['BAST', 'dok_realisasi'])).trim() && String(getField(row, ['BAST', 'dok_realisasi'])).trim() !== '-');

  const byMetodePlanning = groupSum(scopedPlanningRows, getMetode, getPagu);
  const byMetodeReal = groupSum(scopedRealRows, getMetode, getRealisasi);
  const bySatkerPlanning = groupSum(scopedPlanningRows, getSatker, getPagu);
  const bySatkerReal = groupSum(scopedRealRows, getSatker, getRealisasi);

  const scoreRows = itkpOpdRows.map((row) => ({
    name: getSatker(row) || getField(row, ['Satuan Kerja']),
    score: getItkpScore(row)
  })).filter((item) => item.name && !isCityAggregateName(item.name));

  const topItkp = [...scoreRows].sort((a, b) => b.score - a.score).slice(0, 8);
  const lowItkp = [...scoreRows].sort((a, b) => a.score - b.score).slice(0, 8);

  const monitoringWarningRows = scopeDashboardMonitoringRows(raw.monitoringRows || [], selectedProfile.name, selectedIsCity);
  const warningSummary = buildMonitoringWarningSummary(monitoringWarningRows);

  return {
    itkpRows: itkpOpdRows,
    planningRows,
    realRows,
    monitoringAllRows: raw.monitoringRows || [],
    totalOpd: itkpOpdRows.length,
    scopeName: selectedProfile.name,
    scopeIsCity: selectedIsCity,
    scopedPlanningRows,
    scopedRealRows,
    totalPaketRup: scopedPlanningRows.length,
    totalPaketRealisasi: scopedRealRows.length,
    totalPagu,
    totalRealisasi,
    realisasiPersen,
    selesaiCount: selesaiRows.length,
    processCount: processRows.length,
    bastCount: bastRows.length,
    itkpOverall: cityProfile.score,
    dimensions: selectedProfile.dimensions,
    cityProfile,
    selectedProfile,
    itkpProfiles: profiles,
    byMetodePlanning,
    byMetodeReal,
    bySatkerPlanning,
    bySatkerReal,
    topItkp,
    lowItkp,
    warningSummary,
    monitoringWarningRows
  };
}

// Dashboard penting hanya menunggu 3 sumber. ALLPROG dimuat setelah
// frame pertama, agar satu spreadsheet besar tidak mengunci seluruh halaman.
async function loadDashboardData(force = false) {
  if (DASHBOARD_STATE.data && !force) return DASHBOARD_STATE.data;
  if (DASHBOARD_STATE.promise) return DASHBOARD_STATE.promise;

  const generation = ++dashboardLoadGeneration;
  DASHBOARD_STATE.loading = true;
  DASHBOARD_STATE.error = null;
  dashboardWarningPromise = null;
  const task = (async () => {
    try {
      const [itkp, perencanaan, realisasi] = await Promise.all([
        fetchSheetRows(DASHBOARD_SHEETS.itkp, force),
        fetchSheetRows(DASHBOARD_SHEETS.perencanaan, force),
        fetchSheetRows(DASHBOARD_SHEETS.realisasi, force)
      ]);
      if (generation !== dashboardLoadGeneration) return DASHBOARD_STATE.data;
      const data = analyzeDashboardData({itkp, perencanaan, realisasi, monitoringRows: dashboardMonitoringRows || []});
      // Status belum tersedia bukan nol, tunggu mesin Monitoring Realisasi.
      data.monitoringPending = !dashboardMonitoringRows;
      data.monitoringError = '';
      DASHBOARD_STATE.data = data;
      DASHBOARD_STATE.loadedAt = new Date();
      // Mesin Monitoring Realisasi dimulai SETELAH loading Kepka 74.
      // Tidak ikut menahan loading awal Dashboard.
      return data;
    } catch (error) {
      DASHBOARD_STATE.error = error;
      throw error;
    } finally {
      DASHBOARD_STATE.loading = false;
      DASHBOARD_STATE.promise = null;
    }
  })();
  DASHBOARD_STATE.promise = task;
  return task;
}

// Mesin data mengambil sumber yang sama dengan Monitoring Realisasi,
// sehingga status/rekap dashboard bukan lagi hasil sheet ALLPROG.
function ensureDashboardMonitoringEngine() {
  if (typeof window.SippbjMonitoringWarningService === 'function') return Promise.resolve();
  if (dashboardMonitoringEnginePromise) return dashboardMonitoringEnginePromise;
  dashboardMonitoringEnginePromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = cacheBust(APP_ROUTES['monitoring-perencanaan'].js);
    script.dataset.dashboardMonitoringEngine = 'true';
    script.onload = () => {
      if (typeof window.SippbjMonitoringWarningService === 'function') resolve();
      else reject(new Error('Mesin Monitoring Realisasi belum tersedia.'));
    };
    script.onerror = () => reject(new Error('Gagal memuat mesin Monitoring Realisasi.'));
    document.body.appendChild(script);
  }).catch(error => {
    dashboardMonitoringEnginePromise = null;
    throw error;
  });
  return dashboardMonitoringEnginePromise;
}

async function getDashboardMonitoringRows(force = false) {
  if (dashboardMonitoringRows && !force) return dashboardMonitoringRows;
  if (dashboardMonitoringRowsPromise) return dashboardMonitoringRowsPromise;
  dashboardMonitoringRowsPromise = (async () => {
    await ensureDashboardMonitoringEngine();
    const rows = await window.SippbjMonitoringWarningService({
      force,
      onUpdate(updatedRows) {
        // Pembaruan live diselesaikan setelah promise snapshot, agar data
        // baru tidak tertimpa data lama bila Google Sheet sangat cepat.
        window.setTimeout(() => {
          dashboardMonitoringRows = updatedRows;
          if (!DASHBOARD_STATE.data) return;
          updateDashboardWarningScope(DASHBOARD_STATE.data, updatedRows);
          updateDashboardWarningCard();
        }, 0);
      }
    });
    dashboardMonitoringRows = rows;
    return rows;
  })().finally(() => { dashboardMonitoringRowsPromise = null; });
  return dashboardMonitoringRowsPromise;
}

async function loadDashboardWarnings(force = false, generation = dashboardLoadGeneration) {
  if (dashboardWarningPromise) return dashboardWarningPromise;
  dashboardWarningPromise = (async () => {
    try {
      const rows = await getDashboardMonitoringRows(force);
      if (generation !== dashboardLoadGeneration || !DASHBOARD_STATE.data) return;
      updateDashboardWarningScope(DASHBOARD_STATE.data, rows);
      DASHBOARD_STATE.data.monitoringError = '';
      DASHBOARD_STATE.data.monitoringPending = false;
    } catch (error) {
      if (generation !== dashboardLoadGeneration || !DASHBOARD_STATE.data) return;
      console.warn('Paket Warning Monitoring Realisasi belum dapat dimuat:', error);
      DASHBOARD_STATE.data.monitoringPending = false;
      DASHBOARD_STATE.data.monitoringError = error.message || 'Sumber Monitoring Realisasi belum tersedia.';
    } finally {
      if (generation === dashboardLoadGeneration) {
        dashboardWarningPromise = null;
        updateDashboardWarningCard();
      }
    }
  })();
  return dashboardWarningPromise;
}

function updateDashboardWarningScope(data, rows = dashboardMonitoringRows || []) {
  data.monitoringAllRows = rows;
  data.monitoringWarningRows = scopeDashboardMonitoringRows(rows, data.selectedProfile.name, data.scopeIsCity);
  data.warningSummary = buildMonitoringWarningSummary(data.monitoringWarningRows);
}

function updateDashboardWarningCard() {
  if (activePageKey !== 'dashboard' || !DASHBOARD_STATE.data) return;
  const card = document.getElementById('dashboardWarningCard');
  if (!card) return;
  const data = DASHBOARD_STATE.data;
  card.outerHTML = renderQuickSummaryCard(data, data.scopeIsCity ? 'Kota Bogor' : data.selectedProfile.name,
    data.scopeIsCity ? 'Akumulasi seluruh satuan kerja Kota Bogor' : `Filter khusus ${data.selectedProfile.name}`);
  bindDashboardWarningEvents();
}

function renderDashboardSkeleton() {
  persistDashboardContext();

  contentArea.innerHTML = `
    <section class="hero-card hero-card--dashboard">
      <div class="hero-glow"></div>
      <div class="hero-kicker">SIPPBJ · Sistem Informasi Pelaporan Pengadaan Barang Jasa</div>
      <h3>Dashboard Pengadaan Barang/Jasa Kota Bogor</h3>
      <p></p>

      <div class="dashboard-loading">
        <div class="loading-orb"></div>
        <div>
          <b>Memuat data dashboard...</b>
          <span>Mengambil data dan menyusun analisis Kota Bogor.</span>
        </div>
      </div>
    </section>
  `;
}

function renderDashboardError(error) {
  persistDashboardContext();

  contentArea.innerHTML = `
    <section class="hero-card hero-card--dashboard">
      <div class="hero-kicker">SIPPBJ · Dashboard</div>
      <h3>Data dashboard belum bisa dimuat</h3>
      <p>${escapeHtml(error.message || 'Terjadi kendala saat mengambil data.')}</p>
      <div class="hero-actions">
        <button class="lux-button lux-button--light" type="button" id="retryDashboardButton">Coba Muat Ulang</button>
      </div>
    </section>

    <section class="card">
      <h3>Yang perlu dicek</h3>
      <div class="insight-list">
        <div class="insight-item">
          <b>1. Share spreadsheet</b>
          <span>Pastikan file Google Sheet dapat dibaca minimal oleh viewer/link terkait.</span>
        </div>
        <div class="insight-item">
          <b>2. GID sheet</b>
          <span>FIX ITKP OPD (TRAX ITKP KEPKA 74 2026): dibaca berdasarkan nama sheet, D_PERENCANAAN: 1819757327, D_REALISASI: 325886021.</span>
        </div>
        <div class="insight-item">
          <b>3. Header</b>
          <span>Jangan ubah nama header utama seperti Nama Satuan Kerja, Metode Pengadaan, Nilai Pagu, Nilai Realisasi, dan Nilai ITKP.</span>
        </div>
      </div>
    </section>
  `;

  const retry = document.getElementById('retryDashboardButton');
  if (retry) {
    retry.addEventListener('click', () => {
      DASHBOARD_STATE.data = null;
      renderDashboard(true);
    });
  }
}

const ITKP74_PREFETCH = {
  spreadsheetId: '1sjrl57Gv9K0Xv_KNcPJSZggGDsFa0tv7DyRSUcc_JAM',
  sheet: 'ITKP_REKAP_OPD',
  range: 'A1:AD250',
  cacheMs: 300000
};

function parseCsvForItkpCache(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows[0].map((h) => String(h || '').trim());
  return rows.slice(1)
    .filter((r) => r.some((cell) => String(cell || '').trim() !== ''))
    .map((r) => {
      const out = {};
      headers.forEach((h, i) => { if (h) out[h] = r[i] ?? ''; });
      return out;
    });
}

async function prefetchItkp74Rekap(force = false) {
  window.__itkp74DataCache = window.__itkp74DataCache || {};
  const now = Date.now();
  const cfg = ITKP74_PREFETCH;
  const cacheKey = `${cfg.spreadsheetId}|${cfg.sheet}|${cfg.range}`;
  const cached = window.__itkp74DataCache[cacheKey];
  if (!force && cached && now - cached.time < cfg.cacheMs) return cached.rows;
  const bucket = Math.floor(now / cfg.cacheMs);
  const url = `https://docs.google.com/spreadsheets/d/${cfg.spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(cfg.sheet)}&range=${encodeURIComponent(cfg.range)}&v=${bucket}`;
  const text = await window.SippbjFastData.fetchText(url, {force, persist:true, ttlMs:cfg.cacheMs});
  if (/<!doctype html|<html/i.test(text.slice(0, 300))) throw new Error('ITKP rekap belum dapat dibaca.');
  const rows = parseCsvForItkpCache(text);
  window.__itkp74DataCache[cacheKey] = { time: now, rows };
  return rows;
}

async function renderDashboard(force = false) {
  // Snapshot otomatis tidak boleh menimpa data Refresh manual yang lebih baru.
  if (force) dashboardLastManualRefreshAt = Date.now();
  const renderToken = ++dashboardRenderToken;
  const firstBoot = !dashboardBootShownThisSession;
  if (firstBoot) {
    dashboardBootShownThisSession = true;
    showDashboardBootLoading();
  }
  if (DASHBOARD_STATE.data && !force && !firstBoot) {
    renderDashboardReady(DASHBOARD_STATE.data);
    bindDashboardEvents();
    return;
  }
  renderDashboardSkeleton();

  // Sumber ITKP Kepka 74 dimulai SEKETIKA, paralel dengan 3 sumber dashboard.
  // Ini menggantikan v3 yang baru memulai prefetch SESUDAH overlay ditutup.
  // Modul Kepka 74 juga dipanaskan selama overlay masih terlihat.
  let kepkaFinished = 0;
  let dashboardFinished = false;
  const updateBootProgress = (sourceName) => {
    if (!firstBoot || renderToken !== dashboardRenderToken) return;
    const pct = Math.min(94, 8 + Math.round(65 * kepkaFinished / ITKP74_BOOT_SOURCES.length) + (dashboardFinished ? 21 : 0));
    const suffix = sourceName ? ` Selesai: ${sourceName}.` : '';
    setDashboardBootProgress(pct, 'Menyiapkan ITKP Kepka 74...', `${kepkaFinished}/${ITKP74_BOOT_SOURCES.length} sumber ITKP siap.${suffix}`);
  };
  const kepkaPromise = firstBoot
    ? prefetchItkp74ForFirstBoot((progress) => {
        kepkaFinished = progress.completed;
        updateBootProgress(progress.name);
      })
    : null;
  const modulePromise = firstBoot
    ? Promise.all(ITKP74_BOOT_PAGES.map(key => warmModuleRoute(key)))
    : null;

  try {
    const data = await loadDashboardData(force);
    if (renderToken !== dashboardRenderToken || !data) return;
    dashboardFinished = true;
    if (firstBoot) {
      updateBootProgress('Dashboard');
      // Overlay depan hanya selesai setelah Kepka benar-benar di-cache.
      // Tidak ada banner "Memuat data ITKP" saat pertama buka submenu.
      const [result] = await Promise.all([kepkaPromise, modulePromise]);
      if (renderToken !== dashboardRenderToken) return;
      if (result.failed) {
        console.warn(`Sebagian data ITKP Kepka 74 gagal diunduh (${result.failed}/${result.total}); submenu akan mencoba ulang bila dibuka.`);
      }
    }
    renderDashboardReady(data);
    bindDashboardEvents();
    if (firstBoot) hideDashboardBootLoading(true);
    // Pembacaan ALLPROG tidak boleh bersaing dengan preload Kepka 74.
    requestAnimationFrame(() => {
      if (renderToken === dashboardRenderToken) void loadDashboardWarnings(force, dashboardLoadGeneration);
    });
  } catch (error) {
    if (renderToken !== dashboardRenderToken) return;
    console.error('Dashboard gagal dimuat:', error);
    renderDashboardError(error);
    if (firstBoot) hideDashboardBootLoading(false);
  }
}

// Auto-update hanya membaca snapshot baru yang sudah terbit, tidak mengulang
// loading depan, tidak memanggil Google Sheets, dan tidak mengganggu menu lain.
window.addEventListener('sippbj:dashboard-snapshot-updated', async (event) => {
  const publishedAt = Date.parse(event.detail?.generatedAt || '');
  if (!Number.isFinite(publishedAt) || publishedAt < dashboardLastManualRefreshAt ||
      !DASHBOARD_STATE.data || DASHBOARD_STATE.loading) return;
  const generation = dashboardLoadGeneration;
  const token = ++dashboardSnapshotApplyToken;
  try {
    const [itkp, perencanaan, realisasi] = await Promise.all([
      fetchSheetRows(DASHBOARD_SHEETS.itkp),
      fetchSheetRows(DASHBOARD_SHEETS.perencanaan),
      fetchSheetRows(DASHBOARD_SHEETS.realisasi)
    ]);
    if (generation !== dashboardLoadGeneration || token !== dashboardSnapshotApplyToken ||
        dashboardLastManualRefreshAt > publishedAt || DASHBOARD_STATE.loading || !DASHBOARD_STATE.data) return;
    const previous = DASHBOARD_STATE.data;
    const next = analyzeDashboardData({
      itkp, perencanaan, realisasi,
      monitoringRows: dashboardMonitoringRows || previous.monitoringAllRows || []
    });
    next.monitoringPending = previous.monitoringPending;
    next.monitoringError = previous.monitoringError;
    DASHBOARD_STATE.data = next;
    DASHBOARD_STATE.error = null;
    DASHBOARD_STATE.loadedAt = new Date(publishedAt);
    if (activePageKey !== 'dashboard') return;
    if (document.getElementById('warningModalOverlay')) {
      dashboardSnapshotUiPending = true;
      return;
    }
    const scrollTop = contentArea.scrollTop;
    renderDashboardReady(next);
    bindDashboardEvents();
    initScrollAnimation();
    contentArea.scrollTop = scrollTop;
  } catch (error) {
    console.warn('Pembaruan otomatis Dashboard belum berhasil:', error);
  }
});

function renderDashboardReady(data) {
  const lastUpdate = DASHBOARD_STATE.loadedAt
    ? DASHBOARD_STATE.loadedAt.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    : '-';

  const selectedProfile = data.selectedProfile || data.cityProfile;
  const scopeLabel = data.scopeIsCity ? 'Kota Bogor' : selectedProfile.name;
  const scopeDesc = data.scopeIsCity
    ? 'Akumulasi seluruh satuan kerja Kota Bogor'
    : `Filter khusus ${selectedProfile.name}`;
  const profileKicker = data.scopeIsCity
    ? 'Profile Kota Bogor'
    : `Profile ${selectedProfile.name}`;

  persistDashboardContext();

  contentArea.innerHTML = `
    <section class="hero-card hero-card--dashboard">
      <div class="hero-glow"></div>

      <div class="hero-topline">
        <div>
          <div class="hero-kicker">SIPPBJ · Sistem Informasi Pelaporan Pengadaan Barang Jasa</div>
          <h3>Dashboard Pengadaan Barang/Jasa Kota Bogor</h3>
          <p>Ringkasan ITKP Kota Bogor, profil perencanaan, realisasi paket, metode pengadaan, dan performa OPD/Sub OPD.</p>
        </div>

        <div class="hero-badge">
          <span>Update</span>
          <b>${escapeHtml(lastUpdate)}</b>
        </div>
      </div>

      <div class="stats-grid dashboard-kpi-grid">
        ${renderKpiCard(data.scopeIsCity ? 'Skor ITKP Kota Bogor' : 'Skor ITKP Satuan Kerja', formatScore(selectedProfile.score), data.scopeIsCity ? 'PEMERINTAH KOTA BOGOR' : selectedProfile.name, uiIcon('chart'), '')}
        ${renderKpiCard('Perencanaan', formatMoney(data.totalPagu), `${formatNumber(data.totalPaketRup)} paket · ${scopeLabel}`, uiIcon('clipboard'), '')}
        ${renderKpiCard('Pagu Realisasi', formatMoney(data.totalRealisasi), `${formatPercent(data.realisasiPersen)} dari pagu · ${scopeLabel}`, uiIcon('coins'), getToneByPercent(data.realisasiPersen))}
        ${renderKpiCard('Paket Realisasi', formatNumber(data.totalPaketRealisasi), `${formatNumber(data.selesaiCount)} selesai · ${formatNumber(data.processCount)} proses · ${scopeLabel}`, uiIcon('package'), '')}
      </div>

      <div class="hero-actions">
        <button class="lux-button lux-button--light" type="button" id="refreshDashboardButton">Refresh Data</button>
        <button class="lux-button lux-button--ghost" type="button" data-quick="monitoring-sirup">Buka ITKP SiRUP</button>
        <button class="lux-button lux-button--ghost" type="button" data-quick="monitoring-perencanaan">Buka Monitoring Realisasi</button>
      </div>
    </section>

    <section class="dashboard-grid dashboard-grid--main">
      <div class="card procurement-map-card">
        <div class="section-title-row section-title-row--select">
          <div>
            <span class="section-kicker">${escapeHtml(profileKicker)}</span>
            <h3>ITKP KEPKA 74 2026</h3>
            <p class="section-subnote">Pilih satuan kerja untuk melihat capaian 7 indikator pemanfaatan sistem.</p>
          </div>

          <label class="satker-select-wrap">
            <span>Pilih Satuan Kerja</span>
            <div class="satker-combobox" id="itkpSatkerCombobox">
              <div class="satker-combobox-top">
                <input type="search" id="itkpSatkerSearch" class="satker-select satker-search" autocomplete="off" placeholder="Cari satuan kerja..." value="${escapeHtml(selectedProfile.name)}">
                <button class="satker-combobox-toggle" type="button" id="itkpSatkerToggle" aria-label="Buka daftar satuan kerja">${uiIcon('chevron')}</button>
              </div>
              <div class="satker-dropdown" id="itkpSatkerDropdown">
                ${data.itkpProfiles.map((profile) => `
                  <button class="satker-option ${profile.name === selectedProfile.name ? 'is-active' : ''}" type="button" data-satker-option="${escapeHtml(profile.name)}">${escapeHtml(profile.name)}</button>
                `).join('')}
              </div>
            </div>
          </label>
        </div>

        <div class="itkp-radar-layout">
          <div class="score-orbit">
            <div class="score-ring score-ring--${getToneByPercent((selectedProfile.score / 30) * 100)}" style="--score:${Math.min(100, (selectedProfile.score / 30) * 100)}; --score-color:${getToneColor((selectedProfile.score / 30) * 100)}">
              <div class="score-core">
                <span>${escapeHtml(selectedProfile.name === 'PEMERINTAH KOTA BOGOR' ? 'ITKP KOTA' : 'ITKP OPD')}</span>
                <b>${formatScore(selectedProfile.score)}</b>
                <small>dari 30 poin</small>
              </div>
            </div>
            <div class="score-caption">${escapeHtml(selectedProfile.name)}</div>
          </div>

          <div class="dimensions dimensions--lux dimensions--clickable">
            ${selectedProfile.dimensions.map(renderDimension).join('')}
          </div>
        </div>
      </div>

      ${renderDistributionCard(data, scopeLabel)}
    </section>

    <section class="dashboard-grid dashboard-grid--analysis">
      ${renderMethodComparisonCard(data, scopeLabel)}

      <div class="dashboard-side-stack">
        ${renderQuickSummaryCard(data, scopeLabel, scopeDesc)}

        <div class="card">
          <div class="section-title-row">
            <div>
              <span class="section-kicker">Akses Cepat</span>
              <h3>Akses Cepat</h3>
            </div>
          </div>

          <div class="quick-grid quick-grid--compact">
            ${renderQuickCard(uiIcon('clipboard'), 'linear-gradient(135deg,#2563eb,#22c55e)', 'Rapor PBJ', 'Buka portal laporan Rapor PBJ perangkat daerah.', 'rapor-pbj')}
            ${renderQuickCard(uiIcon('trophy'), 'linear-gradient(135deg,#7c54e9,#a075f3)', 'Pemenang Pengadaan', 'Telusuri portal pencarian paket penyedia dan paket aktif.', 'pemenang-pengadaan')}
            ${renderQuickCard(uiIcon('layers'), 'linear-gradient(135deg,#ef8d21,#f8b14c)', 'Monitoring Paket Konsolidasi', 'Pantau paket konsolidasi yang sudah disiapkan di portal.', 'monitoring-konsolidasi')}
            ${renderQuickCard(uiIcon('linechart'), 'linear-gradient(135deg,#0f766e,#22c55e)', 'Looker Studio ITKP', 'Buka dashboard indikator pemanfaatan sistem di Looker Studio.', '', 'https://datastudio.google.com/embed/u/0/reporting/e350ffdc-fa56-4e6c-8be0-14de39b0ec4b/page/ycoYF')}
          </div>
        </div>
      </div>
    </section>

    <section class="dashboard-grid dashboard-grid--two">
      <div class="card">
        <div class="section-title-row">
          <div>
            <span class="section-kicker">Ranking Satuan Kerja</span>
            <h3>Nilai ITKP Tertinggi</h3>
          </div>
          <span class="soft-pill">Top 8 · FIX ITKP OPD</span>
        </div>
        <div class="rank-table">
          ${renderRankRows(data.topItkp, 'top')}
        </div>
      </div>

      <div class="card">
        <div class="section-title-row">
          <div>
            <span class="section-kicker">Perlu Atensi</span>
            <h3>Nilai ITKP Terendah</h3>
          </div>
          <span class="soft-pill">Bottom 8 · FIX ITKP OPD</span>
        </div>
        <div class="rank-table">
          ${renderRankRows(data.lowItkp, 'low')}
        </div>
      </div>
    </section>

    <section class="card">
      <div class="section-title-row">
        <div>
          <span class="section-kicker">Profil Belanja · ${escapeHtml(scopeLabel)}</span>
          <h3>${data.scopeIsCity ? 'Top OPD Berdasarkan Pagu Perencanaan & Realisasi' : 'Ringkasan Pagu Perencanaan & Realisasi OPD Terpilih'}</h3>
        </div>
        <span class="soft-pill">Profil belanja</span>
      </div>

      <div class="dashboard-grid dashboard-grid--two no-margin">
        <div class="neo-panel">
          <h4>Pagu Perencanaan Terbesar</h4>
          <div class="compact-list">
            ${renderCompactList(data.bySatkerPlanning.slice(0, 10), 'pagu')}
          </div>
        </div>

        <div class="neo-panel">
          <h4>Realisasi Terbesar</h4>
          <div class="compact-list">
            ${renderCompactList(data.bySatkerReal.slice(0, 10), 'realisasi')}
          </div>
        </div>
      </div>
    </section>

    <div class="footer-note">© 2023 BenRama - TRAXPBJ</div>
  `;
}

function bindDashboardWarningEvents() {
  document.querySelectorAll('#dashboardWarningCard [data-warning-type]').forEach(item => {
    item.addEventListener('click', () => openWarningModal(item.dataset.warningType || ''));
  });
  document.querySelector('#dashboardWarningCard [data-warning-retry]')?.addEventListener('click', () => {
    if (!DASHBOARD_STATE.data || dashboardWarningPromise) return;
    DASHBOARD_STATE.data.monitoringPending = true;
    DASHBOARD_STATE.data.monitoringError = '';
    updateDashboardWarningCard();
    void loadDashboardWarnings(true);
  });
}

let dashboardOutsideClickHandler = null;

function bindDashboardEvents() {
  const refresh = document.getElementById('refreshDashboardButton');

  if (refresh) {
    refresh.addEventListener('click', () => {
      DASHBOARD_STATE.data = null;
      renderDashboard(true);
    });
  }

  const rerenderDashboardBySatker = (satkerName) => {
    DASHBOARD_STATE.selectedItkpSatker = satkerName;
    persistDashboardContext();

    if (DASHBOARD_STATE.data) {
      const previousData = DASHBOARD_STATE.data;
      DASHBOARD_STATE.data = analyzeDashboardData({
        itkp: previousData.cityProfile && previousData.cityProfile.__sourceRow
          ? previousData.itkpRows.concat([previousData.cityProfile.__sourceRow])
          : previousData.itkpRows,
        perencanaan: previousData.planningRows,
        realisasi: previousData.realRows,
        monitoringRows: previousData.monitoringAllRows
      });
      DASHBOARD_STATE.data.monitoringPending = previousData.monitoringPending;
      DASHBOARD_STATE.data.monitoringError = previousData.monitoringError;
      renderDashboardReady(DASHBOARD_STATE.data);
      bindDashboardEvents();
      initScrollAnimation();
    }
  };

  const satkerSearch = document.getElementById('itkpSatkerSearch');
  const satkerToggle = document.getElementById('itkpSatkerToggle');
  const satkerDropdown = document.getElementById('itkpSatkerDropdown');
  const satkerCombobox = document.getElementById('itkpSatkerCombobox');

  if (satkerSearch && satkerDropdown) {
    const optionButtons = () => Array.from(satkerDropdown.querySelectorAll('[data-satker-option]'));

    const openDropdown = () => satkerCombobox?.classList.add('is-open');
    const closeDropdown = () => satkerCombobox?.classList.remove('is-open');

    const filterOptions = () => {
      const keyword = String(satkerSearch.value || '').trim().toLowerCase();
      let visibleCount = 0;

      optionButtons().forEach((button) => {
        const name = String(button.dataset.satkerOption || '').toLowerCase();
        const visible = !keyword || name.includes(keyword);
        button.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      satkerDropdown.classList.toggle('is-empty', visibleCount === 0);
    };

    satkerSearch.addEventListener('focus', () => {
      openDropdown();
      filterOptions();
    });

    satkerSearch.addEventListener('input', () => {
      openDropdown();
      filterOptions();
    });

    satkerSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDropdown();
      if (event.key === 'Enter') {
        const exactButton = optionButtons().find((button) => !button.hidden && String(button.dataset.satkerOption || '').toUpperCase() === String(satkerSearch.value || '').trim().toUpperCase());
        if (exactButton) {
          event.preventDefault();
          rerenderDashboardBySatker(exactButton.dataset.satkerOption);
          closeDropdown();
        }
      }
    });

    satkerToggle?.addEventListener('click', () => {
      satkerCombobox?.classList.toggle('is-open');
      filterOptions();
      if (satkerCombobox?.classList.contains('is-open')) satkerSearch.focus();
    });

    optionButtons().forEach((button) => {
      button.addEventListener('click', () => {
        satkerSearch.value = button.dataset.satkerOption || '';
        rerenderDashboardBySatker(button.dataset.satkerOption || 'PEMERINTAH KOTA BOGOR');
        closeDropdown();
      });
    });

    // Hindari menumpuk document listener setiap filter OPD dirender ulang.
    if (dashboardOutsideClickHandler) {
      document.removeEventListener('click', dashboardOutsideClickHandler);
    }
    dashboardOutsideClickHandler = (event) => {
      if (!satkerCombobox?.contains(event.target)) closeDropdown();
    };
    document.addEventListener('click', dashboardOutsideClickHandler);
  }

  const donutSegments = Array.from(contentArea.querySelectorAll('[data-method-segment]'));
  const donutLegends = Array.from(contentArea.querySelectorAll('[data-method-legend]'));
  const insightName = document.getElementById('distributionInsightName');
  const insightValue = document.getElementById('distributionInsightValue');
  const insightMeta = document.getElementById('distributionInsightMeta');
  const insightColor = document.getElementById('distributionInsightColor');

  const setActiveDistribution = (dataset) => {
    if (!dataset) return;
    const activeName = String(dataset.methodName || '').trim();

    donutSegments.forEach((segment) => {
      segment.classList.toggle('is-active', String(segment.dataset.methodName || '').trim() === activeName);
    });

    donutLegends.forEach((item) => {
      item.classList.toggle('is-active', String(item.dataset.methodName || '').trim() === activeName);
    });

    if (insightName) insightName.textContent = activeName;
    if (insightValue) insightValue.textContent = dataset.methodValue || '-';
    if (insightMeta) insightMeta.textContent = `${dataset.methodShare || '0,00%'} dari total pagu · ${dataset.methodCount || '0'} paket`;
    if (insightColor) insightColor.style.background = dataset.methodColor || '#2563eb';
  };

  donutSegments.concat(donutLegends).forEach((item) => {
    item.addEventListener('click', () => setActiveDistribution(item.dataset));
    item.addEventListener('mouseenter', () => setActiveDistribution(item.dataset));
    item.addEventListener('focus', () => setActiveDistribution(item.dataset));
  });

  bindDashboardWarningEvents();

  contentArea.querySelectorAll('[data-quick], [data-route], [data-external]').forEach((item) => {
    item.addEventListener('click', () => {
      const externalUrl = item.dataset.external;
      if (externalUrl) {
        window.open(externalUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      const route = item.dataset.quick || item.dataset.route;
      if (route) {
        persistDashboardContext();
        loadPage(route);
      }
    });
  });
}

function renderKpiCard(label, value, desc, icon, tone = '') {
  const toneClass = tone ? ` stat-card--${tone}` : '';
  return `
    <div class="stat-card stat-card--lux${toneClass}">
      <div class="stat-card-top">
        <div class="stat-icon">${icon}</div>
        <div class="label">${escapeHtml(label)}</div>
      </div>
      <div class="value">${escapeHtml(value)}</div>
      <div class="desc">${escapeHtml(desc)}</div>
    </div>
  `;
}

function renderSmallMetric(label, value, desc, percent = 0) {
  const tone = getToneByPercent(percent);
  return `
    <div class="small-metric small-metric--${tone}">
      <b>${formatNumber(value)}</b>
      <span>${escapeHtml(label)}</span>
      <small>${escapeHtml(desc)}</small>
      <div class="small-metric-percent">${percent.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</div>
      <div class="small-metric-track"><span class="small-metric-bar small-metric-bar--${tone}" style="width:${Math.max(0, Math.min(100, percent))}%"></span></div>
    </div>
  `;
}

function getMethodPalette(index) {
  const palette = [
    { color: '#2563eb', gradient: 'linear-gradient(135deg,#2563eb,#60a5fa)' },
    { color: '#14b8a6', gradient: 'linear-gradient(135deg,#0f766e,#2dd4bf)' },
    { color: '#8b5cf6', gradient: 'linear-gradient(135deg,#7c3aed,#a78bfa)' },
    { color: '#f59e0b', gradient: 'linear-gradient(135deg,#f97316,#fbbf24)' },
    { color: '#22c55e', gradient: 'linear-gradient(135deg,#16a34a,#86efac)' },
    { color: '#64748b', gradient: 'linear-gradient(135deg,#64748b,#94a3b8)' },
    { color: '#ec4899', gradient: 'linear-gradient(135deg,#db2777,#f472b6)' }
  ];

  return palette[index % palette.length];
}

function buildMethodComparisonRows(data) {
  const map = new Map();

  (data.byMetodePlanning || []).forEach((item) => {
    const key = String(item.name || 'Tidak Terisi').trim() || 'Tidak Terisi';
    const row = map.get(key) || {
      name: key,
      paguValue: 0,
      paguCount: 0,
      realisasiValue: 0,
      realisasiCount: 0
    };

    row.paguValue = toNumber(item.value);
    row.paguCount = toNumber(item.count);
    map.set(key, row);
  });

  (data.byMetodeReal || []).forEach((item) => {
    const key = String(item.name || 'Tidak Terisi').trim() || 'Tidak Terisi';
    const row = map.get(key) || {
      name: key,
      paguValue: 0,
      paguCount: 0,
      realisasiValue: 0,
      realisasiCount: 0
    };

    row.realisasiValue = toNumber(item.value);
    row.realisasiCount = toNumber(item.count);
    map.set(key, row);
  });

  const totalPagu = sum(Array.from(map.values()).map((item) => item.paguValue));

  return Array.from(map.values())
    .map((item) => ({
      ...item,
      sharePercent: totalPagu > 0 ? (item.paguValue / totalPagu) * 100 : 0,
      serapanPercent: item.paguValue > 0 ? (item.realisasiValue / item.paguValue) * 100 : 0
    }))
    .sort((a, b) => Math.max(b.paguValue, b.realisasiValue) - Math.max(a.paguValue, a.realisasiValue));
}

function renderInfoStat(label, value, desc, tone = '', meta = '') {
  const toneClass = tone ? ` summary-stat--${tone}` : '';
  return `
    <div class="summary-stat${toneClass}">
      <span class="summary-stat-label">${escapeHtml(label)}</span>
      <b>${escapeHtml(value)}</b>
      <small>${escapeHtml(desc)}</small>
      ${meta ? `<div class="summary-stat-meta">${escapeHtml(meta)}</div>` : ''}
    </div>
  `;
}

function renderQuickSummaryCard(data, scopeLabel, scopeDesc) {
  const warning = data.warningSummary || buildMonitoringWarningSummary(data.monitoringWarningRows || []);
  const pending = Boolean(data.monitoringPending);
  const failed = Boolean(data.monitoringError);
  const renderWarningCard = (type, label, value, desc, tone) => `
    <button type="button" class="summary-stat ${pending || failed ? '' : 'summary-stat--clickable'} ${tone && !pending && !failed ? `summary-stat--${tone}` : ''}" ${pending || failed ? 'disabled aria-busy="true"' : `data-warning-type="${type}"`}>
      <span class="summary-stat-label">${escapeHtml(label)}</span>
      <b>${pending || failed ? '…' : escapeHtml(formatNumber(value))}</b>
      <small>${escapeHtml(desc)}</small>
    </button>
  `;

  return `
    <div class="card" id="dashboardWarningCard">
      <div class="section-title-row">
        <div>
          <span class="section-kicker">Monitoring Realisasi · ${escapeHtml(scopeLabel)}</span>
          <h3>Paket Warning</h3>
          <p class="section-subnote">${failed ? 'Data belum bisa dimuat. Silakan coba lagi.' : pending ? 'Memuat hasil Monitoring Realisasi...' : 'Status sama dengan menu Monitoring Realisasi. Klik untuk melihat paketnya.'}</p>
        </div>
        <span class="soft-pill">${pending ? 'Memuat...' : failed ? 'Belum tersedia' : `${formatNumber(warning.totalPaket)} paket`}</span>
      </div>
      ${failed ? `<button class="lux-button lux-button--ghost" type="button" data-warning-retry="1">Coba Muat Ulang</button>` : ''}
      ${!pending && !failed && (warning.perluSesuaikanRup || warning.perluCekRiwayat) ?
        `<p class="section-subnote">${warning.perluSesuaikanRup ? `${formatNumber(warning.perluSesuaikanRup)} paket perlu penyesuaian Kode RUP.` : ''} ${warning.perluCekRiwayat ? `${formatNumber(warning.perluCekRiwayat)} paket perlu cek riwayat.` : ''}</p>` : ''}
      <div class="summary-stat-grid summary-stat-grid--warning">
        ${renderWarningCard('selesai', 'Selesai', warning.selesai, 'Paket telah selesai sesuai status monitoring.', 'success')}
        ${renderWarningCard('sedangBerjalan', 'Berjalan', warning.sedangBerjalan, 'Paket sudah punya realisasi dan masih berjalan.', 'info')}
        ${renderWarningCard('belumBerjalan', 'Belum Berjalan', warning.belumBerjalan, 'Belum ditemukan realisasi paket.', 'muted')}
        ${renderWarningCard('selesaiPemilihan', 'Selesai Proses Pemilihan', warning.selesaiPemilihan, 'Pemilihan selesai, menunggu kelengkapan penyelesaian.', 'success')}
        ${renderWarningCard('melewatiWaktuPemilihan', 'Melewati Waktu Pemilihan', warning.melewatiWaktuPemilihan, 'Belum ada realisasi dan jadwal pemilihan telah lewat.', 'danger')}
        ${renderWarningCard('melebihiPagu', 'Melebihi Pagu', warning.melebihiPagu, 'Nilai kontrak melebihi pagu RUP.', 'warning')}
      </div>
    </div>
  `;
}

function renderDistributionCard(data, scopeLabel) {
  const methodRows = buildMethodComparisonRows(data).filter((item) => item.paguValue > 0).slice(0, 6);
  const totalPagu = sum(methodRows.map((item) => item.paguValue));

  if (!methodRows.length) {
    return `
      <div class="card">
        <div class="section-title-row">
          <div>
            <span class="section-kicker">Distribusi Pagu</span>
            <h3>Distribusi Pagu per Metode</h3>
          </div>
        </div>
        <div class="empty-state">Belum ada data pagu yang bisa ditampilkan.</div>
      </div>
    `;
  }

  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;
  const first = methodRows[0];

  const segments = methodRows.map((item, index) => {
    const palette = getMethodPalette(index);
    const fraction = totalPagu > 0 ? item.paguValue / totalPagu : 0;
    const arcLength = Math.max((fraction * circumference) - 5, 0);
    const dashOffset = -(cumulative * circumference);
    cumulative += fraction;

    return `
      <circle
        class="distribution-donut-segment ${index === 0 ? 'is-active' : ''}"
        cx="110"
        cy="110"
        r="${radius}"
        fill="none"
        stroke="${palette.color}"
        stroke-width="24"
        stroke-linecap="round"
        stroke-dasharray="${arcLength} ${circumference}"
        stroke-dashoffset="${dashOffset}"
        transform="rotate(-90 110 110)"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(item.name)}"
        data-method-segment="true"
        data-method-name="${escapeHtml(item.name)}"
        data-method-value="${escapeHtml(formatMoney(item.paguValue))}"
        data-method-share="${escapeHtml(formatPercent(item.sharePercent))}"
        data-method-count="${escapeHtml(formatNumber(item.paguCount))}"
        data-method-color="${palette.color}">
      </circle>
    `;
  }).join('');

  const legends = methodRows.map((item, index) => {
    const palette = getMethodPalette(index);
    return `
      <button type="button" class="distribution-legend-item ${index === 0 ? 'is-active' : ''}" data-method-legend="true"
        data-method-name="${escapeHtml(item.name)}"
        data-method-value="${escapeHtml(formatMoney(item.paguValue))}"
        data-method-share="${escapeHtml(formatPercent(item.sharePercent))}"
        data-method-count="${escapeHtml(formatNumber(item.paguCount))}"
        data-method-color="${palette.color}">
        <span class="distribution-legend-main">
          <span class="distribution-legend-dot" style="background:${palette.color}"></span>
          <span>
            <b>${escapeHtml(item.name)}</b>
            <small>${escapeHtml(formatMoney(item.paguValue))}</small>
          </span>
        </span>
        <strong>${escapeHtml(formatPercent(item.sharePercent))}</strong>
      </button>
    `;
  }).join('');

  return `
    <div class="card distribution-card">
      <div class="section-title-row">
        <div>
          <span class="section-kicker">Distribusi Pagu</span>
          <h3>Distribusi Pagu per Metode</h3>
          <p class="section-subnote">Klik diagram atau daftar metode untuk melihat detail distribusi pagu. Satker: ${escapeHtml(scopeLabel)}</p>
        </div>
        <span class="soft-pill">${formatMoney(data.totalPagu)}</span>
      </div>

      <div class="distribution-card-body distribution-card-body--row">
        <div class="distribution-donut-panel">
          <div class="distribution-donut-wrap">
            <svg class="distribution-donut" viewBox="0 0 220 220" aria-label="Distribusi pagu per metode">
              <circle class="distribution-donut-track" cx="110" cy="110" r="${radius}" fill="none" stroke="#e7eef7" stroke-width="24"></circle>
              ${segments}
            </svg>
            <div class="distribution-donut-center">
              <span>Total Pagu</span>
              <b>${escapeHtml(formatCompactMetric(data.totalPagu))}</b>
              <small>Klik metode di kanan</small>
            </div>
          </div>
        </div>

        <div class="distribution-detail-panel">
          <div class="distribution-insight" id="distributionInsight">
            <span class="distribution-insight-color" id="distributionInsightColor" style="background:${getMethodPalette(0).color}"></span>
            <div class="distribution-insight-body">
              <small>Metode terpilih</small>
              <b id="distributionInsightName">${escapeHtml(first.name)}</b>
              <div class="distribution-insight-value" id="distributionInsightValue">${escapeHtml(formatMoney(first.paguValue))}</div>
              <div class="distribution-insight-meta" id="distributionInsightMeta">${escapeHtml(formatPercent(first.sharePercent))} dari total pagu · ${escapeHtml(formatNumber(first.paguCount))} paket</div>
            </div>
          </div>

          <div class="distribution-legend-list">
            ${legends}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMethodComparisonCard(data, scopeLabel) {
  const rows = buildMethodComparisonRows(data)
    .filter((item) => (item.paguValue > 0 || item.realisasiValue > 0) && String(item.name || '').trim().toLowerCase() !== 'tidak terisi')
    .slice(0, 8);

  if (!rows.length) {
    return `
      <div class="card">
        <div class="section-title-row">
          <div>
            <span class="section-kicker">Perencanaan & Realisasi · ${escapeHtml(scopeLabel)}</span>
            <h3>Komposisi Pagu vs Realisasi per Metode</h3>
          </div>
        </div>
        <div class="empty-state">Belum ada data metode yang bisa dibandingkan.</div>
      </div>
    `;
  }

  return `
    <div class="card method-comparison-card">
      <div class="section-title-row">
        <div>
          <span class="section-kicker">Perencanaan & Realisasi · ${escapeHtml(scopeLabel)}</span>
          <h3>Komposisi Pagu vs Realisasi per Metode</h3>
          <p class="section-subnote">Perbandingan realisasi terhadap pagu pada setiap metode pengadaan.</p>
        </div>
        <div class="section-pill-group">
          <span class="soft-pill">${formatNumber(data.totalPaketRup)} paket</span>
          <span class="soft-pill soft-pill--${getToneByPercent(data.realisasiPersen)}">Serapan ${formatPercent(data.realisasiPersen)}</span>
        </div>
      </div>

      <div class="summary-stat-grid summary-stat-grid--method">
        ${renderInfoStat('Total Pagu', formatMoney(data.totalPagu), 'Akumulasi nilai pagu perencanaan')}
        ${renderInfoStat('Total Realisasi', formatMoney(data.totalRealisasi), 'Akumulasi nilai realisasi paket')}
        ${renderInfoStat('Serapan Total', formatPercent(data.realisasiPersen), 'Persentase realisasi terhadap pagu', getToneByPercent(data.realisasiPersen))}
      </div>

      <div class="method-comparison-list">
        ${rows.map((item, index) => {
          const serapanTone = getToneByPercent(item.serapanPercent);
          return `
            <div class="method-compare-item method-compare-item--reference">
              <div class="method-compare-head method-compare-head--reference">
                <div class="method-compare-title">
                  <span class="bar-index">${index + 1}</span>
                  <div>
                    <b>${escapeHtml(item.name)}</b>
                    <small>Realisasi ${escapeHtml(formatMoney(item.realisasiValue))} / Pagu ${escapeHtml(formatMoney(item.paguValue))}</small>
                  </div>
                </div>

                <div class="method-compare-metric">
                  <div class="method-compare-percent method-compare-percent--${serapanTone}">${formatPercent(item.serapanPercent)}</div>
                  <small>${formatNumber(item.realisasiCount)} / ${formatNumber(item.paguCount)} paket</small>
                </div>
              </div>

              <div class="method-track method-track--reference">
                <span class="method-track-fill method-track-fill--${serapanTone}" style="width:${Math.max(0, Math.min(100, item.serapanPercent))}%"></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderDimension(item) {
  const percent = item.max > 0 ? Math.min(100, (toNumber(item.value) / item.max) * 100) : 0;
  const route = item.route || '';
  const tone = getToneByPercent(percent);
  const detailText = String(item.detailText || '').trim();
  const detailHref = String(item.detailHref || '').trim();
  const detailHtml = detailText
    ? detailHref
      ? `<a class="dim-detail-link" href="${escapeHtml(detailHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(detailText)}</a>`
      : `<span class="dim-detail-text">${escapeHtml(detailText)}</span>`
    : '';

  const content = `
      <div class="dim-name">
        <span>${escapeHtml(item.name)}</span>
        <small>${escapeHtml(item.hint || 'Indikator ITKP KEPKA 74 2026')}</small>
      </div>
      <div class="dim-progress-wrap">
        <div class="bar">
          <span class="dim-progress-fill dim-progress-fill--${tone}" style="width:${percent}%"></span>
        </div>
        ${detailHtml ? `<div class="dim-detail">${detailHtml}</div>` : ''}
      </div>
      <div class="dim-value">${toNumber(item.value).toLocaleString('id-ID', { maximumFractionDigits: 1 })}/${String(item.max).replace('.', ',')}</div>`;

  if (!route) {
    return `<div class="dim-row dim-row--${escapeHtml(item.accent || 'blue')} dim-row--${tone}" title="${escapeHtml(item.hint || 'Indikator ITKP KEPKA 74 2026')}">${content}</div>`;
  }

  return `<button class="dim-row dim-row--${escapeHtml(item.accent || 'blue')} dim-row--button dim-row--${tone}" type="button" data-route="${escapeHtml(route)}" title="${escapeHtml(item.hint || 'Klik untuk membuka modul monitoring')}">${content}</button>`;
}

function renderBarList(items, maxValue, type) {
  if (!items.length) {
    return `<div class="empty-state">Belum ada data yang bisa ditampilkan.</div>`;
  }

  return items.map((item, index) => {
    const percent = maxValue > 0 ? Math.max(2, (item.value / maxValue) * 100) : 0;

    return `
      <div class="bar-item">
        <div class="bar-item-top">
          <div>
            <span class="bar-index">${index + 1}</span>
            <b>${escapeHtml(item.name)}</b>
          </div>
          <strong>${formatMoney(item.value)}</strong>
        </div>
        <div class="bar-item-sub">
          <span>${formatNumber(item.count)} paket</span>
          <span>${type === 'pagu' ? 'Pagu' : 'Realisasi'}</span>
        </div>
        <div class="bar-line">
          <span style="width:${percent}%"></span>
        </div>
      </div>
    `;
  }).join('');
}

function renderRankRows(items, mode) {
  if (!items.length) {
    return `<div class="empty-state">Belum ada nilai ITKP.</div>`;
  }

  return items.map((item, index) => `
    <div class="rank-row rank-row--${mode}">
      <div class="rank-number">${index + 1}</div>
      <div class="rank-name">${escapeHtml(item.name)}</div>
      <div class="rank-score">${toNumber(item.score).toLocaleString('id-ID', { maximumFractionDigits: 2 })}</div>
    </div>
  `).join('');
}

function renderCompactList(items, type) {
  if (!items.length) {
    return `<div class="empty-state">Belum ada data.</div>`;
  }

  return items.map((item, index) => `
    <div class="compact-item">
      <div class="compact-index">${index + 1}</div>
      <div class="compact-main">
        <b>${escapeHtml(item.name)}</b>
        <span>${formatNumber(item.count)} paket · ${type === 'pagu' ? 'Pagu' : 'Realisasi'}</span>
      </div>
      <strong>${formatMoney(item.value)}</strong>
    </div>
  `).join('');
}

function renderActivity(color, icon, title, text, time) {
  return `
    <div class="activity-item">
      <div class="activity-icon" style="background:${color}">${icon}</div>

      <div>
        <div class="activity-title">${escapeHtml(title)}</div>
        <div class="activity-text">${escapeHtml(text)}</div>
      </div>

      <div class="activity-time">${escapeHtml(time)}</div>
    </div>
  `;
}

function renderQuickCard(icon, bg, title, text, route, externalUrl = '') {
  const dataAttrs = externalUrl
    ? `data-external="${escapeHtml(externalUrl)}"`
    : `data-quick="${escapeHtml(route)}"`;

  return `
    <button class="quick-card" type="button" ${dataAttrs}>
      <div class="quick-icon" style="background:${bg}">${icon}</div>

      <div>
        <div class="quick-title">${escapeHtml(title)}</div>
        <div class="quick-text">${escapeHtml(text)}</div>
      </div>

      <div class="quick-arrow">›</div>
    </button>
  `;
}

// Pertahankan iframe Input Rapor dalam DOM selama panel internal masih aktif.
// Ini mencegah bootstrap Google Apps Script berulang saat pengguna pindah menu.
let raporInputKeepAliveHost = null;
function getRaporInputKeepAliveHost() {
  if (raporInputKeepAliveHost?.isConnected) return raporInputKeepAliveHost;
  const host = document.createElement('main');
  host.id = 'raporInputKeepAliveHost';
  host.className = 'content-area iframe-fullpage-mode';
  host.hidden = true;
  contentArea.insertAdjacentElement('afterend', host);
  raporInputKeepAliveHost = host;
  return host;
}
function hideRaporInputKeepAliveHost() {
  if (raporInputKeepAliveHost?.isConnected) raporInputKeepAliveHost.hidden = true;
  contentArea.hidden = false;
}
function clearRaporInputKeepAliveHost() {
  hideRaporInputKeepAliveHost();
  if (raporInputKeepAliveHost) {
    raporInputKeepAliveHost.remove();
    raporInputKeepAliveHost = null;
  }
}
function renderPersistentRaporInput(page) {
  const host = getRaporInputKeepAliveHost();
  if (!host.querySelector('iframe')) {
    const section = document.createElement('section');
    section.className = 'embed-card embed-card--fullpage';
    const wrap = document.createElement('div');
    wrap.className = 'embed-frame-wrap embed-frame-wrap--fullpage';
    const frame = document.createElement('iframe');
    frame.className = 'embed-frame embed-frame--fullpage';
    frame.title = 'Input Rapor PBJ';
    frame.src = page.url;
    frame.loading = 'eager';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;
    frame.style.height = '1600px';
    wrap.style.height = '1600px';
    wrap.appendChild(frame);
    section.appendChild(wrap);
    host.appendChild(section);
    frame.addEventListener('load', () => {
      // Cross-origin Apps Script umumnya tidak mengizinkan pembacaan tinggi.
      // Gunakan ukuran aman yang sama dengan embed existing.
      try {
        const doc = frame.contentDocument || frame.contentWindow?.document;
        if (!doc?.body || !doc.documentElement) return;
        const h = Math.max(doc.body.scrollHeight || 0, doc.documentElement.scrollHeight || 0, 1200);
        frame.style.height = h + 'px';
        wrap.style.height = h + 'px';
      } catch (_) {}
    });
  }
  contentArea.hidden = true;
  host.hidden = false;
}

function renderIframePage(page) {
  if (page?.persistIframe) {
    renderPersistentRaporInput(page);
    return;
  }
  const isFullPage = !!(page && page.fullPage);
  const useHideHeader = !!(page && (page.hideHeader || page.fullPage));

  contentArea.classList.remove('module-mode');
  contentArea.classList.remove('iframe-fullpage-mode');
  contentArea.classList.toggle('iframe-fullpage-mode', isFullPage);

  contentArea.innerHTML = `
    <section class="${isFullPage ? 'embed-card embed-card--fullpage' : 'embed-card'}">
      ${useHideHeader ? '' : `
        <h3>${escapeHtml(page.title || '')}</h3>
        ${page.subtitle ? `<p class="page-note">${escapeHtml(page.subtitle)}</p>` : ''}
      `}
      <div class="${isFullPage ? 'embed-frame-wrap embed-frame-wrap--fullpage' : 'embed-frame-wrap'}">
        <iframe
          class="${isFullPage ? 'embed-frame embed-frame--fullpage' : 'embed-frame'}"
          src="${escapeHtml(page.url || '')}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      </div>
    </section>
  `;

  const iframe = contentArea.querySelector('iframe');
  const wrap = contentArea.querySelector('.embed-frame-wrap');
  if (iframe && isFullPage) {
    const resizeIframeToContent = () => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!doc) return;
        const body = doc.body;
        const html = doc.documentElement;
        if (!body || !html) return;

        body.style.overflow = 'hidden';
        html.style.overflow = 'hidden';

        const height = Math.max(
          body.scrollHeight || 0,
          body.offsetHeight || 0,
          html.clientHeight || 0,
          html.scrollHeight || 0,
          html.offsetHeight || 0
        );

        if (height > 0) {
          iframe.style.height = `${height}px`;
          if (wrap) wrap.style.height = `${height}px`;
        }
      } catch (error) {
        iframe.style.height = '1600px';
        if (wrap) wrap.style.height = '1600px';
      }
    };

    iframe.addEventListener('load', () => {
      resizeIframeToContent();
      window.setTimeout(resizeIframeToContent, 150);
      window.setTimeout(resizeIframeToContent, 500);
      window.setTimeout(resizeIframeToContent, 1200);

      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        const ro = window.ResizeObserver ? new ResizeObserver(() => resizeIframeToContent()) : null;
        if (ro && doc && doc.body) {
          ro.observe(doc.body);
          iframe.__traxResizeObserver = ro;
        }
      } catch (error) {
        // ignore cross-origin or observer issues
      }
    });

    window.setTimeout(resizeIframeToContent, 50);
  }

  initScrollAnimation();
}

function renderPlaceholderPage(pageKey, page) {
  contentArea.innerHTML = `
    <section class="card">
      <h3>${escapeHtml(page.title)}</h3>

      <div class="placeholder-grid">
        <div class="placeholder-box">
          <h4>Modul belum dihubungkan</h4>
          <p>Halaman ini sedang disiapkan.</p>
        </div>
    </section>
  `;
}

function updateActiveMenu(key) {
  document.querySelectorAll('.nav-link, .submenu-link').forEach((el) => {
    el.classList.remove('active');
  });
  document.querySelectorAll('.nav-group').forEach((el) => el.classList.remove('active-group'));

  const directButton = document.querySelector(`.nav-link[data-page="${key}"]`);
  const subButton = document.querySelector(`.submenu-link[data-page="${key}"]`);

  if (directButton) {
    directButton.classList.add('active');
  }

  if (subButton) {
    subButton.classList.add('active');
    const group = subButton.closest('.nav-group');
    if (group) {
      group.classList.add('open');
      group.classList.add('active-group');
    }
  }
}

function closeFlyout() {
  if (activeFlyout) {
    activeFlyout.remove();
    activeFlyout = null;
  }
}

function cleanupDynamicModule() {
  closeFlyout();

  if (typeof scrollAnimationDestroy === 'function') {
    scrollAnimationDestroy();
    scrollAnimationDestroy = null;
  }

  if (typeof currentModuleDestroy === 'function') {
    try {
      currentModuleDestroy();
    } catch (error) {
      console.warn('Cleanup module lama gagal:', error);
    }
  }

  currentModuleDestroy = null;

  try {
    delete window.__moduleInit;
  } catch (error) {
    window.__moduleInit = undefined;
  }

  document.querySelectorAll('[data-dynamic-module-css]').forEach((el) => {
    el.disabled = true;
  });

  document.querySelectorAll('[data-dynamic-module-js]').forEach((el) => {
    el.remove();
  });
}

function loadExternalScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-dynamic-external-script="true"][src="${src}"]`);

    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }

      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Gagal memuat ${src}`)), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.dataset.dynamicExternalScript = 'true';
    script.dataset.loaded = 'false';

    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };

    script.onerror = () => {
      reject(new Error(`Gagal memuat ${src}`));
    };

    document.body.appendChild(script);
  });
}

function loadModuleCss(href, token) {
  if (!href) return Promise.resolve();
  const old = Array.from(document.querySelectorAll('link[data-dynamic-module-css]'))
    .find(el => el.dataset.moduleStylePath === href);
  if (old) {
    old.dataset.dynamicModuleToken = String(token);
    old.disabled = false;
    if (old.dataset.moduleStyleReady === '1') return Promise.resolve();
    return new Promise((resolve, reject) => {
      old.addEventListener('load', resolve, {once: true});
      old.addEventListener('error', () => reject(new Error(`Gagal memuat CSS ${href}`)), {once: true});
    });
  }
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cacheBust(href);
    link.dataset.dynamicModuleCss = 'true';
    link.dataset.moduleStylePath = href;
    link.dataset.dynamicModuleToken = String(token);
    link.onload = () => {link.dataset.moduleStyleReady='1'; resolve();};
    link.onerror = () => {link.remove(); reject(new Error(`Gagal memuat CSS ${href}`));};
    document.head.appendChild(link);
  });
}

function loadModuleJs(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = cacheBust(src);
    script.async = false;
    script.setAttribute('data-dynamic-module-js', 'true');

    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Gagal memuat JS ${src}`));

    document.body.appendChild(script);
  });
}

const moduleHtmlMemory = new Map();
const moduleHtmlPending = new Map();
const moduleAssetPending = new Map();
const moduleAssetReady = new Set();
const warmPageStatus = new Set();
const reusableKepkaModuleInitializers = new Map();

function prefetchModuleResource(path) {
  if (!path) return Promise.resolve();
  if (moduleAssetReady.has(path)) return Promise.resolve();
  if (moduleAssetPending.has(path)) return moduleAssetPending.get(path);
  const task = fetch(cacheBust(path), {cache:'force-cache'}).then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
    // Reading the body primes the HTTP cache. No script is executed prematurely.
    return response.arrayBuffer();
  }).then(() => {moduleAssetReady.add(path);}).finally(() => moduleAssetPending.delete(path));
  moduleAssetPending.set(path, task);
  return task;
}

function isModuleWarmed(page) {
  return Boolean(page && page.type === 'module' &&
    moduleHtmlMemory.has(page.html) && moduleAssetReady.has(page.css) && moduleAssetReady.has(page.js));
}

async function warmModuleRoute(pageKey) {
  const page = APP_ROUTES[pageKey];
  if (!page || page.type !== 'module') return;
  const settled = await Promise.allSettled([
    fetchModuleHtml(page.html),
    prefetchModuleResource(page.css),
    prefetchModuleResource(page.js)
  ]);
  if (settled.every(result => result.status === 'fulfilled')) warmPageStatus.add(pageKey);
}

// Hanya modul Kepka 74 dihangatkan sebelum dashboard dibuka.
// Seluruh modul SE LKPP 4/2021 dimuat saat submenu yang bersangkutan dibuka.
const ITKP74_BOOT_PAGES = ['itkp74-ringkasan'];

const ITKP74_DATA_ID = '1sjrl57Gv9K0Xv_KNcPJSZggGDsFa0tv7DyRSUcc_JAM';
function googleSheetCsv(id, sheet, range) {
  return `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheet)}` +
    (range ? `&range=${encodeURIComponent(range)}` : '');
}
// ITKP SE LKPP 4/2021 tidak ikut loading depan (tetap sesuai permintaan).
// Hanya rekap utama dan data pendukung yang benar-benar dipakai submenu
// Kepka 74. Dataset detail besar (MASTER/RAW) tetap dibaca saat klik detail.
const ITKP74_BOOT_SOURCES = [
  {name:'Rekap Kepka 74',sheet:'ITKP_REKAP_OPD',range:'A1:AD250', id:ITKP74_DATA_ID},
  {name:'Target Kepka 74',sheet:'ITKP_TARGET_OPD',range:'A1:N250', id:ITKP74_DATA_ID},
  {name:'Kontrol Kepka 74',sheet:'ITKP_KONTROL',range:'A1:D60', id:ITKP74_DATA_ID},
  {name:'Paket tanpa RUP',sheet:'ITKP_TANPA_RUP',range:'A1:K2000', id:ITKP74_DATA_ID},
  {name:'Toko Daring',sheet:'TOKO_DARING',range:'A1:T6000', id:'1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU'}
];
let firstBootItkp74Promise = null;
const ITKP74_SNAPSHOT_URL = 'assets/data/itkp74-boot.json';
const ITKP74_SNAPSHOT_MAX_AGE = 24 * 60 * 60 * 1000;

// Static snapshot regenerated by GitHub Actions. Same-origin/CDN read is
// significantly faster than five Google gviz queries calculated per visitor.
// Only public, read-only CSV data are included; Refresh bypasses this snapshot.
async function restoreItkp74Snapshot(onProgress) {
  // A 15-minute URL bucket lets the CDN cache aggressively but refresh on
  // later visits after the publisher updates the file.
  const bucket = Math.floor(Date.now() / (15 * 60 * 1000));
  const response = await fetch(`${ITKP74_SNAPSHOT_URL}?b=${bucket}`, {cache: 'default'});
  if (!response.ok) throw new Error(`Snapshot Kepka 74 belum tersedia (HTTP ${response.status}).`);
  const payload = await response.json();
  if (payload?.version !== 1 || !payload.generatedAt || !payload.sources ||
      !payload.transaksionalByOpd || typeof payload.transaksionalByOpd !== 'object') {
    throw new Error('Format snapshot Kepka 74 tidak valid.');
  }
  const age = Date.now() - Date.parse(payload.generatedAt);
  if (!Number.isFinite(age) || age > ITKP74_SNAPSHOT_MAX_AGE || age < -300000) {
    throw new Error('Snapshot Kepka 74 terlalu lama; membaca sumber langsung.');
  }
  // Validate the whole bundle before hydrating, never pretend partial data
  // is complete or mix rows from different update batches.
  const staged = [];
  for (const source of ITKP74_BOOT_SOURCES) {
    const cacheKey = `${source.id}|${source.sheet}|${source.range}`;
    const dataset = payload.sources[cacheKey];
    if (!dataset || !Array.isArray(dataset.headers) || !Array.isArray(dataset.rows) ||
        !dataset.headers.length || !dataset.headers.some(Boolean)) {
      throw new Error(`Snapshot kehilangan sumber ${source.sheet}.`);
    }
    staged.push({cacheKey, dataset, name: source.name});
  }
  window.__itkp74DataCache = window.__itkp74DataCache || {};
  const now = Date.now();
  for (let i = 0; i < staged.length; i++) {
    const {cacheKey, dataset, name} = staged[i];
    const headers = dataset.headers;
    const rows = dataset.rows.map(values => {
      const row = {};
      for (let k = 0; k < headers.length; k++) {
        if (headers[k]) row[headers[k]] = values[k] ?? '';
      }
      return row;
    });
    window.__itkp74DataCache[cacheKey] = {time: now, rows};
    onProgress?.({name, completed:i+1, total:staged.length, failed:0, snapshot:true});
  }
  window.__itkp74TransaksionalTotals = payload.transaksionalByOpd;
  window.__itkp74SnapshotGeneratedAt = payload.generatedAt;
  window.__itkp74TokoMasterMap = payload.tokoMasterOpdByRup || null;
  return {total:staged.length, completed:staged.length, failed:0, snapshot:true};
}

// Retain live Google Sheets path as a safe fallback for first deployment
// (before the first GitHub Action completes), offline snapshot failures,
// and when snapshot has not been updated for >24h.
async function prefetchItkp74Live(onProgress) {
  const total = ITKP74_BOOT_SOURCES.length;
  let completed = 0, failed = 0;
  const jobs = ITKP74_BOOT_SOURCES.map(async source => {
    try {
      const cacheKey = `${source.id}|${source.sheet}|${source.range}`;
      const existing = window.__itkp74DataCache[cacheKey];
      if (existing && Date.now() - existing.time < 300000) return;
      if (source.sheet === 'ITKP_REKAP_OPD') {
        await prefetchItkp74Rekap();
      } else {
        const url = googleSheetCsv(source.id, source.sheet, source.range);
        const text = await window.SippbjFastData.fetchText(url, {persist:true, ttlMs:300000});
        const rows = parseCsvForItkpCache(text);
        window.__itkp74DataCache[cacheKey] = {time:Date.now(),rows};
      }
    } catch (error) {
      failed++;
      console.warn(`Preload ${source.name} gagal:`,error);
    } finally {
      completed++;
      onProgress?.({name:source.name,completed,total,failed,snapshot:false});
    }
  });
  await Promise.all(jobs);
  return {total, completed, failed, snapshot:false};
}

function prefetchItkp74ForFirstBoot(onProgress) {
  if (firstBootItkp74Promise) return firstBootItkp74Promise;
  window.__itkp74DataCache = window.__itkp74DataCache || {};
  firstBootItkp74Promise = restoreItkp74Snapshot(onProgress).catch(error => {
    console.warn('Snapshot Kepka 74 belum siap; menggunakan CSV Google Sheets:', error.message);
    // Explicitly reflect the fallback so users do not misinterpret the bar.
    return prefetchItkp74Live(onProgress);
  });
  return firstBootItkp74Promise;
}

function fetchModuleHtml(path) {
  if (moduleHtmlMemory.has(path)) return Promise.resolve(moduleHtmlMemory.get(path));
  if (moduleHtmlPending.has(path)) return moduleHtmlPending.get(path);
  const request = fetch(cacheBust(path), {cache:'default'}).then(async response => {
    if (!response.ok) throw new Error(`HTTP ${response.status} saat memuat HTML ${path}`);
    const raw = await response.text();
    moduleHtmlMemory.set(path, raw);
    return raw;
  }).finally(() => moduleHtmlPending.delete(path));
  moduleHtmlPending.set(path, request);
  return request;
}

function extractModuleBody(rawHtml) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  if (doc.body && doc.body.innerHTML.trim()) {
    return doc.body.innerHTML;
  }

  return rawHtml;
}

async function renderModulePage(page) {
  const token = ++activeModuleToken;

  cleanupDynamicModule();
  if (!isModuleWarmed(page)) showModuleLoading(page.title || 'Memuat modul...');

  try {
    // HTML, CSS dan library pihak ketiga diminta bersamaan, bukan waterfall.
    // Semua promise tetap ditangani bila pengguna berpindah menu saat loading.
    const rawHtmlPromise = fetchModuleHtml(page.html);
    const cssPromise = loadModuleCss(page.css, token);
    const dependenciesPromise = Promise.all((page.externalScripts || []).map(loadExternalScriptOnce));
    const [rawHtml] = await Promise.all([rawHtmlPromise, cssPromise, dependenciesPromise]);
    if (token !== activeModuleToken) {
      document.querySelectorAll(`[data-dynamic-module-token="${token}"]`).forEach(el => { el.disabled = true; });
      return false;
    }

    const moduleContent = extractModuleBody(rawHtml);

    contentArea.innerHTML = `
      <section class="module-page module-page--native">
        ${moduleContent}
      </section>
    `;

    await new Promise((resolve) => requestAnimationFrame(resolve));

    if (token !== activeModuleToken) {
      return false;
    }

    // Satu modul Kepka 74 dipakai oleh delapan tab. Setelah script dimuat
    // sekali, pakai lagi initializer-nya tanpa mengunduh/mengeksekusi JS ulang.
    const kepkaInitializer = page.js?.includes('/itkp-kepka74/itkp-kepka74.js')
      ? reusableKepkaModuleInitializers.get(page.js)
      : null;
    if (kepkaInitializer) window.__moduleInit = kepkaInitializer;
    else {
      await loadModuleJs(page.js);
      if (page.js?.includes('/itkp-kepka74/itkp-kepka74.js') && typeof window.__moduleInit === 'function') {
        reusableKepkaModuleInitializers.set(page.js, window.__moduleInit);
      }
    }

    if (token !== activeModuleToken) {
      return false;
    }

    const moduleContainer = contentArea.querySelector('.module-page--native') || contentArea;

    if (typeof window.__moduleInit === 'function') {
      const destroyFn = window.__moduleInit({
        container: moduleContainer,
        route: page
      });

      currentModuleDestroy = typeof destroyFn === 'function' ? destroyFn : null;
    } else {
      currentModuleDestroy = null;
    }

    applyDashboardContextToModule(page, moduleContainer);
    return true;
  } catch (error) {
    console.error('Gagal memuat module:', error);

    if (token !== activeModuleToken) {
      return false;
    }

    contentArea.innerHTML = `
      <section class="card">
        <h3>Gagal memuat modul</h3>
        <p>File modul tidak bisa dimuat. Cek path HTML, CSS, JS, atau inisialisasi modul.</p>
        <p><b>Detail:</b> ${escapeHtml(error.message)}</p>
      </section>
    `;

    return false;
  }
}

async function loadPage(key, options = {}) {
  if ((key === 'itkp74-kontrol' || key === 'admin-toko-daring') && !window.__sippbjIsAdmin?.()) {
    key = 'itkp74-ringkasan';
  }
  const page = APP_ROUTES[key] || APP_ROUTES.dashboard;
  if (!page.persistIframe) hideRaporInputKeepAliveHost();
  const requestedRaporId = key === 'rapor-pbj' ? String(options.raporId || '') : '';
  if (key !== 'dashboard') {
    dashboardRenderToken++;
    if (dashboardBootOverlayEl?.classList.contains('show')) hideDashboardBootLoading(false);
  }

  if (loadingPageKey === key) {
    return;
  }

  if (activePageKey === key) {
    if (key === 'rapor-pbj' && typeof window.__sippbjShowRaporRoute === 'function') {
      window.__sippbjShowRaporRoute(requestedRaporId);
    }
    if (!options.fromHistory && (key === 'rapor-pbj' || isRaporPath())) {
      setRaporAddress(requestedRaporId, {page:key});
    }
    updateActiveMenu(key);
    return;
  }

  loadingPageKey = key;
  updateActiveMenu(key);

  try {
    let success = true;

    if (page.type !== 'module') {
      activeModuleToken++;
      cleanupDynamicModule();
      contentArea.classList.remove('module-mode');
      contentArea.classList.remove('iframe-internal-rapor-mode');
    } else {
      contentArea.classList.remove('iframe-fullpage-mode');
  contentArea.classList.add('module-mode');
    }

    if (page.type === 'iframe') {
      renderIframePage(page);
    } else if (page.type === 'module') {
      success = await renderModulePage(key === 'rapor-pbj' ? {...page, raporId:requestedRaporId} : page);
    } else if (page.type === 'placeholder') {
      renderPlaceholderPage(key, page);
    } else {
      renderDashboard();
    }

    if (success) {
      activePageKey = key;
      // Menu Rapor memakai /RaporPBJ; menu lain kembali ke URL dasar SIPPBJ.
      if (!options.fromHistory && (key === 'rapor-pbj' || isRaporPath())) {
        setRaporAddress(requestedRaporId, {page:key});
      }
    }

    initScrollAnimation();

    if (window.innerWidth <= 980 && sidebar) {
      sidebar.classList.remove('mobile-open');
    }
  } finally {
    if (loadingPageKey === key) {
      loadingPageKey = '';
    }
  }
}


window.__sippbjLoadPage = loadPage;
function showSecretLogin() {
  if (!secretLoginOverlay) return;
  if (secretLoginError) secretLoginError.textContent = '';
  if (secretUsername) secretUsername.value = '';
  if (secretPassword) secretPassword.value = '';
  secretLoginOverlay.classList.add('show');
  secretLoginOverlay.setAttribute('aria-hidden', 'false');
  window.setTimeout(() => {
    if (secretUsername) secretUsername.focus();
  }, 30);
}

function hideSecretLogin() {
  if (!secretLoginOverlay) return;
  secretLoginOverlay.classList.remove('show');
  secretLoginOverlay.setAttribute('aria-hidden', 'true');
}

function showSecretToast(message = 'Mode internal aktif') {
  if (!secretLoginToast) return;
  secretLoginToast.textContent = message;
  secretLoginToast.classList.add('show');
  window.clearTimeout(showSecretToast._timer);
  showSecretToast._timer = window.setTimeout(() => {
    secretLoginToast.classList.remove('show');
  }, 2200);
}

function setInternalMenuVisible(isVisible) {
  if (!internalNavGroup) return;
  internalNavGroup.hidden = !isVisible;
  if (!isVisible) {
    internalNavGroup.classList.remove('open');
  }
}

function setItkp74ControlVisible(isVisible) {
  if (!itkp74ControlMenu) return;
  itkp74ControlMenu.hidden = !isVisible;
  closeFlyout();
}


// Preview Analisa pada Form Rapor (Google Apps Script) membaca mesin Monitoring
// yang sama dengan Dashboard dan status pemilihan ORBITA. Pertukaran data hanya
// diizinkan dari iframe Rapor internal yang sedang aktif, tidak dipublikasikan
// menjadi endpoint JSON untuk umum.
let raporMonitoringLastLoaded = 0;
let raporMonitoringInFlight = null;
let raporOrbitaBridgePromise = null;
function ensureRaporOrbitaBridge() {
  if (window.SippbjOrbitaMonitoring) return Promise.resolve(window.SippbjOrbitaMonitoring);
  if (raporOrbitaBridgePromise) return raporOrbitaBridgePromise;
  raporOrbitaBridgePromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = cacheBust('modules/monitoring/perencanaan/monitoring-orbita.js');
    script.async = true;
    script.onload = () => resolve(window.SippbjOrbitaMonitoring || null);
    script.onerror = () => reject(new Error('Penghubung ORBITA belum tersedia'));
    document.head.appendChild(script);
  }).catch(err => { raporOrbitaBridgePromise = null; throw err; });
  return raporOrbitaBridgePromise;
}
async function fetchRaporMonitoringContext() {
  if (raporMonitoringInFlight) return raporMonitoringInFlight;
  raporMonitoringInFlight = (async () => {
    const force = Boolean(raporMonitoringLastLoaded && Date.now() - raporMonitoringLastLoaded > 120000);
    const rows = await getDashboardMonitoringRows(force);
    raporMonitoringLastLoaded = Date.now();
    let orbitaReady = false;
    let resultRows = rows;
    try {
      const orbita = await ensureRaporOrbitaBridge();
      if (orbita) {
        orbitaReady = await orbita.load();
        if (orbitaReady) resultRows = orbita.apply(rows);
      }
    } catch (err) {
      console.warn('Preview Rapor: status ORBITA belum tersedia:', err);
    }
    return {rows: resultRows, orbitaReady};
  })().finally(() => { raporMonitoringInFlight = null; });
  return raporMonitoringInFlight;
}
function currentRaporInternalFrame() {
  if (activePageKey !== 'rapor-pbj-input-internal') return null;
  return document.querySelector('#raporInputKeepAliveHost iframe') ||
    document.querySelector('#contentArea iframe');
}
function trustedRaporMessage(event) {
  const frame = currentRaporInternalFrame();
  if (!frame || !window.__sippbjIsAdmin?.() ||
      !/^https:\/\/(?:script\.google\.com|[a-z0-9-]+\.googleusercontent\.com)$/i.test(event.origin)) return false;
  // HtmlService kadang memakai iframe Google tambahan di dalam iframe SIPPBJ.
  // Validasi rantai window.parent, bukan menerima sembarang pesan Google.
  let source = event.source;
  for (let depth = 0; depth < 5 && source; depth++) {
    if (source === frame.contentWindow) return true;
    try {
      const parent = source.parent;
      if (!parent || parent === source) break;
      source = parent;
    } catch (_) { return false; }
  }
  return false;
}
window.addEventListener('message', async event => {
  if (!trustedRaporMessage(event)) return;
  const request = event.data;
  if (!request || request.type !== 'SIPPBJ_RAPOR_MONITOR_REQUEST_V1') return;
  const requestId = String(request.requestId || '');
  if (!/^[a-zA-Z0-9_-]{12,90}$/.test(requestId)) return;
  const opd = String(request.opd || '').normalize('NFKC').replace(/\s+/g, ' ').trim();
  const tahun = String(request.tahun || '').trim();
  const bulan = String(request.bulan || '').trim().slice(0, 30);
  if (!opd || opd.length > 160 || !/^20\d{2}$/.test(tahun)) return;
  const reply = payload => {
    if (!trustedRaporMessage(event)) return; // Jangan kirim saat logout/berpindah.
    event.source.postMessage({
      type:'SIPPBJ_RAPOR_MONITOR_RESULT_V1',requestId,...payload
    }, event.origin);
  };
  try {
    const data = await fetchRaporMonitoringContext();
    const core = window.SippbjRaporMonitoringCore;
    if (!core || typeof core.summarize !== 'function') throw new Error('Mesin ringkasan Rapor belum aktif');
    const summary = core.summarize(data.rows, {
      opd, tahun, bulan, checkedAt:new Date().toISOString(),
      orbitaAvailable:data.orbitaReady
    });
    reply({ok:true,data:summary,orbitaReady:data.orbitaReady});
  } catch (error) {
    reply({ok:false,error:String(error?.message || error).slice(0,200)});
  }
});

function unlockInternalMenu() {
  sessionStorage.setItem(SECRET_SESSION_KEY, '1');
  setInternalMenuVisible(true);
  setItkp74ControlVisible(true);
  showSecretToast('Panel internal aktif');
  window.dispatchEvent(new CustomEvent('sippbj-admin-unlocked'));
}

function lockInternalMenu() {
  clearRaporInputKeepAliveHost();
  sessionStorage.removeItem(SECRET_SESSION_KEY);
  setInternalMenuVisible(false);
  setItkp74ControlVisible(false);
  if (activePageKey === 'rapor-pbj-input-internal' || activePageKey === 'rapor-pbj-qc-internal') {
    window.setTimeout(() => loadPage('dashboard'), 0);
  } else if (activePageKey === 'itkp74-kontrol' || activePageKey === 'admin-toko-daring') {
    window.setTimeout(() => loadPage('itkp74-ringkasan'), 0);
  }
  showSecretToast('Mode admin dinonaktifkan');
  window.dispatchEvent(new CustomEvent('sippbj-admin-locked'));
}

window.__sippbjAdminLogout = lockInternalMenu;

function restoreInternalMenu() {
  const isAdmin = sessionStorage.getItem(SECRET_SESSION_KEY) === '1';
  setInternalMenuVisible(isAdmin);
  setItkp74ControlVisible(isAdmin);
}

function handleSecretTriggerClick() {
  secretTriggerCount += 1;
  window.clearTimeout(secretTriggerTimer);
  secretTriggerTimer = window.setTimeout(() => {
    secretTriggerCount = 0;
  }, 1300);

  if (secretTriggerCount >= 5) {
    secretTriggerCount = 0;
    showSecretLogin();
  }
}

function bindSecretLogin() {
  restoreInternalMenu();

  if (secretTrigger) {
    secretTrigger.addEventListener('click', handleSecretTriggerClick);
  }

  if (secretLoginCancel) {
    secretLoginCancel.addEventListener('click', hideSecretLogin);
  }

  if (secretLoginOverlay) {
    secretLoginOverlay.addEventListener('click', (event) => {
      if (event.target === secretLoginOverlay) {
        hideSecretLogin();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && secretLoginOverlay && secretLoginOverlay.classList.contains('show')) {
      hideSecretLogin();
    }
  });

  if (secretLoginForm) {
    secretLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const username = String(secretUsername?.value || '').trim();
      const password = String(secretPassword?.value || '');

      if (username === SECRET_LOGIN_USER && password === SECRET_LOGIN_PASS) {
        unlockInternalMenu();
        hideSecretLogin();
        return;
      }

      if (secretLoginError) {
        secretLoginError.textContent = 'Username atau password salah.';
      }
      if (secretPassword) secretPassword.value = '';
      if (secretPassword) secretPassword.focus();
    });
  }
}

function bindMenu() {
  document.querySelectorAll('[data-page]').forEach((button) => {
    button.addEventListener('click', () => {
      const pageKey = button.dataset.page;

      if (!pageKey) {
        return;
      }

      loadPage(pageKey);
    });
  });

  document.querySelectorAll('[data-toggle-group]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const groupName = button.dataset.toggleGroup;
      const group = document.querySelector(`.nav-group[data-group="${groupName}"]`);

      if (!group) {
        return;
      }

      if (sidebar && sidebar.classList.contains('collapsed') && window.innerWidth > 980) {
        event.preventDefault();
        toggleFlyout(button, groupName);
        return;
      }

      group.classList.toggle('open');
    });
  });

  if (sidebarToggleButton && sidebar) {
    sidebarToggleButton.addEventListener('click', () => {
      if (window.innerWidth <= 980) {
        sidebar.classList.toggle('mobile-open');
      } else {
        sidebar.classList.toggle('collapsed');
        closeFlyout();
      }
    });
  }

  document.addEventListener('click', (event) => {
    if (!activeFlyout) {
      return;
    }

    const clickedInsideFlyout = activeFlyout.contains(event.target);
    const clickedToggle = event.target.closest('[data-toggle-group]');

    if (!clickedInsideFlyout && !clickedToggle) {
      closeFlyout();
    }
  });

  window.addEventListener('resize', () => {
    closeFlyout();

    if (window.innerWidth > 980 && sidebar) {
      sidebar.classList.remove('mobile-open');
    }
  });
}

function toggleFlyout(toggleButton, groupName) {
  if (!toggleButton) {
    return;
  }

  if (activeFlyout && activeFlyout.dataset.group === groupName) {
    closeFlyout();
    return;
  }

  closeFlyout();

  const group = document.querySelector(`.nav-group[data-group="${groupName}"]`);

  if (!group) {
    return;
  }

  const submenuLinks = group.querySelectorAll('.submenu-link:not([hidden])');

  if (!submenuLinks.length) {
    return;
  }

  const titleMap = {
    itkp74: 'ITKP KEPKA 74 2026',
    itkp: 'ITKP KEPKA 4 2021',
    realisasi: 'Realisasi Paket',
    simulasi: 'Simulasi',
    internal: 'Panel Internal'
  };

  const flyout = document.createElement('div');
  flyout.className = 'sidebar-flyout';
  flyout.dataset.group = groupName;

  flyout.innerHTML = `
    <div class="sidebar-flyout-title">${escapeHtml(titleMap[groupName] || 'Menu')}</div>

    ${Array.from(submenuLinks).map((link) => {
      const isActive = link.classList.contains('active') ? ' active' : '';

      return `
        <button class="flyout-link${isActive}" type="button" data-page="${escapeHtml(link.dataset.page)}">
          ${escapeHtml(link.textContent)}
        </button>
      `;
    }).join('')}
  `;

  document.body.appendChild(flyout);

  const rect = toggleButton.getBoundingClientRect();

  flyout.style.top = `${rect.top}px`;
  flyout.style.left = `${rect.right + 12}px`;

  flyout.querySelectorAll('[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeFlyout();
      loadPage(btn.dataset.page);
    });
  });

  activeFlyout = flyout;
}

bindSecretLogin();
bindMenu();
// Prefetch aset halaman hanya ketika pengguna mengarahkan pointer/fokus ke navigasi.
const warmedPages = new Set();
document.querySelector('.sidebar-nav')?.addEventListener('pointerover', (event) => {
  const key = event.target.closest('[data-page]')?.dataset.page;
  if (!key || warmedPages.has(key) || /^monitoring-(sirup|ekatalog|etendering|ekontrak|nontender)$/.test(key)) return;
  warmedPages.add(key);
  warmModuleRoute(key);
}, {passive:true});
document.querySelector('.sidebar-nav')?.addEventListener('focusin', (event) => {
  const key = event.target.closest('[data-page]')?.dataset.page;
  if (!key || warmedPages.has(key) || /^monitoring-(sirup|ekatalog|etendering|ekontrak|nontender)$/.test(key)) return;
  warmedPages.add(key);
  warmModuleRoute(key);
});

// Tautan langsung untuk /RaporPBJ memakai fallback 404.html GitHub Pages.
// URL /raporpbj dan /raporpbj/ID lama hanya menampilkan pesan tidak berlaku.
function showDisabledRaporRoute() {
  if (!isDisabledRaporPath()) return false;
  dashboardRenderToken++;
  activeModuleToken++;
  cleanupDynamicModule();
  activePageKey = '__rapor_url_tidak_berlaku__';
  loadingPageKey = '';
  updateActiveMenu('');
  contentArea.classList.remove('module-mode', 'iframe-internal-rapor-mode', 'iframe-fullpage-mode');
  contentArea.innerHTML = `
    <section style="max-width:720px;margin:50px auto;padding:28px 30px;background:#fff;border:1px solid #dae3ef;border-radius:16px;box-shadow:0 3px 16px rgba(15,23,42,.06);">
      <h2 style="margin:0 0 12px;color:#174b80;">Tautan Rapor tidak berlaku</h2>
      <p style="margin:0;line-height:1.7;color:#475569;">Alamat Rapor PBJ yang lama sudah dinonaktifkan. Silakan buka melalui menu <strong>Rapor PBJ</strong> pada sidebar SIPPBJ.</p>
    </section>`;
  document.title = 'Tautan Rapor Tidak Berlaku - SIPPBJ';
  return true;
}
window.addEventListener('popstate', (event) => {
  if (showDisabledRaporRoute()) return;
  const id = getRaporIdFromPath();
  const key = event.state?.sippbjPage;
  if (id || isRaporListPath()) {
    loadPage('rapor-pbj', {raporId:id, fromHistory:true});
  } else if (key && key !== 'rapor-pbj' && APP_ROUTES[key]) {
    loadPage(key, {fromHistory:true});
  } else {
    loadPage('dashboard', {fromHistory:true});
  }
});
const initialRaporId = getRaporIdFromPath();
const initialRaporPage = !!initialRaporId || isRaporListPath();
if (!showDisabledRaporRoute()) {
  loadPage(initialRaporPage ? 'rapor-pbj' : 'dashboard', initialRaporPage ? {raporId:initialRaporId,fromHistory:true} : {});
}
