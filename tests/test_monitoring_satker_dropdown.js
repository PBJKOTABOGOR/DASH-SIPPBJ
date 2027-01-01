const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'modules', 'monitoring', 'perencanaan');
const source = fs.readFileSync(path.join(root, 'monitoring.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'monitoring.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'monitoring.css'), 'utf8');

const begin = source.indexOf('// MONITORING_SATKER_COMBOBOX_BEGIN');
const end = source.indexOf('// MONITORING_SATKER_COMBOBOX_END', begin);
assert(begin >= 0 && end > begin, 'Searchable Satker dropdown helpers must exist');
const normalizeSatker = value => String(value || '').normalize('NFKC').trim().toLocaleLowerCase('id');
// Only pure choice filtering is extracted, so the test does not need a browser.
const fnStart = source.indexOf('    function filterSatkerChoices(', begin);
const fnEnd = source.indexOf('    function renderSatkerChoices(', fnStart);
assert(fnStart > begin && fnEnd > fnStart);
const filter = new Function('normalizeSatker', source.slice(fnStart, fnEnd) + '\nreturn filterSatkerChoices;')(normalizeSatker);
const names = [
  'BADAN KEUANGAN DAN ASET DAERAH',
  'DINAS LINGKUNGAN HIDUP',
  'DINAS KESEHATAN',
  'PUSKESMAS TEGAL GUNDIL'
];
assert.deepEqual(filter(names, ''), ['', ...names], 'Empty input shows Semua and all OPD');
assert.deepEqual(filter(names, '  DINAS '), ['DINAS LINGKUNGAN HIDUP', 'DINAS KESEHATAN'], 'Typing filters case-insensitively');
assert.deepEqual(filter(names, 'lingkungan'), ['DINAS LINGKUNGAN HIDUP']);
assert.deepEqual(filter(names, 'KEUANGAN'), ['BADAN KEUANGAN DAN ASET DAERAH']);
assert.deepEqual(filter(names, 'semua'), [''], 'Can select all OPD');
assert.deepEqual(filter(names, 'xxxx'), [], 'Unknown names are not invented');

assert(/id="filter_satker"[^>]*role="combobox"/.test(html), 'Accessible search input remains');
assert(/id="filter_satker_options"[^>]*role="listbox"/.test(html), 'Custom dropdown uses listbox');
assert(!/<datalist[^>]*id="filter_satker_options"/.test(html), 'Native black Chrome datalist must not be used');
assert(css.includes('.satker-combobox-options[hidden]'), 'Dropdown is hidden by default');
assert(css.includes('background: #fff'), 'Dropdown is styled white');
assert(css.includes('max-height: 260px'), 'Dropdown must scroll in a compact area');
assert(source.includes("on(document, 'pointerdown'"), 'Clicking outside closes the dropdown');
assert(source.includes("event.key === 'Escape' || event.key === 'Tab'"), 'Keyboard exits close it');
assert(source.includes("on(satkerInput, 'input'"), 'Typing triggers search');
assert(source.includes("updateSubKegiatanOptions(false)"), 'Sub Kegiatan follows exact selected Satker');
assert(source.includes("if (satker && !normalizeSatker(row.satuan_kerja).includes(satker))"), 'Partial-name filtering remains');
assert(!source.includes("satkerInput.showPicker"), 'Native picker cannot reappear');
console.log('PASS: Satker dropdown putih, searchable, memilih Semua, keyboard, dan filter lama terjaga.');
