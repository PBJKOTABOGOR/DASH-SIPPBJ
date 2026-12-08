#!/usr/bin/env python3
"""Regression test: Monitoring Realisasi and ITKP detail must agree on RUP 68141789."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import update_itkp74_snapshot as snapshot  # noqa: E402


class DetailSyncTest(unittest.TestCase):
    def test_mapped_realisasi_keeps_active_rup_and_history_chain(self):
        headers = [
            'Jenis Pengadaan', 'Kode Paket', 'History Kode RUP', 'Kode RUP',
            'Metode Pengadaan', 'Nama Instansi', 'Nama Paket', 'Nama Penyedia',
            'Nama Satuan Kerja', 'Nilai PDN (Rp)', 'Status Paket', 'Sumber Dana',
            'Sumber Transaksi', 'Tahun Anggaran', 'Nilai Realisasi', 'BAST'
        ]
        original = {
            'headers': headers,
            'rows': [[
                'Barang', '01M746Q7TTRH6F8DZHF7VTXA74', '68141789', '68141789',
                'E-Purchasing', 'KOTA BOGOR',
                'Pengadaan Bahan Medis Habis Pakai (BMHP) Tahun 2026',
                'NATURAL HILIFE', 'RUMAH SAKIT UMUM DAERAH', '0',
                'ON PROCESS', 'BLUD', 'E-Katalog Versi 6.0', '2026', '5305800', '-'
            ]]
        }
        normalized = snapshot.normalize_monitoring_map_for_detail(original)
        self.assertEqual(normalized['headers'], list(snapshot.RAW_COLUMNS))
        code = normalized['headers'].index('Kode RUP')
        amount = normalized['headers'].index('Total Nilai (Rp)')
        self.assertEqual(normalized['rows'][0][code], '68141789')
        self.assertEqual(normalized['rows'][0][amount], '5305800')

        master_row = {
            'Satuan Kerja': 'RUMAH SAKIT UMUM DAERAH',
            'Kode RUP': '68141789',
            'Nama Paket': 'Pengadaan Bahan Medis Habis Pakai (BMHP) Tahun 2026',
            'Program': 'PROGRAM KESEHATAN',
            'Kegiatan': 'PELAYANAN',
            'Sub Kegiatan': 'OPERASIONAL',
            'Jenis RUP': 'Penyedia',
            'Metode RUP': 'E-Purchasing',
            'Pagu RUP': '48824071454',
            'Total Realisasi': '5305800',
            'Status Monitoring': 'SUDAH TERCATAT REALISASI',
        }
        master = {
            'headers': list(snapshot.MASTER_COLUMNS),
            'rows': [[master_row.get(field, '') for field in snapshot.MASTER_COLUMNS]],
        }
        original_dir = snapshot.DETAIL_DIR
        try:
            with tempfile.TemporaryDirectory() as tmp:
                snapshot.DETAIL_DIR = Path(tmp)
                snapshot.publish_detail_snapshots(
                    master, normalized,
                    [('62744968', '66972182', 'SATUKESATU'),
                     ('66972182', '68141789', 'SATUKESATU')]
                )
                index = json.loads((Path(tmp) / 'index.json').read_text('utf-8'))
                self.assertEqual(index['detailSource'], 'D_REALISASI_MAP')
                item = index['opds']['RUMAH SAKIT UMUM DAERAH']
                detail = json.loads((Path(tmp) / item['file']).read_text('utf-8'))
                self.assertEqual(len(detail['raw']['rows']), 1)
                self.assertEqual(detail['raw']['rows'][0][amount], '5305800')
                self.assertIn(['66972182', '68141789', 'SATUKESATU'], detail['history'])
                self.assertIn(['62744968', '66972182', 'SATUKESATU'], detail['history'])
        finally:
            snapshot.DETAIL_DIR = original_dir


if __name__ == '__main__':
    unittest.main()
