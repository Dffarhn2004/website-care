import { useState } from 'react'
import { nf, Opsi, Pecahan, Slide, Tabel } from './kit'

const E = 'Evaluasi'

/** Contoh 100 tugas: 80 berhasil, 20 gagal. tp = berhasil ditebak berhasil, tn = gagal ditebak gagal. */
const CONTOH = {
  semua: { tp: 80, fn: 0, fp: 20, tn: 0 },
  kenal: { tp: 72, fn: 8, fp: 6, tn: 14 },
}

export function MacroF1() {
  const [k, setK] = useState<keyof typeof CONTOH>('semua')
  const { tp, fn, fp, tn } = CONTOH[k]
  const fb = (2 * tp) / (2 * tp + fp + fn)
  const fg = (2 * tn) / (2 * tn + fp + fn)
  return (
    <Slide sec={E} title="Ketepatan tebakan diukur dengan macro-F1" src="Contoh ilustrasi 100 tugas: 80 berhasil dan 20 gagal. Bukan hasil penelitian.">
      <div style={{ display: 'grid', gridTemplateColumns: '640px 1fr', gap: 80 }}>
        <div>
          <p>Estimator memprediksi apakah LLM akan <b>berhasil</b> atau <b>gagal</b> pada suatu tugas. F1 dihitung untuk setiap kelas, lalu dirata-ratakan.</p>
          <p className="formula" style={{ margin: '34px 0' }}>Macro-F1 = <Pecahan a="F1 berhasil + F1 gagal" b="2" /></p>
          <p>Jumlah tugas berhasil dan gagal belum tentu seimbang. Macro-F1 memberi bobot yang sama pada kedua kelas.</p>
        </div>
        <div>
          <Opsi label="Contoh prediksi" value={k} set={setK} items={[['semua', 'Selalu memprediksi berhasil'], ['kenal', 'Mengenali tugas yang gagal']]} />
          <Tabel num style={{ marginTop: 26 }} w={['44%', '28%', '28%']} head={['Hasil sebenarnya', 'Diprediksi berhasil', 'Diprediksi gagal']}
            rows={[['Berhasil', <span className="ok">{tp}</span>, <span className="bad">{fn}</span>], ['Gagal', <span className="bad">{fp}</span>, <span className="ok">{tn}</span>]]} />
          <Tabel num style={{ marginTop: 34 }} w={['26%', '25%', '23%', '26%']} head={['Akurasi', 'F1 berhasil', 'F1 gagal', 'Macro-F1']}
            rows={[[nf((tp + tn) / 100, 2), nf(fb, 2), nf(fg, 2), <b style={{ fontSize: 40 }}>{nf((fb + fg) / 2, 2)}</b>]]} />
        </div>
      </div>
      <p className="note" style={{ position: 'absolute', bottom: 14 }}>
        {k === 'semua' ? 'Akurasinya 0,80 walaupun tidak satu pun tugas yang gagal dikenali. Macro-F1 menunjukkan kelemahan tersebut.' : 'Estimator mengenali 14 dari 20 tugas yang gagal, sehingga nilai macro-F1 meningkat.'}
      </p>
    </Slide>
  )
}

