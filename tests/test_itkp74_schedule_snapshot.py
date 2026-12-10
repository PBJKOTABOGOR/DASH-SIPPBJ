import unittest
from scripts.update_itkp74_snapshot import schedule_by_opd

class ScheduleTest(unittest.TestCase):
    def test_per_opd_and_2026_only(self):
        header=['Cara Pengadaan','Jenis Pengadaan','Kode RUP','Metode Pengadaan',
                'Nama Instansi','Nama Paket','Nama Satuan Kerja','Produk Dalam Negeri',
                'Sumber Dana','Tahun Anggaran','Nilai Pagu','Waktu Pemilihan']
        rows=[]
        for i in range(65):
            row=['']*12
            row[2]=str(60000000+i)
            row[6]='OPD '+str(i)
            row[9]='2026'
            row[11]='November 2026'
            rows.append(row)
        rows.append(['','', '9999', '', '', '', 'OPD 0', '', '', '2027', '', 'Januari 2027'])
        result=schedule_by_opd({'headers':header,'rows':rows})
        self.assertEqual(len(result),65)
        self.assertEqual(result['OPD 0']['60000000'],'November 2026')
        self.assertNotIn('9999',result['OPD 0'])

if __name__ == '__main__':
    unittest.main()
