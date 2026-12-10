/* Rapor PBJ — ringkasan monitoring berbasis mesin Monitoring Realisasi SIPPBJ.
   ORBITA adalah status proses, BUKAN realisasi keuangan.
   Sumber ini tidak mengganti data historis Rapor atau nilai ITKP. */
(function(root) {
  'use strict';
  function txt(v) { return String(v == null ? '' : v).normalize('NFKC').replace(/\s+/g, ' ').trim(); }
  function id(v) { return txt(v).toUpperCase(); }
  function code(v) { return txt(v).replace(/\.0+$/, ''); }
  function money(v) { const n = Number(v || 0); return Number.isFinite(n) ? Math.max(0, n) : 0; }
  function rp(n) { return 'Rp' + money(n).toLocaleString('id-ID', {maximumFractionDigits:0}); }
  function isEP(m) { return /e[\s-]?purchasing/i.test(txt(m)); }
  function hasReal(r) {
    return money(r.recall_paket) > 0 || money(r.nilai_kontrak) > 0 ||
      money(r.realisasi_keuangan) > 0;
  }
  function classify(r) {
    const trans = hasReal(r);
    const inOrbita = !trans && Boolean(txt(r.orbita_label));
    if (inOrbita) return 'orbita';
    if (!trans) return 'belum_tercatat';
    if (txt(r.status) === 'Selesai') return 'selesai';
    if (txt(r.status) === 'Selesai Proses Pemilihan') return 'selesai_pemilihan';
    return 'berjalan';
  }
  function normalizeRow(row) {
    const r = row || {};
    return {
      kode_rup: code(r.kode_rup),
      nama_paket: txt(r.nama_paket),
      satuan_kerja: txt(r.satuan_kerja),
      tahun_anggaran: txt(r.tahun_anggaran),
      metode: txt(r.metode),
      pagu: money(r.pagu),
      nilai_kontrak: money(r.nilai_kontrak),
      realisasi_keuangan: money(r.realisasi_keuangan),
      recall_paket: money(r.recall_paket),
      status: txt(r.status),
      progres: txt(r.progres),
      posisi_jadwal: txt(r.posisi_jadwal),
      waktu_pemilihan: txt(r.waktu_pemilihan_label),
      warning: txt(r.warning),
      kecocokan_rup: txt(r.kecocokan_rup),
      kode_rup_realisasi: txt(r.kode_rup_realisasi),
      riwayat_kode_rup: txt(r.riwayat_kode_rup),
      orbita_label: txt(r.orbita_label),
      orbita_request_id: txt(r.orbita_request_id)
    };
  }
  function summarize(inputRows, options) {
    const opts = options || {};
    const opd = txt(opts.opd), tahun = txt(opts.tahun);
    const bulan = txt(opts.bulan), checkedAt = opts.checkedAt || new Date().toISOString();
    const orbitaAvailable = opts.orbitaAvailable !== false;
    if (!opd || !/^20\d{2}$/.test(tahun)) throw new Error('OPD dan tahun anggaran wajib valid.');
    const matched = (Array.isArray(inputRows) ? inputRows : [])
      .map(normalizeRow)
      .filter(row => id(row.satuan_kerja) === id(opd) && row.tahun_anggaran === tahun);
    if (!matched.length) throw new Error('Tidak ada data Monitoring untuk OPD dan tahun ini. Periksa penulisan OPD, tahun anggaran, serta sumber monitoring.');
    const counts = {
      total: matched.length, orbita:0, belum_tercatat:0, berjalan:0, selesai:0,
      selesai_pemilihan:0, melebihi_pagu:0, perlu_cek_rup:0,
      ep200_belum:0, ep200_orbita:0
    };
    const items = matched.map(row => {
      const state = classify(row);
      counts[state]++;
      const issueRup = ['Perlu Penyesuaian','Perlu Verifikasi'].includes(row.kecocokan_rup);
      const overPagu = row.progres === 'Melebihi Pagu' ||
        (row.pagu > 0 && row.nilai_kontrak > row.pagu + 1);
      if (issueRup) counts.perlu_cek_rup++;
      if (overPagu) counts.melebihi_pagu++;
      if (isEP(row.metode) && row.pagu > 200000000) {
        if (state === 'orbita') counts.ep200_orbita++;
        if (state === 'belum_tercatat') counts.ep200_belum++;
      }
      const late = row.posisi_jadwal === 'Melewati' && state === 'belum_tercatat';
      const priority = issueRup ? 100 : overPagu ? 95 :
        (isEP(row.metode) && row.pagu > 200000000 && state === 'belum_tercatat') ? 90 :
        (isEP(row.metode) && row.pagu > 200000000 && state === 'orbita') ? 80 :
        late ? 70 : 0;
      return {...row, monitoring_state:state, issue_rup:issueRup,
        over_pagu:overPagu, terlambat_tanpa_transaksi:late, priority};
    });
    const priorities = items.filter(r => r.priority > 0)
      .sort((a,b)=>b.priority-a.priority || b.pagu-a.pagu || a.kode_rup.localeCompare(b.kode_rup))
      .slice(0, 20);
    const lines = [
      'Pemeriksaan paket berdasarkan Monitoring Realisasi SIPPBJ dan ORBITA:',
      'Untuk ' + opd + ' (TA ' + tahun + '), ditemukan ' + counts.total +
        ' paket RUP: ' + counts.berjalan + ' berjalan, ' + counts.selesai +
        ' selesai, ' + counts.selesai_pemilihan + ' selesai proses pemilihan, ' +
        counts.orbita + ' sedang diproses melalui ORBITA tetapi transaksi belum tercatat, dan ' +
        counts.belum_tercatat + (orbitaAvailable ? ' belum ditemukan transaksi ataupun status proses ORBITA yang aktif.' : ' belum ditemukan transaksi; status ORBITA belum dapat diverifikasi.'),
      orbitaAvailable ? 'Status ORBITA menunjukkan tahapan pemilihan, bukan realisasi keuangan. Paket yang telah masuk ORBITA tidak disarankan untuk diajukan ulang.' : 'Status ORBITA gagal diambil. Jumlah paket tanpa transaksi bukan bukti seluruhnya belum berproses. Periksa Monitoring Realisasi kembali sebelum menentukan tindak lanjut.'
    ];
    if (counts.perlu_cek_rup) lines.push('Terdapat ' + counts.perlu_cek_rup +
      ' paket yang perlu pemeriksaan kecocokan/riwayat Kode RUP agar realisasi tidak terhitung ganda.');
    if (counts.melebihi_pagu) lines.push('Terdapat ' + counts.melebihi_pagu +
      ' paket dengan indikasi nilai kontrak melebihi pagu; perlu verifikasi transaksi dan perubahan RUP.');
    if (counts.ep200_belum) lines.push('Terdapat ' + counts.ep200_belum +
      (orbitaAvailable ? ' paket e-Purchasing di atas Rp200 juta yang belum ditemukan realisasi maupun proses aktif ORBITA. PPK perlu memeriksa kebutuhan, status pemilihan, dan kewenangan proses sebelum mengajukan permohonan.' : ' paket e-Purchasing di atas Rp200 juta tanpa transaksi yang ditemukan. Status ORBITA belum dapat diverifikasi; PPK perlu memeriksa proses sebelum ada arahan permohonan baru.'));
    if (counts.ep200_orbita) lines.push('Terdapat ' + counts.ep200_orbita +
      ' paket e-Purchasing di atas Rp200 juta yang sudah dalam proses ORBITA. Pantau tahapannya bersama Pokja/PPK; jangan dikategorikan sebagai paket belum diproses.');
    for (const r of priorities) {
      const detail = ['Kode RUP ' + r.kode_rup, r.nama_paket || 'Nama paket belum tersedia',
        'pagu ' + rp(r.pagu)];
      if (r.issue_rup) {
        detail.push('perlu cek riwayat RUP' + (r.kode_rup_realisasi && r.kode_rup_realisasi !== '-' ?
          ' (kode realisasi: ' + r.kode_rup_realisasi + ')' : ''));
      } else if (r.over_pagu) detail.push('nilai kontrak ' + rp(r.nilai_kontrak) + ', indikasi melebihi pagu');
      else if (r.monitoring_state === 'orbita') detail.push('ORBITA - ' + r.orbita_label +
        (r.orbita_request_id ? ' (' + r.orbita_request_id + ')' : '') +
        '; transaksi belum tercatat');
      else if (r.monitoring_state === 'belum_tercatat') detail.push('transaksi belum ditemukan' +
        (r.terlambat_tanpa_transaksi ? '; jadwal pemilihan perlu ditinjau' : ''));
      lines.push('- ' + detail.join(' — ') + '.');
    }
    if (items.filter(r => r.priority > 0).length > priorities.length) {
      lines.push('Masih ada ' + (items.filter(r=>r.priority>0).length-priorities.length) +
        ' paket prioritas lain yang dapat diperiksa melalui Monitoring Realisasi.');
    }
    lines.push('Catatan sumber: pemeriksaan dilakukan ' + txt(checkedAt) +
      '. Monitoring menunjukkan kondisi saat data diambil, bukan snapshot historis periode ' +
      (bulan ? bulan + ' ' : '') + tahun +
      '. Data Rapor yang sudah disimpan dan perbandingan bulan sebelumnya tidak ditimpa.');
    return {schema:'SIPPBJ_RAPOR_MONITOR_V1', opds:[opd], tahun,
      bulan, checked_at:checkedAt, sumber:'Monitoring Realisasi SIPPBJ + ORBITA',
      bersifat_historis:false, orbita_ready:orbitaAvailable, counts, items:priorities,
      // Status per RUP untuk menyelaraskan kalimat Monitoring di Preview Rapor.
      // Batasi pada paket yang relevan; tidak memindahkan nilai Rapor historis.
      statuses:items.filter(row=>row.monitoring_state==='orbita' || row.priority>0 ||
        (isEP(row.metode)&&row.pagu>200000000)).slice(0,5000).map(row=>({
          kode_rup:row.kode_rup, monitoring_state:row.monitoring_state,
          orbita_label:row.orbita_label, orbita_request_id:row.orbita_request_id,
          kecocokan_rup:row.kecocokan_rup, nilai_kontrak:row.nilai_kontrak,
          realisasi_keuangan:row.realisasi_keuangan})),
      text:lines.join('\n')};
  }
  const api = {summarize, classify, normalizeRow, normalize:id};
  root.SippbjRaporMonitoringCore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
