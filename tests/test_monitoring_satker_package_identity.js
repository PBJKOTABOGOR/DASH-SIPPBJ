const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'modules/monitoring/perencanaan/monitoring.js'), 'utf8'
);
const begin = source.indexOf('// MONITORING_IDENTITY_BEGIN');
const end = source.indexOf('// MONITORING_IDENTITY_END', begin);
assert(begin >= 0 && end > begin, 'Identity-check helper must exist');
const helper = source.slice(begin, end);
const reconcile = new Function(helper + '; return reconcileMappedRealisasi;')();

const pkgPusk = 'Belanja Jasa Pencucian Pakaian, Alat Kesenian dan Kebudayaan, serta Alat Rumah Tangga Puskesmas Tegal Gundil';
const pkgSuka = 'Belanja Perbaikan Posyandu RT.003 RW.005 Kelurahan Sukaresmi (Musrenbang) (Infrastruktur)';
const pusk = 'PUSKESMAS TEGAL GUNDIL';
const suka = 'KELURAHAN SUKARESMI';
const plans = [
  {kode_rup:'63311765',nama_paket:pkgPusk,nama_satuan_kerja:pusk,tahun_anggaran:'2026',metode_pengadaan:'Pengadaan Langsung'},
  {kode_rup:'67131681',nama_paket:pkgSuka,nama_satuan_kerja:suka,tahun_anggaran:'2026',metode_pengadaan:'Pengadaan Langsung'}
];
const mapped = [
  {kode_paket:'11123544000',kode_rup:'63311765',history_kode_rup:'63311765',
   nama_paket:pkgSuka,nama_satuan_kerja:pusk,tahun_anggaran:'2026',
   metode_pengadaan:'Pengadaan Langsung',nilai_realisasi:'137897471'},
  {kode_paket:'11123544000',kode_rup:'63311765',history_kode_rup:'63311765',
   nama_paket:pkgPusk,nama_satuan_kerja:pusk,tahun_anggaran:'2026',
   metode_pengadaan:'Pengadaan Langsung',nilai_realisasi:'668145'},
  {kode_paket:'10834912000',kode_rup:'63311765',history_kode_rup:'63311765',
   nama_paket:pkgPusk,nama_satuan_kerja:pusk,tahun_anggaran:'2026',
   metode_pengadaan:'Pengadaan Langsung',nilai_realisasi:'107335'}
];
const copy = JSON.stringify(mapped);
const result = reconcile(plans, mapped);
assert.equal(result.corrections.length, 1);
assert.deepEqual(result.unmatched, []);
assert.equal(result.rows.length, mapped.length);
assert.equal(JSON.stringify(mapped), copy, 'Reconciliation must not mutate original source rows');
const byKode = result.rows.reduce((out,row) => {
  out[row.kode_rup] = (out[row.kode_rup] || 0) + Number(row.nilai_realisasi);
  return out;
}, {});
assert.equal(byKode['63311765'], 775480, 'Puskesmas may count only own two transactions');
assert.equal(byKode['67131681'], 137897471, 'Sukaresmi receives its actual transaction');
assert.equal(result.rows[0].nama_satuan_kerja, suka);
assert.equal(result.rows[0].history_kode_rup, '67131681');

// Same name in multiple Satker cannot justify automatic transfer.
const otherPlan = {...plans[1], kode_rup:'69999999',nama_satuan_kerja:'KELURAHAN LAIN'};
const ambiguous = reconcile(plans.concat(otherPlan), mapped);
assert.equal(ambiguous.unmatched.length, 1);
assert.equal(ambiguous.rows.length, 2);
assert(!ambiguous.rows.some(row => row.nama_paket === pkgSuka));

// Different names can be legitimate within one planned package; do not
// disrupt a non-duplicate item with a matching Satker.
const nonDuplicate = {...mapped[0], kode_paket:'UNIQUE001'};
const unchanged = reconcile(plans, [nonDuplicate]);
assert.equal(unchanged.rows.length, 1);
assert.equal(unchanged.rows[0].kode_rup, '63311765');

// A real multi-RUP aggregation must not be rewritten by the check.
const historical = {...mapped[0], history_kode_rup:'63311765;67131681'};
const unchangedHistory = reconcile(plans, [historical, mapped[1]]);
assert.equal(unchangedHistory.rows[0].kode_rup, '63311765');

// Payment rows must also match the RUP or (when RUP absent) exact Satker + name.
const start = source.indexOf('    function getPaymentRowsForRup(');
const stop = source.indexOf('    function getFinancialMode(', start);
assert(start > 0 && stop > start, 'Payment matching function must be present');
const nCode = v => String(v == null ? '' : v).trim().replace(/\\.0$/, '');
const split = v => String(v || '').split(/[;|,]+/).map(nCode).filter(Boolean);
const byPackage = {
  '11123544000': {rows:[
    {kode_paket:'11123544000',kd_rup:'63311765',nama_paket:pkgPusk,nama_satker:pusk,besar_pembayaran:100},
    {kode_paket:'11123544000',kd_rup:'67131681',nama_paket:pkgSuka,nama_satker:suka,besar_pembayaran:200},
    {kode_paket:'11123544000',kd_rup:'',nama_paket:pkgPusk,nama_satker:pusk,besar_pembayaran:300},
    {kode_paket:'11123544000',kd_rup:'',nama_paket:pkgSuka,nama_satker:suka,besar_pembayaran:400}
  ]}
};
const paymentFn = new Function('groupedPaymentsByPackage','groupedPaymentsByRup','normalizeKodeValue','splitHistoryKode',
  helper + '\\n' + source.slice(start, stop) + '; return getPaymentRowsForRup;'
)(byPackage, {}, nCode, split);
const puskPayment = paymentFn('63311765', [{kode_paket:'11123544000',nama_paket:pkgPusk,satuan_kerja:pusk}], '63311765');
const sukaPayment = paymentFn('67131681', [{kode_paket:'11123544000',nama_paket:pkgSuka,satuan_kerja:suka}], '67131681');
assert.deepEqual(puskPayment.map(x=>x.besar_pembayaran),[100,300]);
assert.deepEqual(sukaPayment.map(x=>x.besar_pembayaran),[200,400]);
assert(source.includes("normalizePackageIdentity(r.nama_satker)"), 'Payment dedup must include Satker identity');
console.log('Monitoring Realisasi: identitas RUP + Kode Paket + nama + Satker PASS');
