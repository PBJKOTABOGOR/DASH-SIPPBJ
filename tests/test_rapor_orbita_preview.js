const assert = require('assert');
const {summarize, classify} = require('../assets/rapor-orbita-preview-core.js');
const opd = 'BADAN PENDAPATAN DAERAH';
const fixtures = [
  {satuan_kerja:opd,tahun_anggaran:'2026',kode_rup:'68141789',nama_paket:'BMHP 2026',
    metode:'E-Purchasing',pagu:48824071454,nilai_kontrak:5305800,realisasi_keuangan:5305800,
    recall_paket:1,status:'Berjalan',orbita_label:'Kaji Ulang Pokja'},
  {satuan_kerja:opd,tahun_anggaran:'2026',kode_rup:'69000001',nama_paket:'Belanja di ORBITA',
    metode:'E-Purchasing',pagu:350000000,nilai_kontrak:0,realisasi_keuangan:0,
    recall_paket:0,status:'Belum Berjalan',orbita_label:'Kaji Ulang Pokja',
    orbita_request_id:'P-123456',posisi_jadwal:'Sesuai'},
  {satuan_kerja:opd,tahun_anggaran:'2026',kode_rup:'69000002',nama_paket:'Belum ada catatan',
    metode:'E-Purchasing',pagu:250000000,nilai_kontrak:0,realisasi_keuangan:0,
    recall_paket:0,status:'Belum Berjalan',posisi_jadwal:'Melewati'},
  {satuan_kerja:opd,tahun_anggaran:'2026',kode_rup:'69000003',nama_paket:'RUP perlu dicek',
    metode:'Pengadaan Langsung',pagu:80000000,nilai_kontrak:50000000,recall_paket:1,
    status:'Berjalan',kecocokan_rup:'Perlu Verifikasi',kode_rup_realisasi:'68000001'},
  {satuan_kerja:'DINAS LAIN',tahun_anggaran:'2026',kode_rup:'69000004',nama_paket:'Tidak relevan',
    metode:'E-Purchasing',pagu:450000000,status:'Belum Berjalan'}
];
const output = summarize(fixtures,{opd,tahun:'2026',bulan:'November',checkedAt:'2026-12-10T03:00:00Z',orbitaAvailable:true});
assert.strictEqual(classify(fixtures[0]),'berjalan','Aktivitas realisasi tidak boleh tertimpa label ORBITA');
assert.strictEqual(classify(fixtures[1]),'orbita','Proses ORBITA tidak boleh disebut belum diproses');
assert.strictEqual(output.counts.total,4);
assert.strictEqual(output.counts.orbita,1);
assert.strictEqual(output.counts.belum_tercatat,1);
assert.strictEqual(output.counts.ep200_orbita,1);
assert.strictEqual(output.counts.ep200_belum,1);
assert.strictEqual(output.counts.perlu_cek_rup,1);
assert(output.text.includes('P-123456'));
assert(output.text.includes('periode November 2026'));
assert(!output.text.includes('DINAS LAIN'));
assert(Array.isArray(output.statuses), 'Per-RUP status must be available for integrated Preview.');
assert(output.statuses.some(x=>x.kode_rup==='69000001' && x.monitoring_state==='orbita' && x.orbita_label==='Kaji Ulang Pokja'));
assert(!output.statuses.some(x=>x.kode_rup==='69000004'), 'Other OPD must be excluded.');
const withoutOrbita = summarize(fixtures.map(x=>({...x,orbita_label:''})),{opd,tahun:'2026',bulan:'November',orbitaAvailable:false});
assert(withoutOrbita.text.includes('Status ORBITA gagal diambil'));
assert(!withoutOrbita.text.includes('belum ditemukan transaksi maupun proses aktif ORBITA.'));
console.log('Monitoring Rapor–ORBITA classification: PASS');
