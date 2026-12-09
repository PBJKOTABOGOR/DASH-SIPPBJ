/* SIPPBJ: compressed dashboard snapshot with lightweight live version checks. */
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
  const CHECK_INTERVAL_MS = 60000;
  const MAX_SNAPSHOT_AGE = 26 * 60 * 60 * 1000;
  let snapshot = null;
  let snapshotPromise = null;
  let checkPromise = null;
  let lastCheck = 0;
  let nextRetryAt = 0;

  function sourceKey(url) {
    try {
      const u = new URL(url, location.href);
      if (u.hostname !== 'docs.google.com' || u.searchParams.get('tqx') !== 'out:csv') return null;
      const match = u.pathname.match(/^\/spreadsheets\/d\/([^/]+)\/gviz\/tq$/);
      return match ? (sources[match[1] + '|' + (u.searchParams.get('sheet') || u.searchParams.get('gid') || '')] || null) : null;
    } catch (_) { return null; }
  }

  async function fetchJson(url, timeoutMs = 8000) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {cache: 'no-store', signal: controller.signal});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function readSnapshot(digest = '') {
    const suffix = digest ? 'v=' + encodeURIComponent(digest) : 'b=' + Math.floor(Date.now() / (15 * 60 * 1000));
    const address = new URL('assets/data/dashboard-boot.json.gz?' + suffix, document.baseURI);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(address.href, {cache: digest ? 'no-store' : 'default', signal: controller.signal});
      if (!response.ok) throw new Error('Dashboard snapshot HTTP ' + response.status);
      const bytes = new Uint8Array(await response.arrayBuffer());
      let contents;
      if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        if (typeof DecompressionStream !== 'function') throw new Error('Browser belum mendukung Gzip stream');
        contents = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
      } else {
        contents = new TextDecoder('utf-8').decode(bytes);
      }
      const parsed = JSON.parse(contents);
      const age = Date.now() - Date.parse(parsed.generatedAt);
      if (parsed.version !== 1 || typeof parsed.digest !== 'string' ||
          !Number.isFinite(age) || age < -300000 || age > MAX_SNAPSHOT_AGE) {
        throw new Error('Snapshot dashboard tidak valid / kedaluwarsa');
      }
      for (const key of ['itkp', 'perencanaan', 'realisasi']) {
        const value = parsed.csv?.[key];
        if (typeof value !== 'string' || !value.includes('\n') || /<!doctype html|<html/i.test(value.slice(0, 250))) {
          throw new Error('Dataset dashboard rusak: ' + key);
        }
      }
      if (digest && digest !== parsed.digest) {
        throw new Error('Snapshot terbaru belum tersedia melalui GitHub Pages');
      }
      return parsed;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function loadSnapshot() {
    if (snapshot) return snapshot.csv;
    if (snapshotPromise) return snapshotPromise;
    if (Date.now() < nextRetryAt) return null;
    snapshotPromise = readSnapshot().then(data => {
      snapshot = data;
      return data.csv;
    }).catch(error => {
      nextRetryAt = Date.now() + 60000;
      console.warn('[SIPPBJ] Snapshot belum tersedia. Gunakan Google Sheets:', error.message);
      return null;
    }).finally(() => { snapshotPromise = null; });
    return snapshotPromise;
  }

  async function fetchText(url, options) {
    const key = sourceKey(url);
    if (!key || options?.force) return oldFetch(url, options);
    const csv = await loadSnapshot();
    return csv ? csv[key] : oldFetch(url, options);
  }

  async function checkForUpdate() {
    if (document.hidden || checkPromise || Date.now() - lastCheck < CHECK_INTERVAL_MS) return;
    lastCheck = Date.now();
    checkPromise = (async () => {
      try {
        // Bila snapshot belum ada saat awal buka, coba pulihkan otomatis.
        if (!snapshot) {
          await loadSnapshot();
          if (snapshot) {
            window.dispatchEvent(new CustomEvent('sippbj:dashboard-snapshot-updated', {
              detail: {digest: snapshot.digest, generatedAt: snapshot.generatedAt}
            }));
          }
          return;
        }
        const metaUrl = new URL('assets/data/dashboard-boot-meta.json?v=' + Date.now(), document.baseURI);
        const meta = await fetchJson(metaUrl.href);
        if (typeof meta.digest !== 'string' || !meta.digest || meta.digest === snapshot.digest) return;
        const next = await readSnapshot(meta.digest);
        // Never emit partial updates: all 3 sources are validated as one bundle.
        snapshot = next;
        window.dispatchEvent(new CustomEvent('sippbj:dashboard-snapshot-updated', {
          detail: {digest: next.digest, generatedAt: next.generatedAt}
        }));
      } catch (error) {
        console.warn('[SIPPBJ] Pengecekan versi dashboard belum berhasil:', error.message);
      }
    })().finally(() => { checkPromise = null; });
    return checkPromise;
  }

  window.SippbjFastData = Object.freeze({...base, fetchText});
  window.SippbjDashboardSnapshot = Object.freeze({checkForUpdate, getVersion: () => snapshot?.digest || ''});
  void loadSnapshot();
  window.setInterval(() => { void checkForUpdate(); }, CHECK_INTERVAL_MS);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void checkForUpdate();
  });
  window.addEventListener('pageshow', () => { void checkForUpdate(); });
})();