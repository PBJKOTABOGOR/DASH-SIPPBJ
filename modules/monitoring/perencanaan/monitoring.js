(function () {
  'use strict';

  const CONFIG = {
    SHEET_ID: '1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU',
    HISTORY_SHEET_ID: '1kp6tPQs18YfzBqUvnvsdQyps2VTy42Hc_qwbUgaITQ0',
    HISTORY_SHEET: 'HISTORYRUP',
    SHEETS: {
      perencanaan: 'D_PERENCANAAN',
      realisasi: 'D_REALISASI_MAP',
      realisasiMap: 'D_REALISASI_MAP',
      pembayaran: 'CMBNTNONT_BAST',
      tokoDaring: 'TOKO_DARING'
    }
  };

  const initMonitoringEngine = function ({ container, dashboardOnly = false, onDashboardUpdate = null, forceDashboardData = false }) {
    const root = container || document;

    let allRows = [];
    let filteredRows = [];
    let currentPage = 1;
    let sortWaktuAsc = true;
    let sortMode = 'waktu';
    let sortPaguDesc = true;
    let groupedRealByKode = {};
    let semicolonHistoryLookup = {};
    let groupedPaymentsByPackage = {};
    let groupedPaymentsByRup = {};
    let groupedTokoDaringByRup = {};
    let historyIndex = null;
    let historySourceNote = 'Riwayat belum dimuat';
    let moduleDestroyed = false;
    let filterApplyToken = 0;
    let searchDebounceTimer = null;
    let satkerDebounceTimer = null;
    let satkerNames = [];
    let satkerVisibleNames = [];
    let satkerActiveIndex = -1;
    let detailCodeSourcePromise = null;
    let detailCodeRequestToken = 0;

    // Proses ORBITA ditampilkan sebagai keterangan, bukan pengganti status realisasi.
    // Modul ini tetap dapat berjalan jika API ORBITA sedang tidak tersedia.
    let orbitaBridgeStartedV2909 = false;
    function applyOrbitaOverlayV2909(rows) {
      const bridge = window.SippbjOrbitaMonitoring;
      return bridge && typeof bridge.apply === 'function' ? bridge.apply(rows) : rows;
    }
    function loadOrbitaOverlayV2909() {
      if (orbitaBridgeStartedV2909 || dashboardOnly || moduleDestroyed) return;
      orbitaBridgeStartedV2909 = true;
      const activate = () => {
        const bridge = window.SippbjOrbitaMonitoring;
        if (!bridge || moduleDestroyed) return;
        void bridge.load().then(ready => {
          if (!ready || moduleDestroyed) return;
          allRows = applyOrbitaOverlayV2909(allRows);
          // Tidak memuat ulang Sheet; semua filter memakai data yang sudah ada.
          runMonitoring();
        }).catch(e => console.warn('Status ORBITA belum tersedia:', e));
      };
      if (window.SippbjOrbitaMonitoring) { activate(); return; }
      const existing = document.querySelector('script[data-orbita-monitoring-bridge]');
      if (existing) {
        existing.addEventListener('load', activate, {once: true});
        return;
      }
      const script = document.createElement('script');
      script.dataset.orbitaMonitoringBridge = 'true';
      script.src = 'modules/monitoring/perencanaan/monitoring-orbita.js?v=2909';
      script.async = true;
      script.addEventListener('load', activate, {once: true});
      script.addEventListener('error', () => console.warn('Penghubung ORBITA tidak tersedia.'), {once: true});
      document.head.appendChild(script);
    }


    const cleanupListeners = [];

    function qs(id) {
      return root.querySelector(`#${id}`) || document.getElementById(id);
    }

    function on(el, eventName, handler) {
      if (!el) return;
      el.addEventListener(eventName, handler);
      cleanupListeners.push(() => el.removeEventListener(eventName, handler));
    }

    function ensurePapaLoaded() {
      return new Promise((resolve, reject) => {
        if (window.Papa) {
          resolve();
          return;
        }

        const existing = document.querySelector('script[data-papa-parse="true"]');
        if (existing) {
          if (existing.dataset.loaded === 'true') {
            resolve();
            return;
          }

          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => reject(new Error('Gagal memuat PapaParse.')), { once: true });
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js';
        script.setAttribute('data-papa-parse', 'true');
        script.dataset.loaded = 'false';

        script.onload = () => {
          script.dataset.loaded = 'true';
          resolve();
        };

        script.onerror = () => reject(new Error('Gagal memuat PapaParse.'));
        document.body.appendChild(script);
      });
    }

    function ensureXlsxLoaded() {
      return new Promise((resolve, reject) => {
        if (window.XLSX) {
          resolve();
          return;
        }

        const existing = document.querySelector('script[data-xlsx-lib="true"]');
        if (existing) {
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => reject(new Error('Gagal memuat library XLSX.')), { once: true });
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
        script.setAttribute('data-xlsx-lib', 'true');

        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Gagal memuat library XLSX.'));
        document.body.appendChild(script);
      });
    }

    function csvUrlBySheetName(sheetId, sheetName) {
      const cacheBust = Math.floor(Date.now() / 60000);
      return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}&cache_bust=${cacheBust}`;
    }

    async function fetchSheet(sheetName, sheetId = CONFIG.SHEET_ID) {
      if (!window.Papa) throw new Error('Library PapaParse belum tersedia.');
      const text = await window.SippbjFastData.fetchText(csvUrlBySheetName(sheetId, sheetName), {ttlMs:120000, force: dashboardOnly && forceDashboardData});
      const result = Papa.parse(text, {header:true, skipEmptyLines:true});
      if (result.errors?.some(error => error.type === 'Quotes')) {
        console.warn('Periksa CSV pada sheet ' + sheetName, result.errors[0]);
      }
      return result.data || [];
    }


    async function fetchTokoDaringSheet() {
      const localRows = window.SippbjTokoDaringStore?.getRows?.() || [];
      if (localRows.length) return localRows;

      try {
        return await fetchSheet(CONFIG.SHEETS.tokoDaring);
      } catch (err) {
        // Kalau sheet Drive belum tersedia, monitoring tetap memakai sumber lama.
        console.warn('Sheet TOKO_DARING belum tersedia. Monitoring memakai sumber realisasi yang sudah ada.', err);
        return [];
      }
    }


    async function fetchRealisasiSheet() {
      /*
        Prioritas baca D_REALISASI_MAP.
        Sheet ini adalah hasil normalisasi:
        - 1 Kode RUP = 1 baris realisasi.
        - Khusus Pengadaan Langsung gabungan, 1 paket realisasi akan dipecah ke semua Kode RUP di History Kode RUP.

        Jika D_REALISASI_MAP belum dibuat, sistem fallback ke D_REALISASI.
      */
      try {
        const mapRows = await fetchSheet(CONFIG.SHEETS.realisasiMap);
        const normalized = normalizeRows(mapRows);
        const validRows = normalized.filter(r => String(r.kode_rup || '').trim());

        if (validRows.length > 0) {
          return mapRows;
        }
      } catch (err) {
        console.warn('D_REALISASI_MAP belum tersedia, fallback ke D_REALISASI.', err);
      }

      return fetchSheet(CONFIG.SHEETS.realisasi);
    }



    // Riwayat kaji ulang dipakai sebagai jembatan Kode RUP, bukan nilai realisasi tambahan.
    // Hubungan satu-ke-banyak, banyak-ke-satu, atau beberapa asal realisasi tidak dijumlah otomatis.
    let historyFromSnapshot = false;
    async function fetchLiveHistoryRup() {
      try {
        const rows = await Promise.race([
          fetchSheet(CONFIG.HISTORY_SHEET, CONFIG.HISTORY_SHEET_ID),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Batas waktu HISTORYRUP')), 8000))
        ]);
        const valid = normalizeRows(rows).filter(row => normalizeKodeValue(row.kd_rup_lama) && normalizeKodeValue(row.kd_rup_baru));
        if (!valid.length) throw new Error('Data HISTORYRUP kosong');
        historySourceNote = 'HISTORYRUP • Google Sheet langsung';
        return valid;
      } catch (error) {
        console.warn('Pembacaan HISTORYRUP Google Sheet belum berhasil.', error);
        if (historyFromSnapshot) historySourceNote = 'Cadangan 23 Okt 2026 • HISTORYRUP Google Sheet belum terbaca';
        return null;
      }
    }

    async function fetchHistoryRup() {
      // Tampilkan monitoring lebih cepat dari salinan ringkas di ZIP.
      // Satu permintaan live ke HISTORYRUP berjalan setelah tabel tampil.
      try {
        const response = await fetch('assets/data/history-rup-2026.json', { cache: 'no-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const snapshot = await response.json();
        if (!Array.isArray(snapshot.rows) || !Array.isArray(snapshot.columns)) throw new Error('Format HISTORYRUP tidak valid');
        historyFromSnapshot = true;
        historySourceNote = 'Riwayat 23 Okt 2026 • memeriksa pembaruan Google Sheet';
        return snapshot.rows.map(row => Object.fromEntries(snapshot.columns.map((key, index) => [key, row[index]])));
      } catch (error) {
        console.warn('Salinan HISTORYRUP tidak terbaca, memakai Google Sheet langsung.', error);
        historyFromSnapshot = false;
        const live = await fetchLiveHistoryRup();
        if (live) return live;
        historySourceNote = 'HISTORYRUP belum tersedia • hanya mencocokkan Kode RUP yang sama';
        return [];
      }
    }

    function historyFingerprint(rows) {
      const changed = new Set();
      (rows || []).forEach(row => {
        const oldCode = normalizeKodeValue(row.kd_rup_lama);
        const newCode = normalizeKodeValue(row.kd_rup_baru);
        if (oldCode && newCode && oldCode !== newCode) changed.add(oldCode + '>' + newCode);
      });
      return [...changed].sort().join('|');
    }

    function buildHistoryIndex(rawRows) {
      const incoming = new Map();
      const outgoing = new Map();
      const events = new Map();
      const seenEdge = new Set();
      let changes = 0;

      (rawRows || []).forEach(raw => {
        const row = raw || {};
        const oldCode = normalizeKodeValue(row.kd_rup_lama);
        const newCode = normalizeKodeValue(row.kd_rup_baru);
        if (!oldCode || !newCode) return;
        const item = {
          lama: oldCode,
          baru: newCode,
          jenis: String(row.jenis_revisi || ''),
          tanggal: String(row.tgl_kaji_ulang || ''),
          alasan: String(row.alasan_kajiulang || ''),
          satker: String(row.nama_satker || '')
        };
        if (!events.has(oldCode)) events.set(oldCode, []);
        events.get(oldCode).push(item);
        if (!events.has(newCode)) events.set(newCode, []);
        if (newCode !== oldCode) {
          events.get(newCode).push(item);
          const key = oldCode + '>' + newCode;
          if (seenEdge.has(key)) return;
          seenEdge.add(key);
          changes++;
          if (!outgoing.has(oldCode)) outgoing.set(oldCode, new Set());
          outgoing.get(oldCode).add(newCode);
          if (!incoming.has(newCode)) incoming.set(newCode, new Set());
          incoming.get(newCode).add(oldCode);
        }
      });
      return {incoming, outgoing, events, changes};
    }

    function getAncestorCodes(index, code) {
      if (!index) return [];
      const visited = new Set([code]);
      const pending = [code];
      while (pending.length && visited.size < 500) {
        const here = pending.pop();
        (index.incoming.get(here) || []).forEach(parent => {
          if (visited.has(parent)) return;
          visited.add(parent);
          pending.push(parent);
        });
      }
      visited.delete(code);
      return [...visited];
    }

    function getStraightHistoryPath(index, source, destination) {
      if (!index || source === destination) return source === destination ? [source] : null;
      const path = [source];
      const used = new Set(path);
      let current = source;
      while (path.length < 50 && current !== destination) {
        const nextSet = index.outgoing.get(current);
        if (!nextSet || nextSet.size !== 1) return null;
        const next = [...nextSet][0];
        const predecessors = index.incoming.get(next);
        if (!predecessors || predecessors.size !== 1 || used.has(next)) return null;
        path.push(next);
        used.add(next);
        current = next;
      }
      return current === destination ? path : null;
    }

    function prepareHistoryMatches(plans, realGroups, tokoGroups, index) {
      const allPlanCodes = new Set(plans.map(row => normalizeKodeValue(row.kode_rup)).filter(Boolean));
      const candidatesByPlan = new Map();
      const claimants = new Map();
      plans.forEach(plan => {
        const code = normalizeKodeValue(plan.kode_rup);
        if (!code || candidatesByPlan.has(code)) return;
        const isToko = /e[ -]?purchasing/i.test(String(plan.metode_pengadaan || ''));
        const ancestors = getAncestorCodes(index, code);
        const available = ancestors.filter(old =>
          (realGroups[old]?.recall_paket > 0) || (isToko && tokoGroups[old]?.order_count > 0));
        candidatesByPlan.set(code, {ancestors, available});
        available.forEach(old => {
          if (!claimants.has(old)) claimants.set(old, new Set());
          claimants.get(old).add(code);
        });
      });
      const result = new Map();
      for (const plan of plans) {
        const code = normalizeKodeValue(plan.kode_rup);
        if (!code || result.has(code)) continue;
        const isToko = /e[ -]?purchasing/i.test(String(plan.metode_pengadaan || ''));
        const direct = Boolean(realGroups[code]?.recall_paket > 0 || (isToko && tokoGroups[code]?.order_count > 0));
        const info = candidatesByPlan.get(code) || {ancestors:[], available:[]};
        const available = info.available;
        let status = direct ? 'Sesuai' : 'Belum Ada Realisasi';
        let origin = code;
        let path = [code];
        const hasRisk = available.some(old =>
          allPlanCodes.has(old) ||
          (claimants.get(old)?.size || 0) > 1 ||
          (realGroups[old]?.gabungan_count || 0) > 0 ||
          !getStraightHistoryPath(index, old, code));
        if ((direct && available.length > 0) || available.length > 1 || (available.length > 0 && hasRisk)) {
          status = 'Perlu Verifikasi';
        } else if (!direct && available.length === 1) {
          origin = available[0];
          path = getStraightHistoryPath(index, origin, code) || [origin, code];
          status = 'Perlu Penyesuaian';
        }
        const relatedCodes = [...new Set([code, ...info.ancestors, ...available])];
        result.set(code, {status, origin, path, candidates:available, relatedCodes});
      }
      return result;
    }

    function historyMatchMessage(match, planCode) {
      if (!match) return '';
      if (match.status === 'Perlu Penyesuaian') {
        return `Realisasi ditemukan pada RUP ${match.origin}, sementara perencanaan memakai ${planCode}. Cek dan sesuaikan kode RUP pada paket realisasi sesuai ketentuan aplikasi.`;
      }
      if (match.status === 'Perlu Verifikasi') {
        return `Realisasi terdeteksi pada kode terkait (${match.candidates.join(', ')}). Ada beberapa kemungkinan riwayat atau sumber. Periksa kode paket di Detail sebelum mengaitkan nilainya agar tidak terhitung ganda.`;
      }
      return '';
    }

    function renderHistorySource() {
      setText('rupHistorySource', historySourceNote);
    }

    function showMonitoringLoader(text) {
      const loader = qs('monitoringLoader') || document.getElementById('monitoringLoader');
      if (!loader) return;

      const subtitle = loader.querySelector('.sirup-loader-subtitle, .loader-subtitle');
      if (subtitle && text) subtitle.innerText = text;

      loader.classList.add('show');
    }

    function hideMonitoringLoader() {
      const loader = qs('monitoringLoader') || document.getElementById('monitoringLoader');
      if (!loader) return;

      loader.classList.remove('show');
    }

    function setText(id, val) {
      const el = qs(id);
      if (el) el.innerText = val || '';
    }

    function escapeHtml(text) {
      return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function normalizeHeader(text) {
      return String(text || '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '_');
    }

    function normalizeRows(rawRows) {
      return (rawRows || []).map(row => {
        const out = {};
        Object.keys(row || {}).forEach(key => {
          out[normalizeHeader(key)] = row[key];
        });
        return out;
      });
    }

    function parseMoney(value) {
      if (value == null || value === '') return 0;
      if (typeof value === 'number') return value;

      let str = String(value).trim();
      if (!str || str === '-') return 0;

      str = str
        .replace(/rp/gi, '')
        .replace(/\s/g, '')
        .replace(/[^\d.,-]/g, '');

      const hasDot = str.includes('.');
      const hasComma = str.includes(',');

      if (hasDot && hasComma) {
        const lastDot = str.lastIndexOf('.');
        const lastComma = str.lastIndexOf(',');

        if (lastComma > lastDot) {
          str = str.replace(/\./g, '').replace(',', '.');
        } else {
          str = str.replace(/,/g, '');
        }
      } else if (hasComma) {
        const parts = str.split(',');

        if (parts.length > 2) {
          str = parts.join('');
        } else {
          const tail = parts[1] || '';
          if (tail.length === 3) {
            str = parts.join('');
          } else {
            str = parts[0] + '.' + tail;
          }
        }
      } else if (hasDot) {
        const parts = str.split('.');

        if (parts.length > 2) {
          str = parts.join('');
        } else {
          const tail = parts[1] || '';
          if (tail.length === 3) {
            str = parts.join('');
          }
        }
      }

      const num = Number(str);
      return Number.isFinite(num) ? num : 0;
    }

    function formatMoney(num) {
      return new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(Number(num || 0));
    }

    function formatPercent(value) {
      return new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(Number(value || 0)) + '%';
    }

    function formatPaymentDate(value) {
      const raw = String(value || '').trim();
      if (!raw || raw === '-') return '-';

      const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;

      const parsed = new Date(raw);
      if (!Number.isNaN(parsed.getTime())) {
        return new Intl.DateTimeFormat('id-ID', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          timeZone: 'Asia/Jakarta'
        }).format(parsed);
      }

      return raw;
    }

    function monthYearLabel(value) {
      const raw = String(value || '').trim();
      return raw || '-';
    }

    function getWaktuOrder(label) {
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

    function isBlankDash(v) {
      const s = String(v || '').trim();
      return s === '' || s === '-';
    }

    function containsAny(text, words) {
      const t = String(text || '').toLowerCase();
      return words.some(w => t.includes(w));
    }

    function buildStatusBadge(v) {
      if (v === 'Selesai') return `<span class="badge b-status-selesai">${escapeHtml(v)}</span>`;
      if (v === 'Selesai Proses Pemilihan') return `<span class="badge b-status-selesai-pemilihan">${escapeHtml(v)}</span>`;
      if (v === 'Berjalan') return `<span class="badge b-status-berjalan">${escapeHtml(v)}</span>`;
      return `<span class="badge b-status-belum">${escapeHtml(v)}</span>`;
    }

    function buildProgresBadge(v) {
      if (v === 'Sesuai Pagu') return `<span class="badge b-progres-sesuai">${escapeHtml(v)}</span>`;
      if (v === 'Melebihi Pagu') return `<span class="badge b-progres-over">${escapeHtml(v)}</span>`;
      return `<span class="badge b-progres-default">-</span>`;
    }

    function buildJadwalBadge(v) {
      if (v === 'Melewati') return `<span class="badge b-jadwal-melewati">${escapeHtml(v)}</span>`;
      if (v === 'Belum') return `<span class="badge b-jadwal-belum">${escapeHtml(v)}</span>`;
      return `<span class="badge b-jadwal-sesuai">${escapeHtml(v)}</span>`;
    }

    function warningCell(v) {
      if (v && v !== 'OK') return `<span class="warn-bad">${escapeHtml(v)}</span>`;
      return `<span class="warn-ok">OK</span>`;
    }

    function analyzePackageStatuses(rows, metodeRup) {
      const summary = {
        total: rows.length,
        selesai: 0,
        berjalan: 0,
        selesaiPemilihan: 0,
        adendum: 0,
        onProcess: 0,
        completed: 0,
        paymentOutsideSystem: 0,
        ringkasanPaket: '-',
        tindakLanjut: 'Tidak ada catatan tambahan.'
      };

      const isEPurchasing = String(metodeRup || '').toLowerCase().includes('e-purchasing');

      rows.forEach(item => {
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

      const parts = [];
      if (summary.selesai > 0) parts.push(summary.selesai + ' paket selesai');
      if (summary.selesaiPemilihan > 0) parts.push(summary.selesaiPemilihan + ' paket selesai proses pemilihan');
      if (summary.berjalan > 0) parts.push(summary.berjalan + ' paket masih berjalan');
      if (summary.adendum > 0) parts.push('sebagian paket ada adendum');

      summary.ringkasanPaket = parts.length ? parts.join(', ') : 'Belum ada paket realisasi';

      const tindakLanjut = [];
      if (summary.adendum > 0) {
        tindakLanjut.push('Perlu perhatian pada paket yang mengalami adendum agar pelaksanaan dan administrasi tetap tertib.');
      }
      if (summary.onProcess > 0) {
        tindakLanjut.push('Masih terdapat paket e-Purchasing berstatus on process.');
      }
      if (summary.selesaiPemilihan > 0) {
        tindakLanjut.push('Terdapat paket yang telah selesai proses pemilihan namun BAST belum terinput.');
      }

      summary.tindakLanjut = tindakLanjut.length ? tindakLanjut.join(' ') : 'Pelaksanaan paket secara umum berjalan baik.';
      return summary;
    }


    function getLooseRowValue(row, exactKeys, mustContainWords) {
      if (!row) return '';

      for (const key of exactKeys || []) {
        if (row[key] != null && String(row[key]).trim() !== '') {
          return row[key];
        }
      }

      const keys = Object.keys(row || {});
      for (const key of keys) {
        const cleanKey = String(key || '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
        const ok = (mustContainWords || []).every(word => cleanKey.includes(word));
        if (ok && row[key] != null && String(row[key]).trim() !== '') {
          return row[key];
        }
      }

      return '';
    }

    function getKodeRupAktifFromText(value) {
      const raw = String(value || '').trim();
      if (!raw) return '';

      const parts = raw
        .split(/[;|,]+/)
        .map(v => v.trim())
        .filter(Boolean);

      return parts.length ? parts[parts.length - 1] : raw;
    }

    function getHistoryKodeRupLabel(historyValue, kodeAktif) {
      const historyRaw = String(historyValue || '').trim();
      const aktifRaw = String(kodeAktif || '').trim();

      if (!historyRaw) return '';

      const parts = historyRaw
        .split(/[;|,]+/)
        .map(v => v.trim())
        .filter(Boolean);

      if (parts.length <= 1) return '';

      const latest = parts[parts.length - 1] || '';
      if (aktifRaw && latest !== aktifRaw) parts.push(aktifRaw);

      return [...new Set(parts)].join(' → ');
    }

    function getReadableHistoryKodeRup(rows, currentKodeRup) {
      const current = String(currentKodeRup || '').trim();

      const histories = (rows || []).map(item => {
        const label = String(item.history_label || '').trim();
        if (label) return label;

        const hist = String(item.history_kode_rup || item.kode_rup_raw || '').trim();
        if (hist && /[;|,]/.test(hist)) {
          const separator = item.is_gabungan_rup ? ' + ' : ' → ';
          return hist.split(/[;|,]+/).map(v => v.trim()).filter(Boolean).join(separator);
        }

        if (hist && current && hist !== current) {
          return hist + ' → ' + current;
        }

        return '';
      }).filter(Boolean);

      const unique = [...new Set(histories)];
      return unique.length ? unique.join(' | ') : '-';
    }


    function getHistoryByScanningRow(row, activeKode) {
      const active = String(activeKode || '').trim();
      const values = Object.values(row || {});

      for (const val of values) {
        const text = String(val || '').trim();
        if (!text) continue;

        if (/[;|,]/.test(text)) {
          const parts = text.split(/[;|,]+/).map(v => v.trim()).filter(Boolean);
          if (parts.length > 1 && (!active || parts.includes(active))) {
            return parts.join(' → ');
          }
        }
      }

      return '';
    }


    function normalizeKodeValue(value) {
      return String(value == null ? '' : value).trim().replace(/\.0$/, '');
    }

    function splitHistoryKode(value) {
      return String(value || '')
        .split(/[;|,]+/)
        .map(v => normalizeKodeValue(v))
        .filter(Boolean);
    }

    function buildSemicolonHistoryLookup(realRows) {
      const lookup = {};

      (realRows || []).forEach(r => {
        const historyRaw = String(r.history_kode_rup || r.riwayat_kode_rup || '').trim();
        if (!historyRaw || !/[;|,]/.test(historyRaw)) return;

        const parts = splitHistoryKode(historyRaw);
        if (parts.length <= 1) return;

        const metode = String(r.metode_pengadaan || '').toLowerCase();
        const jenisMapping = String(r.jenis_mapping || '').toLowerCase();
        const separator = (metode.includes('pengadaan langsung') || jenisMapping.includes('gabungan')) ? ' + ' : ' → ';
        const label = [...new Set(parts)].join(separator);

        parts.forEach(kode => {
          if (!lookup[kode]) lookup[kode] = label;
        });
      });

      return lookup;
    }

    function getSemicolonHistoryForKode(kodeRup, realRows, semicolonLookup) {
      const kode = normalizeKodeValue(kodeRup);

      // Pertama: ambil dari baris realisasi yang sudah match kode tersebut.
      const matched = (realRows || []).find(item => {
        const h = String(item.history_kode_rup || '').trim();
        return h && /[;|,]/.test(h) && splitHistoryKode(h).includes(kode);
      });

      if (matched) {
        const parts = splitHistoryKode(matched.history_kode_rup);
        if (parts.length > 1) {
          const isGabungan = String(matched.jenis_mapping || '').toLowerCase().includes('gabungan') ||
            String(matched.metode || '').toLowerCase().includes('pengadaan langsung');
          return [...new Set(parts)].join(isGabungan ? ' + ' : ' → ');
        }
      }

      // Kedua: cari dari seluruh D_REALISASI_MAP, kalau kode ini ada di dalam History Kode RUP.
      return semicolonLookup[kode] || '-';
    }

    // Identitas transaksi tidak boleh ditentukan dari Kode Paket saja.
    // Di D_REALISASI_MAP, Kode Paket yang kembar pernah mengalihkan transaksi
    // Kelurahan Sukaresmi ke RUP dan Satker Puskesmas Tegal Gundil.
    // Cocokkan nama paket dengan perencanaan pada TA yang sama, dan pindahkan
    // hanya bila tepat SATU rencana cocok persis (tidak memakai fuzzy match).
    // Tidak menulis ke Google Sheet atau mengubah jumlah/nominal transaksi.
    // MONITORING_IDENTITY_BEGIN
    function normalizePackageIdentity(value) {
      return String(value == null ? '' : value)
        .normalize('NFKC').replace(/\s+/g, ' ').trim().toLocaleUpperCase('id');
    }

    function reconcileMappedRealisasi(planRows, realRows) {
      const byCode = new Map();
      const byTitle = new Map();
      (planRows || []).forEach(plan => {
        const kode = String(plan.kode_rup || '').trim().replace(/\.0$/, '');
        const title = normalizePackageIdentity(plan.nama_paket);
        const year = String(plan.tahun_anggaran || '').trim();
        const satker = normalizePackageIdentity(plan.nama_satuan_kerja);
        if (!kode || !title || !year) return;
        const entry = {
          kode, title, year, satker,
          satkerAsli: String(plan.nama_satuan_kerja || '').trim(),
          metode: normalizePackageIdentity(plan.metode_pengadaan)
        };
        if (!byCode.has(kode)) byCode.set(kode, entry);
        const key = year + '|' + title;
        if (!byTitle.has(key)) byTitle.set(key, []);
        if (!byTitle.get(key).some(p => p.kode === kode)) byTitle.get(key).push(entry);
      });

      const packageNames = new Map();
      (realRows || []).forEach(row => {
        const pkg = String(row.kode_paket || '').trim().replace(/\.0$/, '');
        if (!pkg) return;
        if (!packageNames.has(pkg)) packageNames.set(pkg, new Set());
        packageNames.get(pkg).add(normalizePackageIdentity(row.nama_paket));
      });

      const corrections = [];
      const unmatched = [];
      const rows = [];
      (realRows || []).forEach(row => {
        const kode = String(row.kode_rup || '').trim().replace(/\.0$/, '');
        const pkg = String(row.kode_paket || '').trim().replace(/\.0$/, '');
        const title = normalizePackageIdentity(row.nama_paket);
        const year = String(row.tahun_anggaran || '').trim();
        const satker = normalizePackageIdentity(row.nama_satuan_kerja);
        const mapped = byCode.get(kode);
        // Kode yang memang digabung dalam History RUP tidak direlokasi otomatis.
        // Aturan pembagian gabungan tetap memakai mesin Monitoring sebelumnya.
        if (/[;|,]/.test(String(row.history_kode_rup || ''))) {
          rows.push(row);
          return;
        }
        const distinctPackageNames = packageNames.get(pkg)?.size || 0;
        const hasConflict = Boolean(mapped &&
          ((satker && mapped.satker && satker !== mapped.satker) ||
           (distinctPackageNames > 1 && title && title !== mapped.title)));

        if (!hasConflict) {
          rows.push(row);
          return;
        }

        const candidates = (byTitle.get(year + '|' + title) || [])
          .filter(item => item.metode === normalizePackageIdentity(row.metode_pengadaan));
        if (candidates.length === 1 && candidates[0].kode !== kode &&
            candidates[0].satker && candidates[0].satker !== mapped.satker) {
          const plan = candidates[0];
          rows.push({
            ...row,
            kode_rup: plan.kode,
            history_kode_rup: plan.kode,
            nama_satuan_kerja: plan.satkerAsli,
            koreksi_identitas_rup: kode,
            koreksi_identitas_satker: String(row.nama_satuan_kerja || '').trim()
          });
          corrections.push({pkg, from:kode, to:plan.kode, satker:plan.satkerAsli});
          return;
        }

        // Jika Kode Paket kembar tetapi rencana yang cocok tidak tunggal,
        // jangan masukkan transaksi yang jelas berbeda ke OPD lain.
        if ((distinctPackageNames > 1 && title !== mapped.title) ||
            (satker && mapped.satker && satker !== mapped.satker)) {
          unmatched.push({pkg, kode, title});
          return;
        }
        rows.push(row);
      });
      return {rows, corrections, unmatched};
    }
    // MONITORING_IDENTITY_END

    // Kode Paket tidak boleh ditebak dari Kode RUP saja: satu RUP dapat
    // mempunyai puluhan paket, dan Kode Paket bisa sama di Satker berbeda.
    // MONITORING_KODE_PAKET_BEGIN
    function readPackageCode(row) {
      const raw = getLooseRowValue(row,
        ['kode_paket', 'kd_paket', 'kd_paket_realisasi', 'kode_paket_realisasi',
         'id_paket', 'kode_pesanan'],
        ['kode', 'paket']);
      const value = String(raw == null ? '' : raw).trim();
      return !value || /^(?:-|null|undefined|n\/a|0)$/i.test(value) ? '' : value;
    }

    function satkerPackageIdentity(value) {
      return normalizePackageIdentity(String(value == null ? '' : value)
        .replace(/\s+-\s+\d[\d.]*\s*$/, ''));
    }

    function packageIdentityKey(row, source = false) {
      const code = normalizeKodeValue(source ? row.kode_rup : row.kode_rup_raw);
      const satker = satkerPackageIdentity(source ? row.nama_satuan_kerja : row.satuan_kerja);
      const pkg = normalizePackageIdentity(row.nama_paket);
      const vendor = normalizePackageIdentity(row.nama_penyedia);
      const year = String(row.tahun_anggaran || '').trim();
      const amount = parseMoney(source ? row.total_nilai : row.nilai_full);
      if (!code || !satker || !pkg || !vendor || !year || !Number.isFinite(amount)) return '';
      return [code, satker, year, pkg, vendor, String(amount)].join('|');
    }

    function matchMissingPackageCodes(detailRows, sourceRows) {
      const matching = new Map();
      (sourceRows || []).forEach(source => {
        const kode = readPackageCode(source);
        const key = packageIdentityKey(source, true);
        if (!kode || !key) return;
        if (!matching.has(key)) matching.set(key, new Set());
        matching.get(key).add(kode);
      });
      return (detailRows || []).map(detail => {
        if (readPackageCode(detail)) return null;
        const key = packageIdentityKey(detail);
        const candidates = key && matching.get(key);
        return candidates && candidates.size === 1 ? [...candidates][0] : null;
      });
    }
    // MONITORING_KODE_PAKET_END

    function groupRealisasi(realRows) {
      const grouped = {};

      realRows.forEach(r => {
        /*
          ATURAN:
          1) Pengadaan Langsung + History Kode RUP berisi titik koma (;)
             = PENGGABUNGAN beberapa Kode RUP menjadi 1 paket realisasi.
             Semua kode dalam History Kode RUP akan dianggap punya realisasi.

          2) Selain Pengadaan Langsung
             = titik koma dianggap RIWAYAT PERUBAHAN KODE.
             Realisasi hanya masuk ke Kode RUP aktif/terbaru.

          CATATAN NILAI:
          Untuk gabungan RUP, nilai kontrak paket realisasi TIDAK dibebankan penuh ke tiap RUP,
          karena akan membuat % realisasi tiap RUP jadi melebihi pagu.
          Di tabel monitoring, nilai gabungan akan disesuaikan maksimal sebesar pagu masing-masing RUP.
          Nilai kontrak penuh tetap tampil di Detail.
        */

        const metodePengadaan = String(r.metode_pengadaan || '').trim();
        const metodeLower = metodePengadaan.toLowerCase();

        const historyKodeRup = String(
          getLooseRowValue(
            r,
            ['history_kode_rup', 'riwayat_kode_rup', 'history_koderup', 'riwayat_koderup'],
            ['history', 'rup']
          ) ||
          getLooseRowValue(
            r,
            [],
            ['riwayat', 'rup']
          ) ||
          ''
        ).trim();

        const kodeRaw = String(
          getLooseRowValue(
            r,
            ['kode_rup', 'koderup', 'kode_rup_paket'],
            ['kode', 'rup']
          ) ||
          ''
        ).trim();

        const historyParts = String(historyKodeRup || '')
          .split(/[;|,]+/)
          .map(v => v.trim())
          .filter(Boolean);

        const isPengadaanLangsung = metodeLower.includes('pengadaan langsung');
        const isGabunganRup = isPengadaanLangsung && historyParts.length > 1;

        let kodeList = [];

        if (isGabunganRup) {
          kodeList = [...new Set(historyParts)];
        } else {
          const kodeAktif = getKodeRupAktifFromText(kodeRaw || historyKodeRup);
          if (kodeAktif) kodeList = [kodeAktif];
        }

        if (!kodeList.length) return;

        let historyLabel = '';

        if (isGabunganRup) {
          historyLabel = historyParts.join(' + ');
        } else {
          historyLabel = getHistoryKodeRupLabel(historyKodeRup || kodeRaw, kodeList[0]);
          if (!historyLabel) {
            historyLabel = getHistoryByScanningRow(r, kodeList[0]);
          }
        }

        const nilai = parseMoney(
          r.nilai_realisasi ||
          r['nilai_(rp)'] ||
          r.total_nilai ||
          r['total_nilai_(rp)'] ||
          0
        );

        const waktuOrder = getWaktuOrder(r.waktu_pemilihan || '');

        const rowDetail = {
          kode_paket: readPackageCode(r),
          tahun_anggaran: String(r.tahun_anggaran || '').trim(),
          history_kode_rup: historyKodeRup,
          kode_rup_raw: kodeRaw,
          kode_rup_aktif: kodeList[kodeList.length - 1] || '',
          history_label: historyLabel,
          is_gabungan_rup: isGabunganRup,
          jumlah_kode_gabungan: isGabunganRup ? kodeList.length : 0,
          jenis_mapping: isGabunganRup ? 'Penggabungan beberapa Kode RUP' : (historyLabel ? 'Perubahan Kode RUP' : ''),
          nama_paket: String(r.nama_paket || '').trim(),
          nama_penyedia: String(r.nama_penyedia || '').trim(),
          satuan_kerja: String(r.nama_satuan_kerja || '').trim(),
          metode: metodePengadaan,
          status_paket: String(r.status_paket || '').trim(),
          sumber_transaksi: String(r.sumber_transaksi || '').trim(),
          bast: String(r.bast || '').trim(),
          nilai: nilai,
          nilai_full: nilai
        };

        kodeList.forEach(kode => {
          if (!grouped[kode]) {
            grouped[kode] = {
              recall_paket: 0,
              total_realisasi: 0,
              total_realisasi_full: 0,
              rows: [],
              first_order: null,
              history_count: 0,
              gabungan_count: 0
            };
          }

          grouped[kode].recall_paket += 1;
          grouped[kode].total_realisasi += nilai;
          grouped[kode].total_realisasi_full += nilai;

          if (historyLabel && !isGabunganRup) grouped[kode].history_count += 1;
          if (isGabunganRup) grouped[kode].gabungan_count += 1;

          if (waktuOrder > 0) {
            if (!grouped[kode].first_order || waktuOrder < grouped[kode].first_order) {
              grouped[kode].first_order = waktuOrder;
            }
          }

          grouped[kode].rows.push(rowDetail);
        });
      });

      return grouped;
    }

    // CMBNTNONT_BAST: 1 baris per paket, tetapi tiap paket bisa punya banyak termin.
    // Untuk Tender / Non Tender gunakan seluruh entri bapbast_history_json.
    // Field besar_pembayaran utama hanya fallback saat tidak ada riwayat pembayaran.
    function groupPembayaran(paymentRows) {
      const byPackage = {};
      const byRup = {};
      const seenPayments = new Set();

      normalizeRows(paymentRows || []).forEach(r => {
        const kodePaket = normalizeKodeValue(r.kd_nontender || r.kd_tender || r.kode_paket || '');
        if (!kodePaket || kodePaket === '-') return;

        const rupParts = [...new Set(splitHistoryKode(r.kd_rup || r.kode_rup || '').filter(k => k !== '-'))];
        const rawHistory = r.bapbast_history_json;
        let history = [];
        if (Array.isArray(rawHistory)) {
          history = rawHistory;
        } else if (String(rawHistory || '').trim()) {
          try {
            const parsed = JSON.parse(String(rawHistory).trim());
            if (Array.isArray(parsed)) history = parsed;
          } catch (error) {
            console.warn('Riwayat BAP/BAST tidak valid pada kode paket ' + kodePaket, error);
          }
        }

        // Abaikan entri riwayat yang tidak memuat nilai pembayaran.
        // Kalau riwayat sudah ada, jangan ikut menjumlah besar_pembayaran induk.
        const validHistory = history.filter(item => item && typeof item === 'object' &&
          Number.isFinite(parseMoney(item.besar_pembayaran)) && parseMoney(item.besar_pembayaran) > 0);
        const entries = validHistory.length ? validHistory : [null];

        entries.forEach(entry => {
          const amount = parseMoney(entry ? entry.besar_pembayaran : r.besar_pembayaran);
          if (!Number.isFinite(amount) || amount <= 0) return;

          const noBast = String(entry ? entry.no_bast || '' : r.no_bast || '').trim();
          const noBap = String(entry ? entry.no_bap || '' : r.no_bap || '').trim();
          const tanggal = String((entry && (entry.tgl_bast || entry.tgl_bap)) ||
            r.tgl_bapbast || r.tanggal_bapbast || '').trim();
          const detail = {
            kode_paket: kodePaket,
            kd_rup: String(r.kd_rup || r.kode_rup || '').trim(),
            no_bast: noBast,
            no_bap: noBap,
            nama_paket: String(r.nama_paket || '').trim(),
            nama_satker: String(r.nama_satker || '').trim(),
            cara_pembayaran: String(r.cara_pembayaran_kontrak || r.cara_pembayaran || '').trim() || '-',
            besar_pembayaran: amount,
            tgl_bapbast: tanggal
          };

          // Kalau kode paket muncul lebih dari sekali di Sheet, pembayaran yang sama
          // tetap dihitung satu kali, tetapi termin berbeda tidak digabung.
          const documentId = noBast && noBast !== '-' ? 'BAST:' + noBast.toUpperCase()
            : noBap && noBap !== '-' ? 'BAP:' + noBap.toUpperCase()
            : 'TANGGAL:' + tanggal + '|NILAI:' + amount;
          // Nomor paket dapat sama antar-Satker; jangan deduplikasi dokumen
          // berbeda hanya karena Kode Paket atau nomor BAST-nya sama.
          const uniqueKey = [kodePaket, normalizePackageIdentity(r.nama_satker),
            String(r.kd_rup || r.kode_rup || '').trim(), documentId].join('|');
          if (seenPayments.has(uniqueKey)) return;
          seenPayments.add(uniqueKey);

          if (!byPackage[kodePaket]) byPackage[kodePaket] = { total: 0, rows: [] };
          byPackage[kodePaket].total += amount;
          byPackage[kodePaket].rows.push(detail);

          rupParts.forEach(kodeRup => {
            if (!byRup[kodeRup]) byRup[kodeRup] = { total: 0, rows: [] };
            byRup[kodeRup].total += amount;
            byRup[kodeRup].rows.push(detail);
          });
        });
      });
      return { byPackage, byRup };
    }

    function groupTokoDaring(tokoRows) {
      const byRup = {};

      normalizeRows(tokoRows || []).forEach((r, index) => {
        const kodeRup = normalizeKodeValue(r.rup_no || r.kode_rup || r.kd_rup || '');
        if (!kodeRup) return;

        const poId = normalizeKodeValue(r.po_id || '');
        const poNo = String(r.purchase_order_no || r.no_po || '').trim();
        const orderKey = poId || poNo || `${kodeRup}__row_${index}`;
        const lineTotal = parseMoney(r.total || r.nilai_total || 0);
        const grandTotal = parseMoney(r.grand_total || r.total_transaksi || 0);

        if (!byRup[kodeRup]) {
          byRup[kodeRup] = {
            total: 0,
            order_count: 0,
            line_count: 0,
            orders: {},
            rows: []
          };
        }

        const group = byRup[kodeRup];
        if (!group.orders[orderKey]) {
          group.orders[orderKey] = {
            po_id: poId,
            purchase_order_no: poNo,
            quotation_no: String(r.quotation_no || '').trim(),
            buyer_name: String(r.buyer_name || '').trim(),
            seller_name: String(r.seller_name || '').trim(),
            reference_no: String(r.reference_no || '').trim(),
            notes: String(r.notes || '').trim(),
            grand_total: 0,
            line_total: 0,
            realisasi: 0,
            line_count: 0,
            items: []
          };
        }

        const order = group.orders[orderKey];
        order.line_total += lineTotal;
        if (grandTotal > 0) order.grand_total = grandTotal;
        order.line_count += 1;
        order.items.push({
          title: String(r.title || '').trim(),
          qty: String(r.qty || '').trim(),
          total: lineTotal
        });
        group.line_count += 1;
      });

      Object.keys(byRup).forEach(kodeRup => {
        const group = byRup[kodeRup];
        group.rows = Object.values(group.orders).map(order => {
          order.realisasi = Number(order.grand_total || 0) > 0
            ? Number(order.grand_total || 0)
            : Number(order.line_total || 0);

          const uniqueTitles = [...new Set((order.items || []).map(item => item.title).filter(Boolean))];
          order.item_summary = uniqueTitles.slice(0, 3).join(', ');
          if (uniqueTitles.length > 3) order.item_summary += ` +${uniqueTitles.length - 3} item`;
          return order;
        });
        group.order_count = group.rows.length;
        group.total = group.rows.reduce((sum, order) => sum + Number(order.realisasi || 0), 0);
        delete group.orders;
      });

      return byRup;
    }

    function isTokoDaringSource(value) {
      const normalized = String(value || '')
        .toLowerCase()
        .replace(/[-_]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return normalized.includes('toko daring') || normalized.replace(/\s+/g, '').includes('tokodaring');
    }

    function getPaymentRowsForRup(kodeRup, detailRows, kodeAsal = '') {
      const packageIds = [...new Set((detailRows || [])
        .map(item => normalizeKodeValue(item.kode_paket))
        .filter(Boolean))];
      const validRup = new Set([normalizeKodeValue(kodeRup), normalizeKodeValue(kodeAsal)].filter(Boolean));
      const rows = [];

      packageIds.forEach(kodePaket => {
        const group = groupedPaymentsByPackage[kodePaket];
        if (!group || !Array.isArray(group.rows)) return;
        // Kode Paket saja tidak cukup. Jika dipakai beberapa Satker/RUP,
        // pembayaran harus punya RUP yang sesuai. Baris tanpa RUP hanya
        // boleh ikut jika NAMA PAKET DAN SATKER sama dengan detail transaksi.
        const related = (detailRows || []).filter(item => normalizeKodeValue(item.kode_paket) === kodePaket);
        group.rows.forEach(payment => {
          const paymentRup = splitHistoryKode(payment.kd_rup);
          if (paymentRup.length) {
            if (paymentRup.some(code => validRup.has(code))) rows.push(payment);
            return;
          }
          if (related.some(item =>
            normalizePackageIdentity(item.nama_paket) === normalizePackageIdentity(payment.nama_paket) &&
            normalizePackageIdentity(item.satuan_kerja) === normalizePackageIdentity(payment.nama_satker))) {
            rows.push(payment);
          }
        });
      });

      // Fallback RUP hanya bila tidak ada termin cocok dengan paket + RUP.
      if (!rows.length) {
        const fallback = groupedPaymentsByRup[normalizeKodeValue(kodeAsal || kodeRup)];
        if (fallback && Array.isArray(fallback.rows)) rows.push(...fallback.rows);
      }
      return rows;
    }

    function getFinancialMode(metodeRup, detailRows) {
      const metodeText = [metodeRup, ...(detailRows || []).map(item => item.metode)]
        .join(' ').toLowerCase();
      const sources = (detailRows || []).map(item => String(item.sumber_transaksi || '')
        .toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim());

      const isEPurchasing = metodeText.includes('e-purchasing') || metodeText.includes('e purchasing');
      const isPencatatanNonTender = sources.some(src => src.includes('pencatatan non tender'));
      const isTenderOrNonTender = sources.some(src => src === 'tender' || src === 'non tender');

      if (isEPurchasing || isPencatatanNonTender) return 'kontrak';
      if (isTenderOrNonTender) return 'pembayaran';
      return 'kontrak';
    }

    function buildMonitoringData(perencanaanRows, realisasiRows, pembayaranRows, tokoDaringRows, historyRows) {
      const planRows = normalizeRows(perencanaanRows);
      const identityCheck = reconcileMappedRealisasi(planRows, normalizeRows(realisasiRows));
      const realRows = identityCheck.rows;
      if (identityCheck.corrections.length || identityCheck.unmatched.length) {
        console.info('Monitoring: pemeriksaan identitas RUP, nama paket, dan Satuan Kerja', {
          dikoreksi: identityCheck.corrections.length,
          perluVerifikasi: identityCheck.unmatched.length,
          contohKoreksi: identityCheck.corrections.slice(0, 5)
        });
      }

      semicolonHistoryLookup = buildSemicolonHistoryLookup(realRows);
      groupedRealByKode = groupRealisasi(realRows);
      const paymentGroups = groupPembayaran(pembayaranRows || []);
      groupedPaymentsByPackage = paymentGroups.byPackage;
      groupedPaymentsByRup = paymentGroups.byRup;
      groupedTokoDaringByRup = groupTokoDaring(tokoDaringRows || []);

      historyIndex = buildHistoryIndex(historyRows || []);
      const historyMatches = prepareHistoryMatches(planRows, groupedRealByKode, groupedTokoDaringByRup, historyIndex);
      const currentOrder = getCurrentMonthOrder();

      return planRows.filter(r => String(r.kode_rup || '').trim()).map(r => {
        const kodeRup = String(r.kode_rup || '').trim();
        const pagu = parseMoney(r.nilai_pagu || r.pagu || r.total_pagu || r.nilai || r.pagu_rup || r['nilai_pagu_(rp)'] || 0);
        const historyMatch = historyMatches.get(normalizeKodeValue(kodeRup)) || { status:'Belum Ada Realisasi', origin:kodeRup, path:[kodeRup], candidates:[], relatedCodes:[kodeRup] };
        const isLinked = historyMatch.status === 'Perlu Penyesuaian';
        const realSourceKode = isLinked ? historyMatch.origin : kodeRup;
        const real = groupedRealByKode[realSourceKode] || { recall_paket: 0, total_realisasi: 0, rows: [], first_order: null };
        const totalRealisasiFullOriginal = Number(real.total_realisasi_full || real.total_realisasi || 0);
        const detailRows = real.rows || [];

        const metodePerencanaan = String(r.metode_pengadaan || '').toLowerCase();
        const isEPurchasingPlan = metodePerencanaan.includes('e-purchasing') || metodePerencanaan.includes('e purchasing');
        const tokoGroup = groupedTokoDaringByRup[normalizeKodeValue(realSourceKode)] || null;
        const tokoRowsExisting = detailRows.filter(item => isTokoDaringSource(item.sumber_transaksi));
        const nonTokoRows = detailRows.filter(item => !isTokoDaringSource(item.sumber_transaksi));
        const useTokoDaringImport = Boolean(isEPurchasingPlan && tokoGroup && Number(tokoGroup.order_count || 0) > 0);

        // Khusus E-Purchasing Toko Daring: bagian nilai Toko Daring diganti dari sheet import TOKO_DARING.
        // E-Purchasing dari sumber transaksi lain pada RUP yang sama tetap ikut dihitung.
        let nilaiKontrak = Number(real.total_realisasi || 0);
        let totalRealisasiFull = totalRealisasiFullOriginal;

        if (useTokoDaringImport) {
          const nilaiSelainTokoDaring = nonTokoRows.reduce((sum, item) => sum + Number(item.nilai || 0), 0);
          nilaiKontrak = nilaiSelainTokoDaring + Number(tokoGroup.total || 0);
          totalRealisasiFull = nilaiKontrak;
        }

        if (Number(real.gabungan_count || 0) > 0 && pagu > 0) nilaiKontrak = Math.min(nilaiKontrak, pagu);

        const paymentRows = getPaymentRowsForRup(kodeRup, detailRows, realSourceKode);
        const financialMode = useTokoDaringImport ? 'tokodaring' : getFinancialMode(r.metode_pengadaan || '', detailRows);
        let realisasiKeuangan = nilaiKontrak;

        if (financialMode === 'pembayaran') {
          realisasiKeuangan = paymentRows.reduce((sum, item) => sum + Number(item.besar_pembayaran || 0), 0);
          if (Number(real.gabungan_count || 0) > 0 && pagu > 0) realisasiKeuangan = Math.min(realisasiKeuangan, pagu);
        }

        const recallPaketOriginal = Number(real.recall_paket || 0);
        const recallPaket = recallPaketOriginal > 0 ? recallPaketOriginal : (useTokoDaringImport ? 1 : 0);

        const statusRows = useTokoDaringImport
          ? nonTokoRows.concat([{
              metode: r.metode_pengadaan || 'E-Purchasing',
              sumber_transaksi: 'Toko Daring',
              status_paket: tokoRowsExisting.find(item => String(item.status_paket || '').trim())?.status_paket || 'Tercatat',
              bast: '',
              nilai: Number(tokoGroup.total || 0)
            }])
          : detailRows;

        const persentase = pagu > 0 ? (realisasiKeuangan / pagu) * 100 : 0;
        const sisaPagu = pagu - nilaiKontrak;
        const waktuPemilihanLabel = monthYearLabel(r.waktu_pemilihan || '-');
        const waktuPemilihanOrder = getWaktuOrder(waktuPemilihanLabel);
        const detailSummary = analyzePackageStatuses(statusRows, r.metode_pengadaan || '');
        const originalHistoryDisplay = getSemicolonHistoryForKode(kodeRup, detailRows, semicolonHistoryLookup);
        const historyDisplay = historyMatch.path.length > 1
          ? historyMatch.path.join(' → ')
          : (originalHistoryDisplay !== '-' ? originalHistoryDisplay : (historyMatch.relatedCodes.length > 1 ? historyMatch.relatedCodes.join(' / ') : '-'));

        let status = 'Belum Berjalan';
        if (recallPaket > 0) {
          if (detailSummary.berjalan > 0) status = 'Berjalan';
          else if (detailSummary.selesaiPemilihan > 0) status = 'Selesai Proses Pemilihan';
          else if (detailSummary.selesai > 0) status = 'Selesai';
          else if (useTokoDaringImport) status = 'Berjalan';
        }

        // Progres tetap mengikuti Nilai Kontrak agar aturan lama tidak berubah.
        let progres = '-';
        if (recallPaket > 0) {
          const persenKontrak = pagu > 0 ? (nilaiKontrak / pagu) * 100 : 0;
          if (nilaiKontrak > pagu) progres = 'Melebihi Pagu';
          else if (Math.abs(nilaiKontrak - pagu) < 1 || persenKontrak >= 99.99) progres = 'Sesuai Pagu';
        }

        let posisiJadwal = 'Belum';
        if (recallPaket > 0) posisiJadwal = 'Sesuai';
        else posisiJadwal = waktuPemilihanOrder < currentOrder ? 'Melewati' : 'Belum';

        let warning = 'OK';
        if (recallPaket === 0 && posisiJadwal === 'Melewati') warning = 'Belum ada realisasi dan sudah melewati waktu pemilihan.';

        const isEPurchasing = String(r.metode_pengadaan || '').toLowerCase().includes('e-purchasing');
        if (isEPurchasing && persentase >= 99.99 && detailSummary.onProcess > 0) {
          warning = 'Realisasi sudah 100%, namun masih ada paket on process. Perlu tindak lanjut penyelesaian di sistem.';
        }
        const kodeAction = historyMatchMessage(historyMatch, kodeRup);
        if (kodeAction) {
          const kodeShortWarning = historyMatch.status === 'Perlu Penyesuaian'
            ? `Kode RUP di realisasi masih ${historyMatch.origin}. Perlu penyesuaian.`
            : 'Ada realisasi pada kode riwayat. Perlu cek agar tidak terhitung ganda.';
          warning = kodeShortWarning + (warning !== 'OK' ? ' ' + warning : '');
        }

        let ketJadwal = '-';
        if (recallPaket > 0 && real.first_order && waktuPemilihanOrder > 0) {
          if (real.first_order > waktuPemilihanOrder) ketJadwal = 'Proses pemilihan tidak sesuai jadwal';
          else if (real.first_order < waktuPemilihanOrder) ketJadwal = 'Proses pemilihan lebih cepat dari jadwal';
          else ketJadwal = 'Proses pemilihan sesuai jadwal';
        }

        let tindakLanjut = detailSummary.tindakLanjut || 'Tidak ada catatan tambahan.';
        if (useTokoDaringImport) {
          tindakLanjut = `Realisasi Toko Daring memakai ${Number(tokoGroup.order_count || 0).toLocaleString('id-ID')} pesanan dari ${Number(tokoGroup.line_count || 0).toLocaleString('id-ID')} rincian belanja. ` + tindakLanjut;
        }
        if (ketJadwal !== '-') tindakLanjut = ketJadwal + '. ' + tindakLanjut;
        if (kodeAction) tindakLanjut = kodeAction + ' ' + tindakLanjut;
        if (isLinked) {
          // Detail membaca berdasarkan kode perencanaan; penempatan alias hanya untuk paket yang cocok dengan pasti.
          groupedRealByKode[kodeRup] = real;
        }

        return {
          kode_rup: kodeRup,
          tahun_anggaran: String(r.tahun_anggaran || '').trim(),
          kode_rup_realisasi: historyMatch.status === 'Perlu Verifikasi' ? historyMatch.candidates.join(', ') : (recallPaket > 0 ? realSourceKode : '-'),
          kecocokan_rup: historyMatch.status === 'Sesuai' && recallPaket === 0 ? 'Belum Ada Realisasi' : historyMatch.status,
          riwayat_kode_rup: historyMatch.path.join(' → '),
          kode_rup_terkait: historyMatch.relatedCodes.join(' '),
          tindak_lanjut_rup: kodeAction || '-',
          nama_paket: String(r.nama_paket || '').trim(),
          satuan_kerja: String(r.nama_satuan_kerja || '').trim(),
          program: String(r.program || '').trim() || '-',
          kegiatan: String(r.kegiatan || '').trim() || '-',
          sub_kegiatan: String(r.sub_kegiatan || r.subkegiatan || '').trim() || '-',
          pengadaan: String(r.cara_pengadaan || '').trim() || '-',
          jenis: String(r.jenis_pengadaan || '').trim() || '-',
          metode: String(r.metode_pengadaan || '').trim() || '-',
          waktu_pemilihan_label: waktuPemilihanLabel,
          waktu_pemilihan_order: waktuPemilihanOrder,
          pagu,
          nilai_kontrak: nilaiKontrak,
          total_realisasi: nilaiKontrak,
          total_realisasi_full: totalRealisasiFull,
          realisasi_keuangan: realisasiKeuangan,
          persentase,
          financial_mode: financialMode,
          payment_rows: paymentRows,
          payment_count: financialMode === 'pembayaran' ? paymentRows.length : (financialMode === 'tokodaring' ? Number(tokoGroup?.order_count || 0) : 0),
          toko_daring_applied: useTokoDaringImport,
          toko_daring_total: useTokoDaringImport ? Number(tokoGroup.total || 0) : 0,
          toko_daring_order_count: useTokoDaringImport ? Number(tokoGroup.order_count || 0) : 0,
          toko_daring_line_count: useTokoDaringImport ? Number(tokoGroup.line_count || 0) : 0,
          toko_daring_rows: useTokoDaringImport ? (tokoGroup.rows || []) : [],
          recall_paket: recallPaket,
          sisa_pagu: sisaPagu,
          status,
          progres,
          posisi_jadwal: posisiJadwal,
          warning,
          ket_jadwal: ketJadwal,
          tindak_lanjut: tindakLanjut,
          history_display: historyDisplay,
          detail_summary: detailSummary
        };
      });
    }

    function fillSelect(id, items) {
      const el = qs(id);
      if (!el) return;

      const oldVal = el.value;
      const firstLabel = el.options[0] ? el.options[0].textContent : 'Semua';
      el.innerHTML = `<option value="">${escapeHtml(firstLabel)}</option>`;

      (items || []).forEach(v => {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        el.appendChild(opt);
      });

      const oldExists = [...el.options].some(opt => opt.value === oldVal);
      if (oldExists) el.value = oldVal;
    }

    function fillSatkerOptions(rows) {
      // Hanya baca data yang sudah dimuat, tanpa request baru ke Spreadsheet.
      satkerNames = [...new Set(rows.map(r => r.satuan_kerja).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'id'));
      if (qs('filter_satker_options')?.hidden === false) renderSatkerChoices(qs('filter_satker')?.value || '');
    }

    function normalizeSatker(value) {
      return String(value || '').normalize('NFKC').trim().toLocaleLowerCase('id');
    }

    // Pilihan Satuan Kerja: dropdown putih seperti filter lainnya, tetap bisa diketik.
    // MONITORING_SATKER_COMBOBOX_BEGIN
    function filterSatkerChoices(names, query) {
      const q = normalizeSatker(query);
      return (q && !normalizeSatker('Semua').includes(q) ? [] : [''])
        .concat((names || []).filter(name => normalizeSatker(name).includes(q)));
    }

    function renderSatkerChoices(query) {
      const list = qs('filter_satker_options');
      const input = qs('filter_satker');
      if (!list || !input) return;
      satkerVisibleNames = filterSatkerChoices(satkerNames, query);
      satkerActiveIndex = -1;
      input.removeAttribute('aria-activedescendant');
      const fragment = document.createDocumentFragment();
      if (!satkerVisibleNames.length) {
        const empty = document.createElement('div');
        empty.className = 'satker-combobox-empty';
        empty.textContent = 'Satuan Kerja tidak ditemukan';
        fragment.appendChild(empty);
      } else {
        satkerVisibleNames.forEach((name, index) => {
          const option = document.createElement('div');
          option.className = 'satker-combobox-option';
          option.id = 'satker-option-' + index;
          option.setAttribute('role', 'option');
          option.setAttribute('aria-selected', String(name === input.value));
          option.dataset.satkerValue = name;
          option.textContent = name || 'Semua';
          option.title = name || 'Semua Satuan Kerja';
          fragment.appendChild(option);
        });
      }
      list.replaceChildren(fragment);
    }

    function setActiveSatkerChoice(index) {
      const list = qs('filter_satker_options');
      const input = qs('filter_satker');
      if (!list || !input || !satkerVisibleNames.length) return;
      satkerActiveIndex = (index + satkerVisibleNames.length) % satkerVisibleNames.length;
      list.querySelectorAll('[role="option"]').forEach((option, i) => {
        option.classList.toggle('is-active', i === satkerActiveIndex);
        if (i === satkerActiveIndex) option.scrollIntoView({block: 'nearest'});
      });
      input.setAttribute('aria-activedescendant', 'satker-option-' + satkerActiveIndex);
    }

    function openSatkerChoices(showAll = false) {
      const list = qs('filter_satker_options');
      const input = qs('filter_satker');
      const toggle = qs('filter_satker_toggle');
      if (!list || !input) return;
      list.hidden = false;
      list.parentElement?.classList.add('is-open');
      input.setAttribute('aria-expanded', 'true');
      toggle?.setAttribute('aria-expanded', 'true');
      renderSatkerChoices(showAll ? '' : input.value);
    }

    function closeSatkerChoices() {
      const list = qs('filter_satker_options');
      const input = qs('filter_satker');
      const toggle = qs('filter_satker_toggle');
      if (!list) return;
      list.hidden = true;
      list.parentElement?.classList.remove('is-open');
      input?.setAttribute('aria-expanded', 'false');
      input?.removeAttribute('aria-activedescendant');
      toggle?.setAttribute('aria-expanded', 'false');
      satkerActiveIndex = -1;
    }
    // MONITORING_SATKER_COMBOBOX_END

    function updateSubKegiatanOptions(preserveValue = true) {
      const satkerEl = qs('filter_satker');
      const subEl = qs('filter_sub_kegiatan');
      if (!subEl) return;

      const entered = normalizeSatker(satkerEl?.value);
      // Sub Kegiatan hanya bisa dipilih setelah tepat satu OPD dipilih.
      // Ketikan sebagian nama OPD tetap bisa menyaring tabel.
      const satker = entered
        ? (allRows.find(r => normalizeSatker(r.satuan_kerja) === entered)?.satuan_kerja || '')
        : '';
      const oldVal = preserveValue ? (subEl.value || '') : '';

      subEl.innerHTML = '';

      const first = document.createElement('option');
      first.value = '';
      first.textContent = satker ? 'Semua' : 'Pilih Satuan Kerja';
      subEl.appendChild(first);

      if (!satker) {
        subEl.value = '';
        subEl.disabled = true;
        return;
      }

      subEl.disabled = false;

      const items = [...new Set(
        allRows
          .filter(r => r.satuan_kerja === satker)
          .map(r => r.sub_kegiatan)
          .filter(v => v && v !== '-')
      )].sort((a, b) => a.localeCompare(b, 'id'));

      items.forEach(v => {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        subEl.appendChild(opt);
      });

      if (oldVal && items.includes(oldVal)) subEl.value = oldVal;
      else subEl.value = '';
    }

    function buildFilterOptions(rows) {
      fillSatkerOptions(rows);
      fillSelect('filter_pengadaan', [...new Set(rows.map(r => r.pengadaan).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id')));
      fillSelect('filter_metode', [...new Set(rows.map(r => r.metode).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id')));
      fillSelect('filter_jenis', [...new Set(rows.map(r => r.jenis).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id')));
      fillSelect('filter_waktu_pemilihan', [...new Set(rows.map(r => r.waktu_pemilihan_label).filter(Boolean))].sort((a, b) => getWaktuOrder(a) - getWaktuOrder(b)));
      updateSubKegiatanOptions(false);
    }

    function renderSummary(rows) {
      const sum = {
        total: rows.length,
        belum: 0,
        berjalan: 0,
        selesai: 0,
        selesaiPemilihan: 0,
        over: 0,
        matched: 0,
        review: 0
      };

      rows.forEach(r => {
        if (r.status === 'Belum Berjalan') sum.belum++;
        if (r.status === 'Berjalan') sum.berjalan++;
        if (r.status === 'Selesai') sum.selesai++;
        if (r.status === 'Selesai Proses Pemilihan') sum.selesaiPemilihan++;
        if (r.progres === 'Melebihi Pagu') sum.over++;
        if (r.kecocokan_rup === 'Perlu Penyesuaian') sum.matched++;
        if (r.kecocokan_rup === 'Perlu Verifikasi') sum.review++;
      });

      setText('sumTotalRup', String(sum.total));
      setText('sumBelum', String(sum.belum));
      setText('sumBerjalan', String(sum.berjalan));
      setText('sumSelesai', String(sum.selesai));
      setText('sumSelesaiPemilihan', String(sum.selesaiPemilihan));
      setText('sumOver', String(sum.over));
      setText('sumRupLinked', String(sum.matched));
      setText('sumRupReview', String(sum.review));
    }

    function renderRows(rows) {
      const tbody = qs('monitoringBody');
      if (!tbody) return;
      tbody.innerHTML = '';
      if (!rows.length) {
        tbody.innerHTML = '<tr><td colspan="15">Data tidak ditemukan.</td></tr>';
        return;
      }
      rows.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="bold"><a class="rup-link" href="javascript:void(0)" onclick="openDetailModal('${escapeHtml(row.kode_rup)}')">${escapeHtml(row.kode_rup)}</a>${row.kecocokan_rup === 'Perlu Penyesuaian'
            ? `<div class="rup-source-code">Realisasi: ${escapeHtml(row.kode_rup_realisasi)}</div><span class="rup-sync rup-sync-update">Perlu sesuaikan RUP</span>`
            : row.kecocokan_rup === 'Perlu Verifikasi'
              ? `<div class="rup-source-code">Riwayat: ${escapeHtml(row.kode_rup_realisasi)}</div><span class="rup-sync rup-sync-review">Perlu cek riwayat</span>`
              : ''}</td>
          <td>${escapeHtml(row.nama_paket)}</td>
          <td>${escapeHtml(row.satuan_kerja)}</td>
          <td>${escapeHtml(row.pengadaan)}</td>
          <td>${escapeHtml(row.metode)}</td>
          <td>${escapeHtml(row.waktu_pemilihan_label)}</td>
          <td class="right">${formatMoney(row.pagu)}</td>
          <td class="right">${formatMoney(row.nilai_kontrak)}</td>
          <td class="right">${formatMoney(row.realisasi_keuangan)}</td>
          <td class="right">${formatPercent(row.persentase)}</td>
          <td>${row.orbita_label ? `<span class="badge orbita-monitor-tag">ORBITA - ${escapeHtml(row.orbita_label)}</span>` : buildStatusBadge(row.status)}</td>
          <td>${buildProgresBadge(row.progres)}</td>
          <td>${buildJadwalBadge(row.posisi_jadwal)}</td>
          <td>${warningCell(row.warning)}</td>
          <td><button class="detail-btn" onclick="openDetailModal('${escapeHtml(row.kode_rup)}')">Detail</button></td>`;
        tbody.appendChild(tr);
      });
    }

    function applySort(rows) {
      return [...rows].sort((a, b) => {
        if (sortMode === 'pagu') {
          const pa = Number(a.pagu) || 0;
          const pb = Number(b.pagu) || 0;
          if (pa !== pb) return sortPaguDesc ? pb - pa : pa - pb;
        } else {
          const wa = Number(a.waktu_pemilihan_order) || 0;
          const wb = Number(b.waktu_pemilihan_order) || 0;
          if (wa !== wb) return sortWaktuAsc ? wa - wb : wb - wa;
        }
        // Tie-break supaya urutan tetap stabil saat pagu atau bulan sama.
        return String(a.kode_rup || '').localeCompare(String(b.kode_rup || ''), 'id', { numeric: true });
      });
    }

    function updateSortLabels() {
      const waktuActive = sortMode === 'waktu';
      setText('sortWaktuLabel', waktuActive ? (sortWaktuAsc ? 'Terlama → Terbaru' : 'Terbaru → Terlama') : 'Terlama / Terbaru');
      setText('sortWaktuArrow', waktuActive ? (sortWaktuAsc ? '↑' : '↓') : '↕');
      setText('sortPaguArrow', !waktuActive ? (sortPaguDesc ? '↓' : '↑') : '↕');
      const waktuHeader = qs('sortWaktuHeader');
      const paguHeader = qs('sortPaguHeader');
      if (waktuHeader) waktuHeader.setAttribute('aria-sort', waktuActive ? (sortWaktuAsc ? 'ascending' : 'descending') : 'none');
      if (paguHeader) paguHeader.setAttribute('aria-sort', waktuActive ? 'none' : (sortPaguDesc ? 'descending' : 'ascending'));
    }

    function sortVisibleRows() {
      // Data sudah di memori: klik kolom cukup urutkan, tidak fetch atau tampilkan loader.
      filteredRows = applySort(filteredRows);
      currentPage = 1;
      updateSortLabels();
      updateTableOnly();
    }

    function renderPagination(totalRows) {
      const wrap = qs('pagination');
      const info = qs('paginationInfo');
      if (!wrap || !info) return;

      wrap.innerHTML = '';

      const size = 10;
      const totalPages = Math.max(1, Math.ceil(totalRows / size));

      const start = totalRows === 0 ? 0 : ((currentPage - 1) * size) + 1;
      const end = Math.min(currentPage * size, totalRows);

      info.innerText = `${start}-${end} dari ${totalRows} data • Page ${currentPage} / ${totalPages}`;

      const prevBtn = document.createElement('button');
      prevBtn.className = 'page-btn';
      prevBtn.textContent = 'Prev';
      prevBtn.disabled = currentPage === 1;
      prevBtn.onclick = function () {
        if (currentPage > 1) {
          currentPage--;
          updateTableOnly();
        }
      };
      wrap.appendChild(prevBtn);

      let startPage = Math.max(1, currentPage - 2);
      let endPage = Math.min(totalPages, currentPage + 2);

      if (currentPage <= 3) endPage = Math.min(totalPages, 5);
      if (currentPage >= totalPages - 2) startPage = Math.max(1, totalPages - 4);

      for (let i = startPage; i <= endPage; i++) {
        const btn = document.createElement('button');
        btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
        btn.textContent = i;
        btn.onclick = function () {
          currentPage = i;
          updateTableOnly();
        };
        wrap.appendChild(btn);
      }

      const nextBtn = document.createElement('button');
      nextBtn.className = 'page-btn';
      nextBtn.textContent = 'Next';
      nextBtn.disabled = currentPage === totalPages;
      nextBtn.onclick = function () {
        if (currentPage < totalPages) {
          currentPage++;
          updateTableOnly();
        }
      };
      wrap.appendChild(nextBtn);
    }

    function updateTableOnly() {
      const size = 10;
      const totalPages = Math.max(1, Math.ceil(filteredRows.length / size));
      if (currentPage > totalPages) currentPage = totalPages;

      const startIndex = (currentPage - 1) * size;
      const endIndex = startIndex + size;
      const rowsToRender = filteredRows.slice(startIndex, endIndex);

      renderRows(rowsToRender);
      renderPagination(filteredRows.length);
      setText('monitoringStatus', `${rowsToRender.length} data tampil.`);
    }

    function runMonitoringFast(syncSubKegiatan = false) {
      if (moduleDestroyed) return;

      if (syncSubKegiatan) updateSubKegiatanOptions(false);

      const token = ++filterApplyToken;
      showMonitoringLoader('Menerapkan filter...');
      setText('monitoringStatus', 'Menerapkan filter...');

      // Filter berjalan dari data yang sudah ada di memori, tanpa request ulang Google Sheet.
      // Dua frame memberi kesempatan loader tampil langsung tanpa menahan proses.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (moduleDestroyed || token !== filterApplyToken) return;
          runMonitoring();
          hideMonitoringLoader();
        });
      });
    }

    function toggleSortWaktu() {
      if (sortMode === 'waktu') sortWaktuAsc = !sortWaktuAsc;
      else sortMode = 'waktu';
      sortVisibleRows();
    }

    function toggleSortPagu() {
      if (sortMode === 'pagu') sortPaguDesc = !sortPaguDesc;
      else {
        sortMode = 'pagu';
        sortPaguDesc = true; // Klik pertama: pagu terbesar dulu.
      }
      sortVisibleRows();
    }

    function runMonitoring() {
      const satker = normalizeSatker(qs('filter_satker')?.value);
      const pengadaan = qs('filter_pengadaan')?.value || '';
      const metode = qs('filter_metode')?.value || '';
      const jenis = qs('filter_jenis')?.value || '';
      const subKegiatan = qs('filter_sub_kegiatan')?.value || '';
      const status = qs('filter_status')?.value || '';
      const progres = qs('filter_progres')?.value || '';
      const posisiJadwal = qs('filter_posisi_jadwal')?.value || '';
      const waktuPemilihan = qs('filter_waktu_pemilihan')?.value || '';
      const filterWarning = qs('filter_warning')?.value || '';
      const filterKecocokan = qs('filter_kecocokan_rup')?.value || '';
      const keyword = (qs('filter_koderup')?.value || '').trim().toLowerCase();

      currentPage = 1;

      filteredRows = allRows.filter(row => {
        if (satker && !normalizeSatker(row.satuan_kerja).includes(satker)) return false;
        if (pengadaan && row.pengadaan !== pengadaan) return false;
        if (metode && row.metode !== metode) return false;
        if (jenis && row.jenis !== jenis) return false;
        if (subKegiatan && row.sub_kegiatan !== subKegiatan) return false;
        if (status && row.status !== status) return false;
        if (progres && row.progres !== progres) return false;
        if (posisiJadwal && row.posisi_jadwal !== posisiJadwal) return false;
        if (waktuPemilihan && row.waktu_pemilihan_label !== waktuPemilihan) return false;

        if (filterKecocokan && row.kecocokan_rup !== filterKecocokan) return false;
        if (filterWarning === 'OK' && row.warning !== 'OK') return false;
        if (filterWarning === 'PERLU' && row.warning === 'OK') return false;

        if (keyword) {
          const haystack = [
            row.kode_rup,
            row.kode_rup_realisasi,
            row.kode_rup_terkait,
            row.nama_paket,
            row.satuan_kerja,
            row.program,
            row.kegiatan,
            row.sub_kegiatan,
            row.pengadaan,
            row.metode
          ].join(' ').toLowerCase();

          if (!haystack.includes(keyword)) return false;
        }

        return true;
      });

      filteredRows = applySort(filteredRows);
      updateSortLabels();
      renderSummary(filteredRows);
      updateTableOnly();
    }

    function resetMonitoring() {
      closeSatkerChoices();
      if (satkerDebounceTimer) clearTimeout(satkerDebounceTimer);
      satkerDebounceTimer = null;
      const ids = [
        'filter_satker',
        'filter_pengadaan',
        'filter_metode',
        'filter_jenis',
        'filter_sub_kegiatan',
        'filter_status',
        'filter_progres',
        'filter_posisi_jadwal',
        'filter_waktu_pemilihan',
        'filter_warning',
        'filter_kecocokan_rup',
        'filter_koderup'
      ];

      ids.forEach(id => {
        const el = qs(id);
        if (el) el.value = '';
      });

      updateSubKegiatanOptions(false);
      sortMode = 'waktu';
      sortWaktuAsc = true;
      sortPaguDesc = true;
      updateSortLabels();
      runMonitoringFast(false);
    }


    function getReadableHistoryKodeRup(rows, currentKodeRup) {
      const current = String(currentKodeRup || '').trim();

      const histories = (rows || []).map(item => {
        const label = String(item.history_label || '').trim();
        if (label) return label;

        const hist = String(item.history_kode_rup || item.kode_rup_raw || '').trim();
        if (hist && hist.includes(';')) {
          return hist.split(';').map(v => v.trim()).filter(Boolean).join(' → ');
        }

        if (hist && current && hist !== current) {
          return hist + ' → ' + current;
        }

        return '';
      }).filter(Boolean);

      const unique = [...new Set(histories)];
      return unique.length ? unique.join(' | ') : '-';
    }


    function normalizeHistoryText(value, separator) {
      const raw = String(value || '').trim();
      if (!raw || raw === '-') return '-';

      const parts = raw
        .split(/[;|,]+/)
        .map(v => v.trim())
        .filter(Boolean);

      if (parts.length <= 1) return raw;

      return [...new Set(parts)].join(separator || ' + ');
    }

    function getHistoryFromMatchedRows(rows) {
      const found = (rows || []).find(item => {
        const h = String(item.history_kode_rup || '').trim();
        return h && h !== '-';
      });

      if (!found) return '-';

      const isGabungan = String(found.jenis_mapping || '').toLowerCase().includes('gabungan') ||
        String(found.metode || '').toLowerCase().includes('pengadaan langsung');

      return normalizeHistoryText(found.history_kode_rup, isGabungan ? ' + ' : ' → ');
    }

    function openDetailModal(kodeRup) {
      const row = allRows.find(r => String(r.kode_rup) === String(kodeRup));
      if (!row) return;
      const detailRows = (groupedRealByKode[kodeRup] && groupedRealByKode[kodeRup].rows) ? groupedRealByKode[kodeRup].rows : [];
      const ds = row.detail_summary || {};

      setText('detailTitle', 'Detail Kode RUP ' + row.kode_rup);
      setText('detailKodeRup', row.kode_rup);
      setText('detailHistoryKodeRup', row.history_display || '-');
      setText('detailKecocokanRup', row.kecocokan_rup || '-');
      setText('detailAsalRup', row.kode_rup_realisasi || '-');
      setText('detailTindakLanjutRup', row.tindak_lanjut_rup || 'Tidak ada penyesuaian kode RUP yang perlu diperiksa.');
      setText('detailNamaPaket', row.nama_paket);
      setText('detailSatker', row.satuan_kerja);
      setText('detailProgram', row.program);
      setText('detailKegiatan', row.kegiatan);
      setText('detailSubKegiatan', row.sub_kegiatan);
      setText('detailPengadaan', row.pengadaan);
      setText('detailMetode', row.metode);
      setText('detailJenis', row.jenis);
      setText('detailWaktu', row.waktu_pemilihan_label);
      setText('detailStatus', row.orbita_label ? 'ORBITA - ' + row.orbita_label : row.status);
      setText('detailProgres', row.progres);
      setText('detailPosisiJadwal', row.posisi_jadwal);
      setText('detailPaguVsRealisasi', `${formatMoney(row.pagu)} / ${formatMoney(row.nilai_kontrak)} / ${formatMoney(row.realisasi_keuangan)} (${formatPercent(row.persentase)})`);
      setText('detailRecall', String(row.recall_paket));
      setText('detailSisaPagu', formatMoney(row.sisa_pagu));
      setText('detailRingkasanPaket', row.toko_daring_applied
        ? `${ds.ringkasanPaket || 'Realisasi tersedia'} • ${Number(row.toko_daring_order_count || 0).toLocaleString('id-ID')} pesanan Toko Daring / ${Number(row.toko_daring_line_count || 0).toLocaleString('id-ID')} rincian`
        : (ds.ringkasanPaket || 'Belum ada paket realisasi'));
      setText('detailWarning', row.warning || 'OK');
      setText('detailTindakLanjut', (row.history_display && row.history_display !== '-' ? 'Gabungan / History Kode RUP: ' + row.history_display + '\n' : '') + (row.tindak_lanjut || 'Tidak ada catatan tambahan.'));

      const paymentSummary = qs('detailPaymentSummary');
      const paymentBody = qs('detailPaymentBody');
      const paymentHead = qs('detailPaymentHead');
      if (paymentSummary && paymentBody) {
        paymentBody.innerHTML = '';

        if (row.financial_mode === 'tokodaring') {
          const tokoRows = Array.isArray(row.toko_daring_rows) ? row.toko_daring_rows : [];
          if (paymentHead) paymentHead.innerHTML = '<th>No.</th><th>PO ID</th><th>No. PO</th><th>Penyedia</th><th>Rincian Belanja</th><th>Nilai</th>';
          paymentSummary.innerText = `${tokoRows.length} pesanan • ${Number(row.toko_daring_line_count || 0).toLocaleString('id-ID')} rincian belanja • Total ${formatMoney(row.realisasi_keuangan)}`;

          if (!tokoRows.length) {
            paymentBody.innerHTML = '<tr><td colspan="6">Belum ada data Toko Daring untuk Kode RUP ini.</td></tr>';
          } else {
            tokoRows.forEach((item, index) => {
              const noteParts = [item.item_summary, item.notes].filter(Boolean);
              const tr = document.createElement('tr');
              tr.innerHTML = `<td class="center">${index + 1}</td><td>${escapeHtml(item.po_id || '-')}</td><td>${escapeHtml(item.purchase_order_no || '-')}</td><td>${escapeHtml(item.seller_name || '-')}</td><td>${escapeHtml(noteParts.join(' • ') || '-')}</td><td class="right bold">${formatMoney(item.realisasi)}</td>`;
              paymentBody.appendChild(tr);
            });
          }
        } else if (row.financial_mode === 'pembayaran') {
          const paymentRows = Array.isArray(row.payment_rows) ? row.payment_rows : [];
          if (paymentHead) paymentHead.innerHTML = '<th>No.</th><th>Kode Paket</th><th>No. BAP/BAST</th><th>Tanggal BAP/BAST</th><th>Cara Pembayaran</th><th>Besar Pembayaran</th>';
          paymentSummary.innerText = `${paymentRows.length} kali pembayaran • Total ${formatMoney(row.realisasi_keuangan)}`;
          if (!paymentRows.length) {
            paymentBody.innerHTML = '<tr><td colspan="6">Belum ada realisasi keuangan pada CMBNTNONT_BAST.</td></tr>';
          } else {
            paymentRows.forEach((item, index) => {
              const tr = document.createElement('tr');
              tr.innerHTML = `<td class="center">${index + 1}</td><td>${escapeHtml(item.kode_paket || '-')}</td><td>${escapeHtml(item.no_bast || '-')}</td><td>${escapeHtml(formatPaymentDate(item.tgl_bapbast))}</td><td>${escapeHtml(item.cara_pembayaran || '-')}</td><td class="right bold">${formatMoney(item.besar_pembayaran)}</td>`;
              paymentBody.appendChild(tr);
            });
          }
        } else {
          if (paymentHead) paymentHead.innerHTML = '<th>No.</th><th>Kode Paket</th><th>No. BAST</th><th>Tanggal BAP/BAST</th><th>Cara Pembayaran</th><th>Besar Pembayaran</th>';
          paymentSummary.innerText = `Mengikuti Nilai Kontrak • ${formatMoney(row.realisasi_keuangan)}`;
          paymentBody.innerHTML = '<tr><td colspan="6">Realisasi Keuangan mengikuti Nilai Kontrak untuk E-Purchasing/Pencatatan Non Tender.</td></tr>';
        }
      }

      const tbody = qs('detailBody');
      const empty = qs('detailEmpty');
      if (!tbody || !empty) return;
      tbody.innerHTML = '';
      if (!detailRows.length) {
        empty.style.display = 'block';
        tbody.innerHTML = '<tr><td colspan="9">Belum ada data realisasi.</td></tr>';
      } else {
        empty.style.display = 'none';
        detailRows.forEach((item, index) => {
          const tr = document.createElement('tr');
          const packageCode = readPackageCode(item);
          tr.innerHTML = `
            <td class="rup-package-code-cell"><span class="rup-package-code${packageCode ? '' : ' rup-package-code--missing'}" data-package-detail-index="${index}" title="${escapeHtml(packageCode || 'Kode paket sedang diperiksa')}">${escapeHtml(packageCode || 'Memeriksa kode paket…')}</span>${item.history_label ? `<div class="history-rup-line">${item.is_gabungan_rup ? 'Gabungan RUP' : 'History RUP'}: ${escapeHtml(item.history_label)}</div>` : ''}${(!item.history_label && item.history_kode_rup && String(item.history_kode_rup).includes(';')) ? `<div class="history-rup-line">History RUP: ${escapeHtml(String(item.history_kode_rup).replace(/;/g, ' → '))}</div>` : ''}</td>
            <td>${escapeHtml(item.nama_paket)}</td><td>${escapeHtml(item.nama_penyedia)}</td><td>${escapeHtml(item.satuan_kerja)}</td><td>${escapeHtml(item.metode)}</td><td>${escapeHtml(item.status_paket)}</td><td>${escapeHtml(item.sumber_transaksi)}</td><td>${escapeHtml(item.bast || '-')}</td>
            <td class="right">${formatMoney(item.nilai)}${item.is_gabungan_rup ? `<div class="history-rup-line">Nilai paket gabungan</div>` : ''}</td>`;
          tbody.appendChild(tr);
        });
      }
      const modal = qs('detailModal');
      if (modal) modal.classList.add('show');
      if (detailRows.some(item => !readPackageCode(item))) {
        const currentToken = ++detailCodeRequestToken;
        // Hanya jika kode ada yang kosong; tidak menambah beban loading depan.
        // Sumber pembanding adalah REALISASI asli, bukan tebakan kode RUP.
        if (!detailCodeSourcePromise) {
          detailCodeSourcePromise = fetchSheet('REALISASI', CONFIG.HISTORY_SHEET_ID)
            .then(rows => normalizeRows(rows))
            .catch(error => { detailCodeSourcePromise = null; throw error; });
        }
        void detailCodeSourcePromise.then(sourceRows => {
          if (moduleDestroyed || currentToken !== detailCodeRequestToken) return;
          if (!modal?.classList.contains('show')) return;
          if (String(qs('detailKodeRup')?.textContent || '').trim() !== String(kodeRup).trim()) return;
          const codes = matchMissingPackageCodes(detailRows, sourceRows);
          codes.forEach((code, index) => {
            const cell = tbody.querySelector('[data-package-detail-index="' + index + '"]');
            if (!cell || readPackageCode(detailRows[index])) return;
            if (code) {
              // Koreksi di memori saja. Tidak mengubah nilai kontrak, realisasi,
              // riwayat RUP, atau Spreadsheet sumber.
              detailRows[index].kode_paket = code;
              cell.textContent = code;
              cell.title = code;
              cell.classList.remove('rup-package-code--missing');
            } else {
              cell.textContent = 'Perlu cek sumber';
              cell.title = 'Tidak ditemukan satu Kode Paket yang cocok persis berdasarkan RUP, Satker, tahun, nama paket, penyedia dan nilai.';
            }
          });
        }).catch(error => {
          if (moduleDestroyed || currentToken !== detailCodeRequestToken) return;
          console.warn('Kode Paket belum bisa dicocokkan dari REALISASI asli:', error);
          tbody.querySelectorAll('.rup-package-code--missing').forEach(cell => {
            cell.textContent = 'Belum terbaca';
            cell.title = 'Sumber REALISASI belum merespons. Tidak ada Kode Paket yang ditebak.';
          });
        });
      }
    }

    function closeDetailModal() {
      detailCodeRequestToken++;
      const modal = qs('detailModal');
      if (modal) modal.classList.remove('show');
    }

    function handleModalBackdrop(event) {
      if (event.target && event.target.id === 'detailModal') {
        closeDetailModal();
      }
    }

    // Excel dibuat ringkas: lembar utama untuk laporan, lembar kedua hanya paket yang perlu ditindaklanjuti.
    // Nilai keuangan tetap angka Excel agar bisa dijumlah / diurutkan OPD.
    function shortExportAction(row) {
      if (row.kecocokan_rup === 'Perlu Penyesuaian') {
        return `Cek RUP realisasi ${row.kode_rup_realisasi || '-'}, sesuaikan dengan ${row.kode_rup}`;
      }
      if (row.kecocokan_rup === 'Perlu Verifikasi') {
        return 'Cek hubungan kode RUP dan paket realisasi sebelum mengakui nilainya';
      }
      return row.tindak_lanjut || '-';
    }

    function buildExportRows() {
      return filteredRows.map((row, index) => ({
        'No': index + 1,
        'Kode RUP': row.kode_rup,
        'Nama Paket': row.nama_paket,
        'Satuan Kerja': row.satuan_kerja,
        'Program': row.program || '-',
        'Kegiatan': row.kegiatan || '-',
        'Sub Kegiatan': row.sub_kegiatan || '-',
        'Metode Pengadaan': row.metode,
        'Waktu Pemilihan': row.waktu_pemilihan_label,
        'Pagu RUP (Rp)': Number(row.pagu || 0),
        'Nilai Kontrak (Rp)': Number(row.nilai_kontrak || 0),
        'Realisasi Keuangan (Rp)': Number(row.realisasi_keuangan || 0),
        'Realisasi (%)': Number(row.persentase || 0),
        'Status Paket': row.orbita_label ? 'ORBITA - ' + row.orbita_label : row.status,
        'Kesesuaian Kode RUP': row.kecocokan_rup,
        'Kode RUP Realisasi': row.kecocokan_rup === 'Belum Ada Realisasi' ? '-' : (row.kode_rup_realisasi || row.kode_rup),
        'Tindak Lanjut': shortExportAction(row)
      }));
    }

    function buildExportActionRows() {
      return filteredRows
        .filter(row => row.kecocokan_rup === 'Perlu Penyesuaian' || row.kecocokan_rup === 'Perlu Verifikasi')
        .map((row, index) => ({
          'No': index + 1,
          'Satuan Kerja': row.satuan_kerja,
          'Nama Paket': row.nama_paket,
          'Program': row.program || '-',
          'Kegiatan': row.kegiatan || '-',
          'Sub Kegiatan': row.sub_kegiatan || '-',
          'Kode RUP Perencanaan': row.kode_rup,
          'Kode RUP Realisasi': row.kode_rup_realisasi || '-',
          'Kondisi': row.kecocokan_rup === 'Perlu Penyesuaian' ? 'Perlu Sesuaikan RUP' : 'Perlu Cek Riwayat',
          'Yang Perlu Dilakukan': row.tindak_lanjut_rup || '-',
          'Riwayat Kode RUP': row.riwayat_kode_rup || '-',
          'Nilai Kontrak (Rp)': Number(row.nilai_kontrak || 0)
        }));
    }

    function configureExportSheet(sheet, widths, numericColumns) {
      sheet['!cols'] = widths.map(wch => ({ wch }));
      const used = XLSX.utils.decode_range(sheet['!ref'] || 'A1:A1');
      sheet['!autofilter'] = { ref: XLSX.utils.encode_range({s: {r: 0, c: 0}, e: {r: used.e.r, c: used.e.c}}) };
      // Hindari mengukur ribuan sel hanya untuk lebar kolom; pakai lebar yang sudah diketahui.
      for (let row = 1; row <= used.e.r; row++) {
        numericColumns.forEach(col => {
          const cell = sheet[XLSX.utils.encode_cell({r: row, c: col})];
          if (cell && cell.t === 'n') cell.z = '#,##0';
        });
      }
    }

    async function exportMonitoringExcel() {
      try {
        const rows = buildExportRows();
        if (!rows.length) {
          alert('Tidak ada data untuk diekspor.');
          return;
        }

        setText('monitoringStatus', 'Menyiapkan file Excel...');
        await ensureXlsxLoaded();
        if (moduleDestroyed) return;

        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(rows);
        configureExportSheet(worksheet,
          [6, 16, 44, 32, 36, 44, 44, 21, 18, 21, 21, 24, 15, 23, 23, 19, 56],
          [9, 10, 11]);
        // Nilai persentase disimpan sebagai 75,50 bukan 0,7550; format tampil sesuai data dashboard.
        for (let row = 1; row <= rows.length; row++) {
          const cell = worksheet[`M${row + 1}`];
          if (cell && cell.t === 'n') cell.z = '0.00"%"';
        }
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Monitoring');

        const actionRows = buildExportActionRows();
        if (actionRows.length) {
          const actionSheet = XLSX.utils.json_to_sheet(actionRows);
          configureExportSheet(actionSheet,
            [6, 30, 44, 36, 44, 44, 22, 22, 25, 64, 54, 23], [11]);
          XLSX.utils.book_append_sheet(workbook, actionSheet, 'Tindak Lanjut OPD');
        }

        const now = new Date();
        const stamp = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('');
        XLSX.writeFile(workbook, `monitoring-perencanaan-${stamp}.xlsx`);
        setText('monitoringStatus', `${rows.length} data berhasil diekspor ke Excel${actionRows.length ? ` • ${actionRows.length} perlu tindak lanjut` : ''}.`);
      } catch (err) {
        console.error(err);
        alert('Gagal ekspor Excel: ' + (err.message || String(err)));
        setText('monitoringStatus', 'Gagal ekspor Excel.');
      }
    }

    async function loadMonitoringData() {
      try {
        showMonitoringLoader('Mengambil data dari Google Sheet...');
        setText('monitoringStatus', 'Memuat data dari Google Sheet...');
        const [perencanaanRows, realisasiRows, pembayaranRows, tokoDaringRows, historyRows] = await Promise.all([
          fetchSheet(CONFIG.SHEETS.perencanaan),
          fetchRealisasiSheet(),
          fetchSheet(CONFIG.SHEETS.pembayaran),
          fetchTokoDaringSheet(),
          fetchHistoryRup()
        ]);
        if (moduleDestroyed) return;
        allRows = applyOrbitaOverlayV2909(buildMonitoringData(perencanaanRows, realisasiRows, pembayaranRows, tokoDaringRows, historyRows));
        renderHistorySource();
        buildFilterOptions(allRows);
        updateSortLabels();
        runMonitoring();
        hideMonitoringLoader();
        // Tidak menghambat loading utama; 1 request JSONP baca-saja setelah tabel tampil.
        loadOrbitaOverlayV2909();

        if (historyFromSnapshot) {
          // Tidak mengambil ulang Perencanaan, Realisasi, BAST, atau Toko Daring.
          // Hanya perubahan relasi RUP yang menyebabkan pencocokan ulang dari data di memori.
          void fetchLiveHistoryRup().then(liveRows => {
            if (moduleDestroyed) return;
            if (liveRows && historyFingerprint(liveRows) !== historyFingerprint(historyRows)) {
              allRows = applyOrbitaOverlayV2909(buildMonitoringData(perencanaanRows, realisasiRows, pembayaranRows, tokoDaringRows, liveRows));
              runMonitoring();
            }
            renderHistorySource();
          });
        }
      } catch (err) {
        console.error(err);
        hideMonitoringLoader();
        setText('monitoringStatus', 'Gagal memuat data monitoring: ' + (err.message || String(err)));
      }
    }

    function bindMonitoringEvents() {
      on(qs('btnSortWaktu'), 'click', toggleSortWaktu);
      on(qs('btnRunMonitoring'), 'click', () => runMonitoringFast(false));
      on(qs('btnResetMonitoring'), 'click', resetMonitoring);
      on(qs('btnExportMonitoring'), 'click', exportMonitoringExcel);
      on(qs('detailModal'), 'click', handleModalBackdrop);

      // Dropdown Satuan Kerja mengikuti tampilan filter biasa, dengan pencarian ketik.
      // Tidak menggunakan datalist bawaan Chrome yang gelap dan melebar.
      const satkerInput = qs('filter_satker');
      const satkerList = qs('filter_satker_options');
      const satkerToggle = qs('filter_satker_toggle');
      const satkerWrap = satkerInput?.closest('.satker-combobox');
      const commitSatker = () => {
        if (satkerDebounceTimer) clearTimeout(satkerDebounceTimer);
        satkerDebounceTimer = null;
        updateSubKegiatanOptions(false);
        runMonitoring();
      };
      const chooseSatker = value => {
        if (!satkerInput) return;
        satkerInput.value = value;
        satkerInput.focus({preventScroll: true});
        closeSatkerChoices();
        commitSatker();
      };
      on(satkerInput, 'focus', () => {
        if (satkerList?.hidden) openSatkerChoices(true);
      });
      on(satkerInput, 'input', () => {
        openSatkerChoices(false);
        if (satkerDebounceTimer) clearTimeout(satkerDebounceTimer);
        satkerDebounceTimer = setTimeout(() => {
          satkerDebounceTimer = null;
          if (!moduleDestroyed) commitSatker();
        }, 160);
      });
      on(satkerInput, 'change', commitSatker);
      on(satkerInput, 'keydown', event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          if (satkerList?.hidden) openSatkerChoices(true);
          setActiveSatkerChoice(satkerActiveIndex < 0
            ? (event.key === 'ArrowDown' ? 0 : satkerVisibleNames.length - 1)
            : satkerActiveIndex + (event.key === 'ArrowDown' ? 1 : -1));
        } else if (event.key === 'Enter' && satkerList && !satkerList.hidden && satkerActiveIndex >= 0) {
          event.preventDefault();
          chooseSatker(satkerVisibleNames[satkerActiveIndex]);
        } else if (event.key === 'Escape' || event.key === 'Tab') {
          closeSatkerChoices();
        }
      });
      on(satkerToggle, 'click', () => {
        if (!satkerInput || !satkerList) return;
        if (satkerList.hidden) {
          openSatkerChoices(true);
          satkerInput.focus({preventScroll: true});
        } else {
          closeSatkerChoices();
        }
      });
      on(satkerList, 'click', event => {
        const option = event.target.closest('[data-satker-value]');
        if (option && satkerList.contains(option)) chooseSatker(option.dataset.satkerValue);
      });
      on(document, 'pointerdown', event => {
        if (satkerWrap && !satkerWrap.contains(event.target)) closeSatkerChoices();
      });
      [
        'filter_pengadaan',
        'filter_metode',
        'filter_status',
        'filter_progres',
        'filter_posisi_jadwal',
        'filter_waktu_pemilihan',
        'filter_jenis',
        'filter_sub_kegiatan',
        'filter_warning',
        'filter_kecocokan_rup'
      ].forEach(id => on(qs(id), 'change', () => runMonitoringFast(false)));

      // Pencarian teks tetap otomatis, diberi debounce pendek agar ringan saat mengetik cepat.
      on(qs('filter_koderup'), 'input', () => {
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => runMonitoringFast(false), 160);
      });
    }

    // Dipakai Dashboard Paket Warning. Jalankan mesin data yang SAMA dengan
    // Monitoring Realisasi, tetapi tanpa memasang UI, modal, atau event modul.
    // Request dimulai SETELAH dashboard dan ITKP siap, bukan saat boot awal.
    if (dashboardOnly) {
      return ensurePapaLoaded().then(async () => {
        const [perencanaan, realisasi, pembayaran, tokoDaring, history] = await Promise.all([
          fetchSheet(CONFIG.SHEETS.perencanaan),
          fetchRealisasiSheet(),
          fetchSheet(CONFIG.SHEETS.pembayaran),
          fetchTokoDaringSheet(),
          fetchHistoryRup()
        ]);
        const rows = buildMonitoringData(perencanaan, realisasi, pembayaran, tokoDaring, history);
        // Pembaruan HISTORYRUP memproses ulang sumber yang sudah di memori,
        // tidak meminta ulang realisasi, perencanaan, BAST atau toko daring.
        if (historyFromSnapshot) {
          void fetchLiveHistoryRup().then(live => {
            if (live && historyFingerprint(live) !== historyFingerprint(history)) {
              const updatedRows = buildMonitoringData(perencanaan, realisasi, pembayaran, tokoDaring, live);
              if (typeof onDashboardUpdate === 'function') onDashboardUpdate(updatedRows);
            }
          }).catch(error => console.warn('HISTORYRUP Dashboard:', error));
        }
        return rows;
      });
    }

    window.runMonitoring = runMonitoring;
    window.runMonitoringFast = runMonitoringFast;
    window.toggleSortWaktu = toggleSortWaktu;
    window.toggleSortPagu = toggleSortPagu;
    window.resetMonitoring = resetMonitoring;
    window.openDetailModal = openDetailModal;
    window.closeDetailModal = closeDetailModal;
    window.handleModalBackdrop = handleModalBackdrop;
    window.exportMonitoringExcel = exportMonitoringExcel;

    bindMonitoringEvents();

    ensurePapaLoaded()
      .then(() => {
        if (!moduleDestroyed) {
          loadMonitoringData();

    // Fallback agar loader tidak nyangkut kalau koneksi/CDN Google Sheet lambat.
    setTimeout(() => {
      hideMonitoringLoader();
    }, 12000);
        }
      })
      .catch((err) => {
        console.error(err);
        setText('monitoringStatus', 'Gagal memuat library PapaParse: ' + (err.message || String(err)));
      });

    return function destroy() {
      closeSatkerChoices();
      moduleDestroyed = true;
      filterApplyToken++;
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      if (satkerDebounceTimer) clearTimeout(satkerDebounceTimer);
      hideMonitoringLoader();

      cleanupListeners.forEach(off => {
        try {
          off();
        } catch (err) {
          console.warn('Gagal melepas listener monitoring:', err);
        }
      });

      cleanupListeners.length = 0;

      if (window.runMonitoring === runMonitoring) window.runMonitoring = undefined;
      if (window.runMonitoringFast === runMonitoringFast) window.runMonitoringFast = undefined;
      if (window.toggleSortWaktu === toggleSortWaktu) window.toggleSortWaktu = undefined;
      if (window.toggleSortPagu === toggleSortPagu) window.toggleSortPagu = undefined;
      if (window.resetMonitoring === resetMonitoring) window.resetMonitoring = undefined;
      if (window.openDetailModal === openDetailModal) window.openDetailModal = undefined;
      if (window.closeDetailModal === closeDetailModal) window.closeDetailModal = undefined;
      if (window.handleModalBackdrop === handleModalBackdrop) window.handleModalBackdrop = undefined;
      if (window.exportMonitoringExcel === exportMonitoringExcel) window.exportMonitoringExcel = undefined;
    };
  };

  // Jembatan baca-saja untuk Dashboard, tidak mengubah inisialisasi submenu.
  // Jangan mengubah initializer modul lain ketika file dipanggil di belakang
  // layar oleh Dashboard. Loader route tetap menggunakan window.__moduleInit.
  if (document.currentScript?.dataset?.dashboardMonitoringEngine !== 'true') {
    window.__moduleInit = initMonitoringEngine;
  }
  window.SippbjMonitoringWarningService = function ({ onUpdate, force = false } = {}) {
    return initMonitoringEngine({
      dashboardOnly: true,
      onDashboardUpdate: onUpdate,
      forceDashboardData: force
    });
  };
})();