export function Biaya2() {
  return (
    <Slide sec={E} title="Penghematan diukur dengan keandalan dan CPST" src="Contoh ilustrasi untuk 100 tugas, bukan hasil penelitian. Biaya satu tugas: Luna 1, Terra 10, Sol 20, dan Astra 80 satuan. CARE memakai Luna untuk 70 tugas, Terra 14, Sol 8, dan Astra 8.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
        <div><p style={{ fontSize: 32, marginBottom: 22 }}><b>Keandalan</b></p><Pecahan a="jumlah tugas berhasil" b="jumlah tugas yang dinilai" /></div>
        <div><p style={{ fontSize: 32, marginBottom: 22 }}><b>CPST: rata-rata biaya untuk satu tugas berhasil</b></p><Pecahan a="total biaya, termasuk tugas yang gagal" b="jumlah tugas berhasil" /></div>
      </div>
      <Tabel num style={{ marginTop: 24, ['--pad' as string]: '8px' }} w={['24%', '19%', '19%', '16%', '22%']} head={['Contoh', 'Total biaya (satuan)', 'Tugas berhasil', 'Keandalan', 'CPST']}
        rows={[['Always-Luna', '100', '80 dari 100', '80%', '100 ÷ 80 = 1,25'], ['Always-Terra', '1.000', '84 dari 100', '84%', '1.000 ÷ 84 = 11,9'], ['Always-Sol', '2.000', '86 dari 100', '86%', '2.000 ÷ 86 = 23,3'], ['CARE', '1.010', '90 dari 100', '90%', <b>1.010 ÷ 90 = 11,2</b>], ['Always-Astra', '8.000', '90 dari 100', '90%', '8.000 ÷ 90 = 88,9']]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Pada contoh ini, CARE lebih hemat daripada Always-Astra dan lebih andal daripada Always-Luna.
      </p>
    </Slide>
  )
}

export function Pembanding() {
  return (
    <Slide sec={E} title="CARE dibandingkan dengan enam cara lain" src="RouteLLM: Ong dkk. (2024), router BERT terlatih tanpa pelatihan ulang. Router ini dilatih dengan data percakapan, sehingga perbandingannya bersifat deskriptif. RouteLLM hanya memilih antara Luna dan Astra.">
      <Tabel style={{ ['--pad' as string]: '13px' }} w={['25%', '37%', '38%']} head={['Pembanding', 'Cara memilih LLM', 'Pertanyaan yang dijawab']}
        rows={[
          [<span className="ca">Always-Astra</span>, 'Selalu Astra sebagai LLM awal', 'Apakah CARE lebih hemat?'],
          [<span className="cs">Always-Sol</span>, 'Selalu Sol sebagai LLM awal', 'Apakah satu LLM menengah sudah memadai?'],
          [<span className="ct">Always-Terra</span>, 'Selalu Terra sebagai LLM awal', 'Apakah LLM murah kedua sudah memadai?'],
          [<span className="cl">Always-Luna</span>, 'Selalu Luna sebagai LLM awal', 'Apakah CARE lebih andal, dan berapa biayanya?'],
          ['CARE tanpa LCB', 'Peluang terkalibrasi, tanpa batas bawah', 'Apakah batas bawah berguna?'],
          ['RouteLLM', 'Router dari penelitian terdahulu', 'Bagaimana hasil CARE dibandingkan router yang sudah ada?'],
        ]} />
    </Slide>
  )
}

const P = 'Lingkup dan rencana'

export function Batasan() {
  return (
    <Slide sec={P} title="Batasan penelitian">
      <Tabel w={['20%', '40%', '40%']} head={['Aspek', 'Diteliti', 'Tidak diteliti']}
        rows={[
          ['Tugas', 'Pemanggilan fungsi single-turn', 'Agen multi-langkah, pencarian web, dan memori'],
          ['Data', '13 kategori BFCL V4', 'Benchmark lain dan permintaan tanpa penilai objektif'],
          ['LLM', 'GPT-6 Luna, GPT-6.1 Terra, GPT-6.2 Sol, dan GPT-6.3 Astra', 'LLM lain'],
          ['Keputusan', 'Memilih LLM satu kali di awal tugas', 'Melatih ulang CARE saat pengujian berjalan'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Kata “agentik” pada judul merujuk pada pemanggilan fungsi sebagai langkah dasar kerja agen.
      </p>
    </Slide>
  )
}

export function Kontribusi() {
  return (
    <Slide sec={P} title="Tiga kontribusi penelitian">
      <Tabel w={['24%', '76%']} head={['Kontribusi', 'Isi']}
        rows={[
          ['Mekanisme', 'Pemilihan LLM untuk setiap tugas yang menggabungkan prediksi keberhasilan, kalibrasi peluang, dan batas bawah peluang'],
          ['Metodologi', 'Prosedur menyusun data dan menguji router yang dapat diperiksa dan diulang, termasuk pencegahan kebocoran data'],
          ['Empiris', 'Hasil perbandingan biaya dan keandalan pada tugas pemanggilan fungsi, termasuk jika hasilnya tidak lebih baik dari pembanding'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Penelitian ini tidak mengusulkan algoritma kalibrasi atau bootstrap yang baru.
      </p>
    </Slide>
  )
}

export function Jadwal() {
  const B = ['Okt', 'Nov', 'Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
  const J: [string, number, number][] = [
    ['Penyusunan proposal', 0, 1],
    ['Validasi dataset dan uji coba awal', 1, 2],
    ['Pengumpulan data empat LLM', 3, 1],
    ['Pelatihan dan pengembangan CARE', 4, 1],
    ['Pengujian dan evaluasi', 5, 2],
    ['Analisis dan penyusunan tesis', 7, 2],
  ]
  return (
    <Slide sec={P} title="Jadwal: Oktober 2026 sampai Juni 2027">
      <div style={{ display: 'grid', gridTemplateColumns: '480px repeat(9, 1fr)', fontSize: 27 }}>
        <span /><span className="mut" style={{ gridColumn: '2 / 5', fontSize: 23 }}>2026</span><span className="mut" style={{ gridColumn: '5 / 11', fontSize: 23 }}>2027</span>
        <span style={{ borderBottom: '3px solid var(--ink)' }} />
        {B.map((b) => <b key={b} style={{ borderBottom: '3px solid var(--ink)', paddingBottom: 10 }}>{b}</b>)}
        {J.map(([n, a, d], i) => (
          <div key={n} style={{ display: 'contents' }}>
            <span style={{ gridRow: i + 3, gridColumn: 1, height: 78, display: 'flex', alignItems: 'center' }}>{n}</span>
            <span style={{ gridRow: i + 3, gridColumn: '1 / 11', borderBottom: '1.5px solid var(--line)' }} />
            <span style={{ gridRow: i + 3, gridColumn: `${a + 2} / ${a + 2 + d}`, background: 'var(--navy)', height: 40, alignSelf: 'center', marginRight: 6 }} />
          </div>
        ))}
      </div>
    </Slide>
  )
}

export function Penutup() {
  return (
    <Slide sec="Penutup" title="Ringkasan">
      <Tabel w={['20%', '80%']} head={['Bagian', 'Isi']}
        rows={[
          ['Masalah', 'Biaya dan kemampuan LLM berbeda, sedangkan LLM harus dipilih sebelum hasil tugas diketahui'],
          ['Metode', 'CARE memprediksi peluang berhasil setiap LLM, lalu memilih LLM termurah yang layak'],
          ['Data', '3.641 tugas pemanggilan fungsi single-turn dari BFCL V4, dijalankan pada empat LLM'],
          ['Evaluasi', 'Macro-F1 untuk RQ1; keandalan dan CPST untuk RQ2'],
        ]} />
      <p style={{ position: 'absolute', bottom: 24, fontSize: 38 }}>Terima kasih. Saya mohon masukan dari Bapak dan Ibu.</p>
    </Slide>
  )
}

const C = 'Cadangan tanya jawab'

export function Istilah() {
  return (
    <Slide sec={C} title="Daftar istilah">
      <Tabel style={{ fontSize: 25, ['--pad' as string]: '12px' }} w={['30%', '70%']} head={['Istilah', 'Arti dalam penelitian ini']}
        rows={[
          ['Alat', 'Fungsi yang dapat dipanggil LLM'],
          ['Estimator', 'Metode pembelajaran mesin yang memprediksi peluang berhasil setiap LLM'],
          ['Layak', 'Batas bawah peluang berhasil suatu LLM pada suatu tugas mencapai ambang λ'],
          ['Keandalan', 'Proporsi tugas yang diselesaikan dengan benar menurut penilai resmi BFCL V4'],
          ['Ambang λ', 'Batas minimum peluang untuk satu tugas, dipakai saat memilih LLM'],
          ['Target relatif', 'Keandalan model acuan dikurangi δ; δ adalah penurunan keandalan yang masih diterima'],
          ['Kalibrasi', 'Penyesuaian agar peluang prediksi sesuai dengan frekuensi keberhasilan'],
          ['LCB', 'Lower confidence bound, yaitu batas bawah peluang berhasil dari pengulangan bootstrap'],
          ['CPST', 'Cost per successful task: rata-rata biaya untuk mendapatkan satu tugas berhasil (total biaya dibagi jumlah tugas berhasil)'],
        ]} />
    </Slide>
  )
}

export function Hipotesis() {
  return (
    <Slide sec={C} title="Hipotesis dan cara pengujiannya" src="CPST: rata-rata biaya untuk satu tugas berhasil. H2a dan H2b hanya dinilai jika keandalan CARE terjaga.">
      <Tabel w={['10%', '52%', '38%']} head={['Kode', 'Hipotesis', 'Ukuran']}
        rows={[
          ['H1a', 'Kalibrasi meningkatkan kesesuaian peluang prediksi dengan hasil', 'Log loss, Brier score, ECE'],
          ['H1b', 'Pada keandalan yang setara, CPST CARE lebih rendah daripada CARE tanpa LCB', 'Selisih CPST berpasangan'],
          ['H2a', 'CPST CARE lebih rendah daripada Always-Astra', 'Batas bawah selang 95% selisih keandalan, dan selisih CPST'],
          ['H2b', 'CARE tidak lebih mahal secara berarti daripada memakai satu LLM termurah yang sudah cukup berhasil', 'Batas atas selang 95% selisih CPST'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        <b>Keandalan terjaga:</b> batas bawah selang kepercayaan 95% dari selisih keandalan CARE dan model acuan tidak kurang dari −δ. Model acuan adalah model tunggal dengan keandalan tertinggi pada data pengembangan.
      </p>
    </Slide>
  )
}

export function Estimator() {
  return (
    <Slide sec={C} title="Tiga estimator dibandingkan untuk memprediksi peluang berhasil">
      <Tabel style={{ fontSize: 25 }} w={['19%', '25%', '25%', '31%']} head={['Estimator', 'Alasan dipilih', 'Keterbatasan', 'Penelitian pendukung']}
        rows={[
          ['Logistic Regression', 'Sederhana dan koefisiennya dapat dibaca', 'Tidak menangkap interaksi antarfitur', 'Sudah dipakai untuk memilih LLM (Uddin & Bauer, 2026)'],
          ['Random Forest', 'Menangkap hubungan nonlinear dan interaksi antarfitur', 'Peluang keluarannya perlu dikalibrasi', 'Terbaik pada router CARGO, selisihnya kecil (Barrak dkk., 2025)'],
          ['CatBoost', 'Menangani fitur numerik dan kategorikal pada data tabel', 'Peluang tidak otomatis terkalibrasi dan lebih sulit ditafsirkan', 'Peringkat rata-rata terbaik dari 19 algoritma pada data tabel (McElfresh dkk., 2023)'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Estimator dipilih berdasarkan <b>log loss</b> pada validasi silang, karena CARE memakai nilai peluangnya. Jika hasilnya setara, dipilih estimator yang paling sederhana.
      </p>
    </Slide>
  )
}

export function Pemulihan() {
  return (
    <Slide sec={C} title="Aturan jika ada masalah saat tugas berjalan" src="Nilai usulan awal. Nilai akhir ditetapkan sebelum final test dan sama untuk semua strategi.">
      <Tabel w={['40%', '60%']} head={['Kejadian', 'Tindakan']}
        rows={[
          ['Gangguan jaringan atau layanan API', 'Diulang paling banyak dua kali pada LLM yang sama'],
          ['Keluaran Luna, Terra, atau Sol tidak sesuai format atau skema fungsi', 'Naik satu tingkat, paling banyak satu kali: Luna ke Terra, Terra ke Sol, atau Sol ke Astra'],
          ['Keluaran Astra, atau keluaran setelah naik tingkat, tetap tidak sesuai', 'Tugas selesai, lalu dinilai'],
          ['LLM tidak memanggil fungsi', 'Dianggap sah, lalu dinilai'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>Seluruh biaya panggilan dihitung, termasuk panggilan ulang dan panggilan yang gagal.</p>
    </Slide>
  )
}
