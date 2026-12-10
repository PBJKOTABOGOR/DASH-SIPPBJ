/* Form Rapor PBJ V.2: tambahkan di HTML Apps Script dengan
   <script src="https://pbjkotabogor.github.io/DASH-SIPPBJ/assets/rapor-orbita-preview-client.js"></script>
   Tidak mengubah fungsi Preview lama. Hanya menambahkan pemeriksaan dari SIPPBJ.
*/
(function (root) {
  'use strict';
  if (root.__raporOrbitaPreviewClientInstalled) return;
  root.__raporOrbitaPreviewClientInstalled = true;
  const PARENT = 'https://pbjkotabogor.github.io';
  const REQUEST = 'SIPPBJ_RAPOR_MONITOR_REQUEST_V1';
  const RESULT = 'SIPPBJ_RAPOR_MONITOR_RESULT_V1';
  const pending = new Map();
  const host = root.top && root.top !== root ? root.top : root.parent;
  const id = () => 'rp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 15);
  root.addEventListener('message', ev => {
    if (ev.origin !== PARENT || ev.source !== host || ev.data?.type !== RESULT) return;
    const item = pending.get(ev.data.requestId);
    if (!item) return;
    pending.delete(ev.data.requestId);
    root.clearTimeout(item.timer);
    if (ev.data.ok) item.resolve(ev.data.data);
    else item.reject(new Error(ev.data.error || 'Data Monitoring tidak tersedia'));
  });
  function requestMonitoring({opd, tahun, bulan}) {
    if (host === root) return Promise.reject(new Error('Buka form melalui Panel Internal SIPPBJ.'));
    return new Promise((resolve, reject) => {
      const requestId = id();
      const timer = root.setTimeout(() => {
        pending.delete(requestId);
        reject(new Error('Monitoring belum merespons. Coba ulangi Preview.'));
      }, 20000);
      pending.set(requestId, {resolve, reject, timer});
      host.postMessage({type:REQUEST, requestId, opd, tahun, bulan}, PARENT);
    });
  }
  function controlById(ids) {
    for (const id of ids) { const el = document.getElementById(id); if (el) return el; }
    return null;
  }
  function valueOf(el) {
    if (!el) return '';
    const val = String(el.value || '').trim();
    if (el.tagName === 'SELECT') {
      const label = String(el.selectedOptions?.[0]?.textContent || '').trim();
      // Kode OPD jangan keliru dianggap nama satuan kerja.
      if (val && !/^\d{1,15}$/.test(val)) return val;
      if (label && !/pilih/i.test(label)) return label;
    }
    return val;
  }
  function context() {
    const opdEl = controlById(['nama_opd','namaOpd','opd','opdSelect','selectOpd','pilih_opd']) ||
      [...document.querySelectorAll('select,input')].find(el => /nama.?opd|opd/i.test((el.id||'')+' '+(el.name||'')));
    const yearEl = controlById(['tahun','tahun_rapor','tahunRapot','tahunAnggaran']);
    const monthEl = controlById(['bulan','bulan_rapor','bulanRapot','periode_bulan']);
    return {
      opd:valueOf(opdEl),
      tahun:valueOf(yearEl) || String(new Date().getFullYear()),
      bulan:valueOf(monthEl)
    };
  }
  function previewButton(button) {
    return button?.tagName === 'BUTTON' &&
      (/preview\s*analisa/i.test(button.textContent || '') ||
      /previewAnalisa\s*\(/i.test(button.getAttribute('onclick') || ''));
  }
  function panel(button) {
    let box = document.getElementById('sippbj-rapor-orbita-preview');
    if (box) return box;
    box = document.createElement('section');
    box.id = 'sippbj-rapor-orbita-preview';
    box.style.cssText = 'margin:12px 0;padding:14px 16px;background:#f6f9fd;border:1px solid #d6e5f6;border-radius:12px;color:#17345e;font:inherit;';
    const title = document.createElement('strong');
    title.textContent = 'Pemeriksaan Monitoring Realisasi & ORBITA';
    const status = document.createElement('p');
    status.id = 'sippbj-rapor-orbita-status';
    status.style.cssText = 'margin:8px 0;font-size:12px;';
    const body = document.createElement('pre');
    body.id = 'sippbj-rapor-orbita-body';
    body.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:12px;line-height:1.6;margin:8px 0;';
    const add = document.createElement('button');
    add.id = 'sippbj-rapor-orbita-append';
    add.type = 'button';
    add.textContent = 'Tambahkan Temuan ke Kesimpulan';
    add.style.cssText = 'border:1px solid #d4e4f4;background:#fff;color:#174c89;border-radius:8px;padding:9px 12px;cursor:pointer;';
    add.hidden = true;
    box.append(title, status, body, add);
    const parent = button.closest('.workspace-actions') || button.parentElement;
    if (parent) parent.insertAdjacentElement('afterend', box);
    else button.insertAdjacentElement('afterend', box);
    return box;
  }
  let seq = 0;
  async function preview(button) {
    const run = ++seq;
    const box = panel(button), status = box.querySelector('#sippbj-rapor-orbita-status');
    const body = box.querySelector('#sippbj-rapor-orbita-body');
    const add = box.querySelector('#sippbj-rapor-orbita-append');
    add.hidden = true;
    const {opd,tahun,bulan} = context();
    if (!opd || /^(--|pilih|semua)/i.test(opd)) {
      status.textContent = 'Pilih Nama OPD pada tahap Identitas terlebih dahulu.';
      body.textContent = '';
      return;
    }
    status.textContent = 'Memeriksa paket dan tahapan ORBITA dari Monitoring Realisasi...';
    body.textContent = '';
    try {
      const data = await requestMonitoring({opd,tahun,bulan});
      if (run !== seq) return;
      status.textContent = (data.orbita_ready ? 'Monitoring dan ORBITA berhasil diperiksa.' :
        'Monitoring tersedia, tetapi status ORBITA belum dapat diverifikasi.') +
        ' Data monitoring bersifat terkini, bukan angka historis Rapor.';
      body.textContent = data.text || 'Tidak ada data monitoring yang cocok.';
      add.hidden = false;
      add.onclick = () => {
        const textarea = controlById(['kesimpulan_progres','kesimpulanProgres','kesimpulan']);
        if (!textarea || textarea.tagName !== 'TEXTAREA') {
          status.textContent = 'Kolom Kesimpulan Progres tidak ditemukan. Salin temuan dari panel ini secara manual.';
          return;
        }
        const txt = String(data.text || '');
        if (!txt) return;
        if (textarea.value.includes(txt)) {
          status.textContent = 'Temuan ini sudah ada di Kesimpulan Progres.';
          return;
        }
        textarea.value = (textarea.value.trim() ? textarea.value.trim() + '\n\n' : '') + txt;
        textarea.dispatchEvent(new Event('input', {bubbles:true}));
        status.textContent = 'Temuan Monitoring ditambahkan ke Kesimpulan. Periksa kembali sebelum Simpan Draft/QC.';
      };
    } catch (err) {
      if (run !== seq) return;
      status.textContent = 'Tidak dapat membaca Monitoring–ORBITA: ' + String(err.message || err) +
        '. Hasil Rapor sebelumnya tidak diubah.';
    }
  }
  document.addEventListener('click', ev => {
    const btn = ev.target.closest?.('button');
    if (previewButton(btn)) void preview(btn);
  }, true);
  root.SippbjRaporMonitoringClient = {requestMonitoring, preview, context};
})(window);
