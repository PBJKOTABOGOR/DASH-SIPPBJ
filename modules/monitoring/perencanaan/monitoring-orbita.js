/* DASH-SIPPBJ - sumber status pemilihan ORBITA, baca-saja.
 * Nilai kontrak/realisasi dari sumber utama tidak pernah ditimpa.
 */
(function (root) {
  'use strict';
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxZ-eJD8Ya4BTcWmQ0sTfpkUDw_X5--OSjIq0Ue4TA2qLTEdybpyFd9edF3bZRO5NvXig/exec';
  const CALLBACK = '__orbitaDashMonitoringV1';
  const SOURCE = 'ORBITA_MONITOR_V1';
  const VALID_STAGES = Object.freeze({
    DIAJUKAN: 'Menunggu Disposisi UKPBJ',
    MENUNGGU_DISPOSISI: 'Menunggu Disposisi UKPBJ',
    DITUGASKAN_POKJA: 'Ditugaskan ke Pokja',
    REVIU_POKJA: 'Kaji Ulang Pokja',
    REVIU_ULANG: 'Kaji Ulang Pokja',
    PERLU_PERBAIKAN_PPK: 'Menunggu Perbaikan PPK',
    PERLU_DETAIL_PPK: 'Menunggu Detail PPK',
    SIAP_PROSES_INAPROC: 'Menunggu Proses INAPROC',
    PROSES_INAPROC: 'Proses INAPROC (ORBITA)'
  });
  const normalize = value => String(value == null ? '' : value).normalize('NFKC').replace(/\s+/g, ' ').trim().toUpperCase();
  const rup = value => String(value == null ? '' : value).trim().replace(/\.0+$/, '');
  const key = (year, code, opd) => [String(year || '').trim(), rup(code), normalize(opd)].join('|');
  let snapshot = null;
  let until = 0;
  let inflight = null;

  function validRecord(r) {
    const id = String(r?.request_id || '');
    const year = String(r?.year || '').trim();
    const code = rup(r?.kode_rup);
    const status = String(r?.status || '');
    return /^P-[A-Za-z0-9-]{4,70}$/.test(id) && /^\d{4}$/.test(year) && /^\d{5,15}$/.test(code) &&
      normalize(r?.opd) && Object.prototype.hasOwnProperty.call(VALID_STAGES, status);
  }
  function buildMap(feed) {
    if (!feed || feed.schema !== SOURCE || !Array.isArray(feed.items)) return null;
    const map = new Map();
    feed.items.slice(0, 10000).forEach(item => {
      if (!validRecord(item)) return;
      const k = key(item.year, item.kode_rup, item.opd);
      const old = map.get(k);
      const updated = Date.parse(item.updated_at || 0) || 0;
      if (!old || updated >= old.updated) map.set(k, { status: item.status, requestId: item.request_id, updated });
    });
    return map;
  }
  function apply(rows) {
    if (!snapshot || !Array.isArray(rows)) return rows;
    return rows.map(row => {
      // Bila data transaksi real sudah ada, status ORBITA tidak ditempelkan.
      if (row.status !== 'Belum Berjalan' || Number(row.recall_paket || 0) !== 0 ||
          Number(row.nilai_kontrak || 0) !== 0 || Number(row.realisasi_keuangan || 0) !== 0 ||
          Number(row.detail_summary?.onProcess || 0) !== 0 ||
          !/e[\s-]?purchasing/i.test(String(row.metode || ''))) return row;
      const item = snapshot.get(key(row.tahun_anggaran, row.kode_rup, row.satuan_kerja));
      if (!item) return row;
      const label = VALID_STAGES[item.status];
      if (!label) return row;
      const intro = 'Proses pemilihan di ORBITA: ' + label + ' (' + item.requestId +
        '). Belum ada transaksi realisasi yang tercatat di sumber utama. ';

      // Permohonan yang sudah aktif di ORBITA tidak lagi dianggap melewati jadwal
      // hanya karena transaksi belum masuk ke sumber realisasi. Warning lain
      // (misalnya masalah kecocokan kode RUP) tetap dipertahankan.
      const lateNotice = 'Belum ada realisasi dan sudah melewati waktu pemilihan.';
      const currentWarning = String(row.warning || 'OK').trim();
      const remainingWarning = currentWarning.includes(lateNotice)
        ? currentWarning.replace(lateNotice, '').replace(/\s+/g, ' ').trim()
        : currentWarning;
      return {...row,
        orbita_label: label,
        orbita_request_id: item.requestId,
        posisi_jadwal: 'Sesuai',
        warning: remainingWarning || 'OK',
        tindak_lanjut: intro + String(row.tindak_lanjut || '')
      };
    });
  }
  // JSONP baca-saja, dimuat SETELAH tabel monitoring utama tampil.
  // Jika Apps Script belum deploy/akses bermasalah: DASH tetap seperti semula.
  function load() {
    if (snapshot && Date.now() < until) return Promise.resolve(true);
    if (inflight) return inflight;
    inflight = new Promise(resolve => {
      if (!root.document || !root.document.createElement) { resolve(false); return; }
      const script = root.document.createElement('script');
      let done = false;
      let timer;
      const finish = ok => {
        if (done) return;
        done = true;
        root.clearTimeout(timer);
        script.remove?.();
        if (root[CALLBACK] === receive) delete root[CALLBACK];
        resolve(ok);
      };
      const receive = response => {
        const next = response?.ok === true ? buildMap(response.data) : null;
        if (next) { snapshot = next; until = Date.now() + 120000; }
        finish(Boolean(next));
      };
      root[CALLBACK] = receive;
      script.async = true;
      script.onerror = () => finish(false);
      timer = root.setTimeout(() => finish(false), 6000);
      script.src = ENDPOINT + '?action=orbitaMonitoringV1&t=' + Math.floor(Date.now() / 120000);
      (root.document.head || root.document.body).appendChild(script);
    }).finally(() => { inflight = null; });
    return inflight;
  }
  root.SippbjOrbitaMonitoring = {load, apply};
  if (typeof module !== 'undefined' && module.exports) module.exports = {load, apply, buildMap, validRecord, key, VALID_STAGES};
})(typeof window !== 'undefined' ? window : globalThis);
