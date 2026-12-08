#!/usr/bin/env python3
"""Publish read-only, compact dashboard data from public Google Sheets."""
import csv
import gzip
import hashlib
import io
import json
import os
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

DEST = Path(__file__).resolve().parent.parent / 'assets' / 'data' / 'dashboard-boot.json.gz'
META = DEST.with_name('dashboard-boot-meta.json')
SOURCES = {
    'itkp': ('1OCmZUvwa48ieHrswASks4J1v9JY8ikIZ4hKwiIXSWyU', 'sheet', 'FIX ITKP OPD', ['Satuan Kerja', 'Nilai ITKP Indikator Pemanfaatan Sistem - skor maksimal 30 (point)']),
    'perencanaan': ('1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU', 'gid', '1819757327', ['Nama Satuan Kerja', 'Metode Pengadaan', 'Nilai Pagu']),
    'realisasi': ('1ccDgtXNATxSYMZuDgd3polvRiTFNiFnjIGMP7b9qmrU', 'gid', '325886021', ['Nama Satuan Kerja', 'Metode Pengadaan', 'Nilai Realisasi', 'Status Paket', 'BAST']),
}

def read_csv(item):
    name, (sheet_id, selector, tab, columns) = item
    url = f'https://docs.google.com/spreadsheets/d/{sheet_id}/gviz/tq?' + urlencode({'tqx':'out:csv', selector:tab})
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers={'User-Agent':'SIPPBJ-DashboardSnapshot/1.0', 'Accept':'text/csv'}), timeout=120) as response:
                raw = response.read(28 * 1024 * 1024 + 1)
            if len(raw) > 28 * 1024 * 1024:
                raise ValueError('CSV exceeds 28 MB')
            csv_text = raw.decode('utf-8-sig')
            if '<html' in csv_text[:250].lower() or 'googlevisualization' in csv_text[:250].lower():
                raise ValueError('Not a public CSV')
            table = list(csv.reader(io.StringIO(csv_text, newline='')))
            if len(table) < 2:
                raise ValueError('No data rows')
            header = [str(c).strip() for c in table[0]]
            missing = [c for c in columns if c not in header]
            if missing:
                raise ValueError(f'Missing columns: {missing}')
            if name == 'itkp':
                out_rows = table
            else:
                indexes = [header.index(c) for c in columns]
                out_rows = [columns + ['__record']]
                for row in table[1:]:
                    if any(str(v).strip() for v in row):
                        out_rows.append([(row[i] if i < len(row) else '') for i in indexes] + ['1'])
            stream = io.StringIO(newline='')
            csv.writer(stream, lineterminator='\r\n').writerows(out_rows)
            result = stream.getvalue()
            print(f'{name}: {len(out_rows)-1} records; CSV chars={len(result)}', flush=True)
            return name, result
        except Exception as error:
            if attempt == 2:
                raise RuntimeError(f'{name}: {error}') from error
            time.sleep(2 * (attempt + 1))

def publish_meta(payload):
    # Tiny manifest lets an open dashboard discover updates without downloading
    # the large compressed snapshot on every check.
    meta = {
        'version': 1,
        'generatedAt': payload['generatedAt'],
        'digest': payload['digest'],
    }
    text = json.dumps(meta, ensure_ascii=False, separators=(',', ':'))
    META.parent.mkdir(parents=True, exist_ok=True)
    if META.exists() and META.read_text('utf-8') == text:
        return
    temporary = META.with_suffix('.json.tmp')
    temporary.write_text(text, encoding='utf-8')
    os.replace(temporary, META)


def main():
    with ThreadPoolExecutor(max_workers=3) as executor:
        csv_data = dict(executor.map(read_csv, SOURCES.items()))
    canonical = json.dumps(csv_data, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    digest = hashlib.sha256(canonical.encode('utf-8')).hexdigest()
    previous = None
    if DEST.exists():
        try:
            previous = json.loads(gzip.decompress(DEST.read_bytes()).decode('utf-8'))
        except (OSError, ValueError, UnicodeDecodeError):
            pass
    if previous and previous.get('digest') == digest:
        try:
            updated = datetime.fromisoformat(previous['generatedAt'].replace('Z', '+00:00'))
            if (datetime.now(timezone.utc) - updated).total_seconds() < 6 * 3600:
                publish_meta(previous)
                print('Snapshot unchanged and fresh.')
                return
        except (KeyError, ValueError, TypeError):
            pass
    payload = {
        'version': 1,
        'generatedAt': datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z'),
        'digest': digest,
        'csv': csv_data,
    }
    encoded = gzip.compress(json.dumps(payload, ensure_ascii=False, separators=(',', ':')).encode('utf-8'), compresslevel=8, mtime=0)
    DEST.parent.mkdir(parents=True, exist_ok=True)
    temporary = DEST.with_suffix('.json.gz.tmp')
    temporary.write_bytes(encoded)
    os.replace(temporary, DEST)
    publish_meta(payload)
    print(f'Snapshot updated: {len(encoded)} bytes', flush=True)

if __name__ == '__main__':
    main()
