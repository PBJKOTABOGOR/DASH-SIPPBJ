const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'modules/monitoring/perencanaan/monitoring.js'), 'utf8');
const start = source.indexOf('// MONITORING_KODE_PAKET_BEGIN');
const stop = source.indexOf('// MONITORING_KODE_PAKET_END', start);
assert(start > 0 && stop > start, 'Kode Paket helpers must be present');
const getLoose = (row, exact, words) =>
  exact.map(k => row[k]).find(v => v != null && String(v).trim()) ||
  Object.entries(row).filter(([k, v]) => words.every(w => k.includes(w)) && v != null && String(v).trim()).map(([, v]) => v)[0] || '';
const normalize = v => String(v || '').normalize('NFKC').replace(/\s+/g, ' ').trim().toUpperCase();
const normalCode = v => String(v || '').trim();
const parseMoney = v => Number(v || 0);
const helpers = new Function('getLooseRowValue', 'normalizePackageIdentity', 'normalizeKodeValue', 'parseMoney',
  source.slice(start, stop) + '; return {readPackageCode,matchMissingPackageCodes};'
)(getLoose, normalize, normalCode, parseMoney);

const name = 'Belanja Obat - Obatan dan BMHP';
const vendor = 'SATORIA ANEKA INDUSTRI';
const sample = {
  kode_rup_raw: '68204436', tahun_anggaran: '2026',
  satuan_kerja: 'RUMAH SAKIT UMUM DAERAH',
  nama_paket: name, nama_penyedia: vendor, nilai_full: 37630915
};
const original = {
  kode_paket: '01M9D5QDZD5JNC6FFVHA95F90C',
  kode_rup: '68204436', tahun_anggaran: '2026',
  nama_satuan_kerja: 'RUMAH SAKIT UMUM DAERAH - 1.02.0.00.0.00.02.0027',
  nama_paket: name, nama_penyedia: vendor, total_nilai: 37630915
};
assert.equal(helpers.readPackageCode({kode_paket: original.kode_paket}), original.kode_paket);
assert.equal(helpers.readPackageCode({kd_paket: '123456'}), '123456');
assert.equal(helpers.readPackageCode({kode_paket: ''}), '');
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [original]), [original.kode_paket]);
assert.deepEqual(helpers.matchMissingPackageCodes([{...sample, kode_paket: 'already_exists'}], [original]), [null]);
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [{...original, nama_satuan_kerja: 'DINAS KESEHATAN - 1.02.0.00.0.00.02.0000'}]), [null], 'different Satker cannot match');
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [{...original, kode_rup: '11111111'}]), [null], 'different RUP cannot match');
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [{...original, nama_penyedia: 'VENDOR LAIN'}]), [null], 'different vendor cannot match');
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [{...original, total_nilai: 40000000}]), [null], 'different amount cannot match');
assert.deepEqual(helpers.matchMissingPackageCodes([sample], [original, {...original,kode_paket:'DIFFERENT-ID'}]), [null], 'ambiguous matching codes may not be guessed');
// Different transactions share RUP but must not steal their code.
const other = {...sample, nama_penyedia:'ETERCON PHARMA',nilai_full:73737455};
const otherSource = {...original, kode_paket:'01M99WKC5ABB06WQCP93RHHF4J',nama_penyedia:'ETERCON PHARMA',total_nilai:73737455};
assert.deepEqual(helpers.matchMissingPackageCodes([sample,other],[otherSource,original]), [original.kode_paket,otherSource.kode_paket]);
assert(source.includes("fetchSheet('REALISASI', CONFIG.HISTORY_SHEET_ID)"), 'fallback must be lazy and use raw source');
assert(source.includes("data-package-detail-index="), 'render must locate exact detail rows');
assert(source.includes('detailCodeRequestToken'), 'older modal must not overwrite another');
assert(source.includes('detailRows.some(item => !readPackageCode(item))'), 'no extra network fetch when all codes exist');
console.log('PASS: kode paket terbaca, pencocokan lintas Satker aman, nilai tidak ditebak, fallback hanya saat perlu');
