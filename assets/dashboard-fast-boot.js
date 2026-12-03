/* Fast boot: a compressed, public, same-origin snapshot for dashboard CSVs. */
(function () {
  'use strict';
  const base = window.SippbjFastData;
  if (!base || typeof base.fetchText !== 'function') return;
  const oldFetch = base.fetchText.bind(base);
  const sources = {
    '1OCmZUvwa48ieHrswASks4J1v9JY8ikIZ4hKwiIXSWyU|FIX ITKP OPD': 'itkp',
    '1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU|1819757327': 'perencanaan',
    '1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU|325886021': 'realisasi'
  };
  let snapshotPromise = null;
  let nextTry = 0;
  function getKey(url) {
    try {
      const u = new URL(url, location.href);
      if (u.hostname !== 'docs.google.com' || u.searchParams.get('tqx') !== 'out:csv') return null;
      const match = u.pathname.match(/^\/spreadsheets\/d\/([^/]+)\/gviz\/tq$/);
      if (!match) return null;
      return sources[match[1] + '|' + (u.searchParams.get('sheet') || u.searchParams.get('gid') || '')] || null;
    } catch (_) { return null; }
  }
  async function loadSnapshot() {
    if (snapshotPromise) return snapshotPromise;
    if (Date.now() < nextTry) return null;
    snapshotPromise = (async () => {
      const bucket = Math.floor(Date.now() / (15 * 60 * 1000));
      const address = new URL('assets/data/dashboard-boot.json.gz?b=' + bucket, document.baseURI);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(address.href, {cache: 'default', signal: controller.signal});
        if (!response.ok) throw new Error('Dashboard snapshot HTTP ' + response.status);
        const bytes = new Uint8Array(await response.arrayBuffer());
        let dataText;
        if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
          if (typeof DecompressionStream !== 'function') throw new Error('Gzip stream unsupported');
          dataText = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
        } else {
          dataText = new TextDecoder('utf-8').decode(bytes);
        }
        const payload = JSON.parse(dataText);
        const age = Date.now() - Date.parse(payload.generatedAt);
        if (payload.version !== 1 || !Number.isFinite(age) || age < -300000 || age > 26 * 60 * 60 * 1000) {
          throw new Error('Dashboard snapshot stale');
        }
        for (const key of ['itkp', 'perencanaan', 'realisasi']) {
          const csv = payload.csv?.[key];
          if (typeof csv !== 'string' || !csv.includes('\n') || /<!doctype html|<html/i.test(csv.slice(0, 250))) {
            throw new Error('Dashboard snapshot source invalid: ' + key);
          }
        }
        return payload.csv;
      } catch (err) {
        nextTry = Date.now() + 60000;
        console.warn('[SIPPBJ] Dashboard snapshot belum siap, menggunakan sumber Google:', err.message);
        return null;
      } finally {
        clearTimeout(timeout);
      }
    })();
    return snapshotPromise;
  }
  async function fetchText(url, options) {
    const key = getKey(url);
    if (!key || options?.force) return oldFetch(url, options);
    const csv = await loadSnapshot();
    return csv ? csv[key] : oldFetch(url, options);
  }
  window.SippbjFastData = Object.freeze({...base, fetchText});
  void loadSnapshot();
})();