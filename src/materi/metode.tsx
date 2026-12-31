import { useState } from 'react'
import { nf, Opsi, Panah, Slide, Tabel } from './kit'

const M = 'Metode'

export function Tahapan() {
  const T: [string, string, string][] = [
    ['Menyiapkan data', 'Memilih tugas single-turn dari BFCL V4', '3.641 tugas'],
    ['Menjalankan LLM', 'Setiap tugas dijalankan pada Luna, Terra, Sol, dan Astra, lalu dinilai', '14.564 hasil lulus atau gagal'],
    ['Menghitung fitur', 'Mengubah permintaan dan definisi alat menjadi angka', '11 fitur struktural dan semantik'],
    ['Melatih estimator', 'Estimator adalah metode pembelajaran mesin yang memprediksi peluang berhasil setiap LLM', 'Model pemilihan LLM (CARE)'],
    ['Menguji', 'Membandingkan CARE dengan strategi pembanding', 'Macro-F1, keandalan, dan biaya'],
  ]
  return (
    <Slide sec={M} title="Penelitian ini dilakukan dalam lima langkah">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', columnGap: 28, marginTop: 30 }}>
        {T.map(([a, b, c], i) => (
          <div key={a} style={{ display: 'grid', gridTemplateRows: '84px 84px 230px auto' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <span style={{ width: 56, height: 56, background: 'var(--navy)', color: '#fff', fontSize: 32, fontWeight: 600, display: 'grid', placeItems: 'center', flex: 'none' }}>{i + 1}</span>
              {i < 4 && <span style={{ marginTop: 16 }}><Panah w={186} /></span>}
            </div>
            <b style={{ fontSize: 30, lineHeight: 1.2 }}>{a}</b>
            <p style={{ fontSize: 26 }}>{b}</p>
            <div style={{ borderTop: '3px solid var(--ink)', paddingTop: 12 }}><div className="lab" style={{ marginBottom: 2 }}>Hasil</div><b style={{ fontSize: 26 }}>{c}</b></div>
          </div>
        ))}
      </div>
    </Slide>
  )
}

export function Dataset() {
  const D: [string, number, boolean][] = [
    ['Single-turn (13 kategori)', 3641, true],
    ['Multi-turn', 800, false],
    ['Memory', 155, false],
    ['Web search', 100, false],
  ]
  return (
    <Slide sec={M} title="Datanya diambil dari BFCL V4"
      src="BFCL: Berkeley Function Calling Leaderboard. Jumlah dihitung dari repositori ShishirPatil/gorilla, commit 6ea57973; total 4.696 tugas pada 19 kategori berskor.">
      <div className="lab">Jumlah tugas</div>
      {D.map(([n, v, on]) => (
        <div key={n} style={{ display: 'grid', gridTemplateColumns: '370px 1fr', alignItems: 'center', height: 66 }}>
          <span style={{ fontWeight: on ? 600 : 400 }}>{n}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: (v / 3641) * 720, height: 42, background: on ? 'var(--navy)' : '#AAB4C1', flex: 'none' }} />
            <b>{nf(v, 0)}</b><span className="mut">{on ? 'dipakai' : 'tidak dipakai'}</span>
          </div>
        </div>
      ))}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 44 }}>
        <div><b>Alasan memakai BFCL</b><p>Setiap tugas memiliki definisi fungsi, kunci jawaban, dan penilai resmi, sehingga hasil lulus atau gagal ditentukan secara objektif.</p></div>
        <div><b>Alasan membatasi pada single-turn</b><p>Kategori lain memerlukan percakapan lanjutan, penyimpanan memori, atau layanan pencarian dari luar.</p></div>
      </div>
    </Slide>
  )
}

export function SingleTurn() {
  const B = ({ who, c, children }: { who: string; c?: string; children: string }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', marginBottom: 14, alignItems: 'baseline' }}>
      <span className="mut" style={{ fontSize: 23 }}>{who}</span>
      <span style={{ background: c ?? 'var(--wash)', padding: '10px 18px', fontSize: 26 }}>{children}</span>
    </div>
  )
  return (
    <Slide sec={M} title="Yang dipakai hanya tugas sekali jawab (single-turn)" src="Percakapan pada slide ini adalah contoh ilustrasi, bukan data BFCL.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72 }}>
        <div>
          <p style={{ fontSize: 32, marginBottom: 20 }}><b>Single-turn</b> <span className="ok">(dipakai)</span></p>
          <B who="Pengguna">Cek cuaca Yogyakarta dan Bandung.</B>
          <B who="LLM" c="var(--okL)">cek_cuaca(kota="Yogyakarta"), cek_cuaca(kota="Bandung")</B>
          <p className="mut" style={{ marginLeft: 130 }}>Selesai, lalu dinilai.</p>
        </div>
        <div>
          <p style={{ fontSize: 32, marginBottom: 20 }}><b>Multi-turn</b> <span className="mut">(tidak dipakai)</span></p>
          <B who="Pengguna">Cek cuaca Yogyakarta.</B>
          <B who="LLM">cek_cuaca(kota="Yogyakarta")</B>
          <B who="Fungsi">Hujan</B>
          <B who="Pengguna">Kalau hujan, batalkan jadwal saya.</B>
          <B who="LLM">batalkan_jadwal()</B>
        </div>
      </div>
      <p className="note" style={{ position: 'absolute', bottom: 34 }}>Satu respons dapat memuat lebih dari satu panggilan fungsi, tetapi tidak ada interaksi lanjutan.</p>
    </Slide>
  )
}

export function Label() {
  const K = ({ children, bg, c }: { children: React.ReactNode; bg: string; c?: string }) => (
    <div style={{ background: bg, color: c, padding: '18px 20px', fontWeight: 600, textAlign: 'center' }}>{children}</div>
  )
  return (
    <Slide sec={M} title="Setiap LLM mengerjakan semua tugas, lalu dinilai">
      <div style={{ display: 'grid', gridTemplateColumns: '330px 90px 270px 90px 290px 90px 1fr', rowGap: 20, alignItems: 'center' }}>
        <div style={{ gridRow: '1 / 5', alignSelf: 'stretch', alignContent: 'center', background: 'var(--wash)', padding: '34px 26px' }}><b>Satu tugas</b><br />permintaan pengguna dan definisi fungsi</div>
        <Panah /><K bg="var(--lunaL)" c="var(--luna)">GPT-6 Luna</K><Panah />
        <div style={{ gridRow: '1 / 5', gridColumn: 5, alignSelf: 'stretch', alignContent: 'center', border: '3px solid var(--ink)', padding: '34px 26px' }}><b>Penilai resmi BFCL</b><br />mencocokkan jawaban dengan kunci</div>
        <Panah /><div>Lulus atau gagal<br /><span className="cl">untuk Luna</span></div>
        <div style={{ gridColumn: 2 }}><Panah /></div><K bg="var(--terraL)" c="var(--terra)">GPT-6.1 Terra</K><Panah />
        <div style={{ gridColumn: 6 }}><Panah /></div><div>Lulus atau gagal<br /><span className="ct">untuk Terra</span></div>
        <div style={{ gridColumn: 2 }}><Panah /></div><K bg="var(--solL)" c="var(--sol)">GPT-6.2 Sol</K><Panah />
        <div style={{ gridColumn: 6 }}><Panah /></div><div>Lulus atau gagal<br /><span className="cs">untuk Sol</span></div>
        <div style={{ gridColumn: 2 }}><Panah /></div><K bg="var(--astraL)" c="var(--astra)">GPT-6.3 Astra</K><Panah />
        <div style={{ gridColumn: 6 }}><Panah /></div><div>Lulus atau gagal<br /><span className="ca">untuk Astra</span></div>
      </div>
      <p style={{ marginTop: 32, fontSize: 38 }}>3.641 tugas × 4 LLM = <b>14.564 hasil</b></p>
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Kunci jawaban hanya dipakai oleh penilai. Kunci jawaban tidak diberikan kepada LLM dan tidak dipakai sebagai fitur.
      </p>
    </Slide>
  )
}

export function Fitur() {
  const K = ({ n, t, c }: { n: string; t: string; c: string }) => (
    <div style={{ background: c, padding: '30px 34px' }}>
      <p style={{ fontSize: 42 }}><b>{n}</b></p>
      <p style={{ fontSize: 30, marginTop: 8 }}>{t}</p>
    </div>
  )
  return (
    <Slide sec={M} title="Dari setiap tugas diambil 11 fitur" src="Contoh: tugas simple_python_276 pada BFCL V4.">
      <div style={{ display: 'grid', gridTemplateColumns: '560px 150px 1fr', alignItems: 'center', marginTop: 50 }}>
        <div style={{ border: '3px solid var(--ink)', padding: '34px 36px' }}>
          <div className="lab">Satu tugas</div>
          <p style={{ fontSize: 36 }}>“Get the working hours of Louvre Museum in Paris.”</p>
          <p className="mut" style={{ marginTop: 20 }}>Alat: pencari jam buka museum</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Panah w={100} /></div>
        <div style={{ display: 'grid', rowGap: 28 }}>
          <K n="8 fitur struktural" t="Bentuk tugas yang bisa dihitung, misalnya jumlah alat." c="var(--wash)" />
          <K n="3 fitur semantik" t="Makna kalimat permintaan dan alatnya." c="var(--okL)" />
        </div>
      </div>
    </Slide>
  )
}

export function Struktural() {
  return (
    <Slide sec={M} title="8 fitur struktural" src="Nilai untuk soal museum: “Get the working hours of Louvre Museum in Paris.” Kata dianggap cocok bila sama persis.">
      <Tabel style={{ fontSize: 30, ['--pad' as string]: '12px' }} w={['40%', '42%', '18%']} head={['Fitur', 'Yang dihitung', 'Soal museum']}
        rows={[
          ['Panjang permintaan', 'Jumlah kata', '9'],
          ['Jumlah alat', 'Alat yang tersedia', '1'],
          ['Jumlah parameter', 'Isian pada semua alat', '3'],
          ['Rasio parameter wajib', 'Isian wajib dibagi semua isian', '0,67'],
          ['Panjang deskripsi alat', 'Jumlah karakter', '57'],
          ['Kecocokan nama alat', 'Kata nama alat yang ada di permintaan', '1,00'],
          ['Kecocokan nama parameter', 'Kata nama isian yang ada di permintaan', '0,33'],
          ['Kedalaman skema', 'Tingkat isian bersarang', '1'],
        ]} />
    </Slide>
  )
}

export function Semantik() {
  return (
    <Slide sec={M} title="3 fitur semantik" src="Encoder: multilingual-e5-small (Wang dkk., 2024). Penggunaan embedding untuk memilih model mengacu pada RouteLLM (Ong dkk., 2024).">
      <Tabel style={{ marginTop: 20 }} w={['38%', '42%', '20%']} head={['Fitur', 'Artinya', 'Bentuknya']}
        rows={[
          ['Vektor permintaan', 'Makna kalimat permintaan', '384 angka'],
          ['Vektor alat', 'Makna definisi alat', '384 angka'],
          ['Kemiripan', 'Seberapa dekat permintaan dengan deskripsi alat', '1 angka'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Makna teks diubah menjadi deretan angka (<i>embedding</i>). Teks yang maksudnya mirip menghasilkan angka yang berdekatan.
      </p>
    </Slide>
  )
}

export function Peluang() {
  const x = (p: number) => 60 + ((p - 0.5) / 0.5) * 1280
  const P = ({ p, y, c, t, a }: { p: number; y: number; c: string; t: string; a: 'start' | 'end' }) => (
    <g><line x1={x(p)} x2={x(p)} y1={y} y2={196} stroke={c} strokeWidth="3" /><circle cx={x(p)} cy={196} r="11" fill={c} />
      <text x={x(p) + (a === 'end' ? 11 : -11)} y={y - 12} textAnchor={a} fontSize="26" fontWeight="600" fill={c}>{t}</text></g>
  )
  return (
    <Slide sec={M} title="Menghitung peluang berhasil tiap LLM" src="Contoh ilustrasi: soal museum yang dikerjakan Luna. Angkanya bukan hasil penelitian.">
      <Tabel w={['28%', '56%', '16%']} head={['Tahap', 'Penjelasan', 'Contoh']}
        rows={[
          ['Peluang awal', 'Keluaran estimator (Logistic Regression, Random Forest, atau CatBoost)', '0,90'],
          ['Peluang terkalibrasi', 'Peluang disesuaikan dengan frekuensi keberhasilan yang teramati', '0,83'],
          ['Batas bawah (LCB)', 'Perhitungan diulang pada banyak sampel data; diambil nilai rendahnya, misalnya persentil ke-5', '0,75'],
        ]} />
      <svg width="1408" height="250" style={{ position: 'absolute', left: 0, bottom: -18 }} role="img" aria-label="Garis peluang 0,5 sampai 1,0 dengan batas bawah 0,75, ambang 0,80, peluang terkalibrasi 0,83, dan peluang awal 0,90">
        <line x1={x(0.5)} x2={x(1)} y1="196" y2="196" stroke="#16202E" strokeWidth="3" />
        {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((v) => <g key={v}><line x1={x(v)} x2={x(v)} y1="196" y2="208" stroke="#16202E" strokeWidth="2" /><text x={x(v)} y="238" textAnchor="middle" fontSize="24" fill="#4A5668">{nf(v, 1)}</text></g>)}
        <P a="end" p={0.75} y={122} c="#1B5FAA" t="Batas bawah 0,75" />
        <P a="start" p={0.83} y={92} c="#4A5668" t="Terkalibrasi 0,83" />
        <P a="start" p={0.9} y={136} c="#4A5668" t="Awal 0,90" />
        <line x1={x(0.8)} x2={x(0.8)} y1="56" y2="196" stroke="#AE2A20" strokeWidth="4" strokeDasharray="10 7" />
        <text x={x(0.8)} y="42" textAnchor="middle" fontSize="26" fontWeight="600" fill="#AE2A20">Ambang λ = 0,80</text>
      </svg>
    </Slide>
  )
}

export function Aturan() {
  const [l, setL] = useState(0.75)
  const [e, setE] = useState(0.82)
  const [s, setS] = useState(0.86)
  const [a, setA] = useState(0.9)
  const [t, setT] = useState(0.8)
  const okL = l >= t - 1e-9
  const okT = e >= t - 1e-9
  const okS = s >= t - 1e-9
  const okA = a >= t - 1e-9
  // Tanpa model layak: LCB tertinggi; di antara yang selisihnya di bawah 0,01 dipilih yang termurah.
  const dekat = (v: number) => Math.max(l, e, s, a) - v < 0.01 - 1e-9
  const pilih = okL ? 'Luna' : okT ? 'Terra' : okS ? 'Sol' : okA ? 'Astra' : dekat(l) ? 'Luna' : dekat(e) ? 'Terra' : dekat(s) ? 'Sol' : 'Astra'
  const r = okL ? 0 : okT ? 1 : okS ? 2 : okA ? 3 : 4
  const G = ({ n, v, set, c, ok }: { n: string; v: number; set: (v: number) => void; c: string; ok: boolean }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr 80px 150px', gap: 20, alignItems: 'center', height: 60, ['--c' as string]: c }}>
      <b style={{ color: c }}>{n}</b>
      <input type="range" aria-label={`Batas bawah ${n}`} min={0.5} max={1} step={0.01} value={v} onChange={(e) => set(Number(e.target.value))} onPointerUp={(e) => e.currentTarget.blur()} />
      <b>{nf(v, 2)}</b><span className={ok ? 'ok' : 'bad'}>{ok ? 'layak' : 'tidak layak'}</span>
    </div>
  )
  const A = [
    ['Luna layak', 'Pilih Luna karena termurah'],
    ['Terra layak, Luna tidak', 'Pilih Terra'],
    ['Sol layak, Luna dan Terra tidak', 'Pilih Sol'],
    ['Hanya Astra yang layak', 'Pilih Astra'],
    ['Tidak ada yang layak', 'Pilih batas bawah tertinggi; jika selisihnya di bawah 0,01, pilih yang termurah'],
  ]
  return (
    <Slide sec={M} title="LLM termurah yang layak akan dipilih" src="Nilai dapat diubah dan hanya contoh ilustrasi. Ambang λ pada penelitian ditetapkan dari data calibration, sebelum final test.">
      <p style={{ marginBottom: 24 }}>CARE memilih LLM termurah yang layak. <b>Layak</b> berarti batas bawah peluang berhasil lebih besar atau sama dengan ambang λ.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '690px 1fr', gap: 72 }}>
        <div>
          <div className="lab">Batas bawah peluang berhasil</div>
          {G({ n: 'Luna', v: l, set: setL, c: 'var(--luna)', ok: okL })}
          {G({ n: 'Terra', v: e, set: setE, c: 'var(--terra)', ok: okT })}
          {G({ n: 'Sol', v: s, set: setS, c: 'var(--sol)', ok: okS })}
          {G({ n: 'Astra', v: a, set: setA, c: 'var(--astra)', ok: okA })}
          <div className="lab" style={{ marginTop: 26 }}>Ambang λ</div>
          <Opsi label="Ambang" value={t} set={setT} items={[[0.8, '0,80'], [0.85, '0,85'], [0.9, '0,90'], [0.95, '0,95']]} />
        </div>
        <div>
          <Tabel w={['46%', '54%']} hl={r} head={['Kondisi', 'Keputusan']} rows={A} />
        </div>
      </div>
      <p style={{ position: 'absolute', bottom: 18, fontSize: 42 }} aria-live="polite">Soal museum ini dikerjakan <span className={pilih === 'Luna' ? 'cl' : pilih === 'Terra' ? 'ct' : pilih === 'Sol' ? 'cs' : 'ca'}>{pilih}</span>.</p>
    </Slide>
  )
}

export function Pembagian() {
  const D: [string, number, number, string, string][] = [
    ['Data training', 2185, 60, 'var(--navy)', 'Melatih dan memilih estimator'],
    ['Data calibration', 729, 20, '#4B6C99', 'Mengalibrasi peluang dan menetapkan ambang λ'],
    ['Final test', 727, 20, '#5B6675', 'Menguji hasil akhir; dipakai satu kali setelah semua aturan ditetapkan'],
  ]
  return (
    <Slide sec={M} title="Datanya dibagi menjadi tiga bagian">
      <div style={{ display: 'flex', gap: 6 }}>
        {D.map(([n, v, p, c]) => (
          <div key={n} style={{ width: `${(v / 3641) * 100}%` }}>
            <div style={{ height: 110, background: c, color: '#fff', padding: '14px 22px', fontSize: 40, fontWeight: 600, display: 'flex', alignItems: 'center' }}>{p}%</div>
          </div>
        ))}
      </div>
      <Tabel style={{ marginTop: 44 }} w={['24%', '16%', '60%']} head={['Bagian', 'Jumlah tugas', 'Kegunaan']} rows={D.map(([n, v, , , k]) => [n, nf(v, 0), k])} />
      <p className="note" style={{ position: 'absolute', bottom: 10 }}>
        Tugas yang sama atau sangat mirip ditempatkan pada bagian yang sama, agar soal final test tidak pernah dilihat saat pelatihan.
      </p>
    </Slide>
  )
}

export function PilihLLM() {
  return (
    <Slide sec={M} title="Empat LLM yang dipakai"
      src="Tarif standar pada daftar model utama OpenAI (developers.openai.com), diakses 26 Desember 2026. Versinya berbeda karena yang dipakai adalah versi yang tercantum pada tanggal tersebut.">
      <Tabel w={['18%', '15%', '15%', '52%']} head={['LLM', 'Token masukan', 'Token keluaran', 'Perbandingan tarif']}
        rows={[
          [<span className="cl">GPT-6 Luna</span>, 'US$0,10', 'US$0,50', <><b>Termurah</b></>],
          [<span className="ct">GPT-6.1 Terra</span>, 'US$1,00', 'US$5,00', '10 kali tarif Luna'],
          [<span className="cs">GPT-6.2 Sol</span>, 'US$2,00', 'US$10,00', '20 kali tarif Luna'],
          [<span className="ca">GPT-6.3 Astra</span>, 'US$8,00', 'US$40,00', <><b>Termahal</b>, 80 kali tarif Luna</>],
        ]} />
      <p className="mut" style={{ marginTop: 18, fontSize: 26 }}>Tarif per 1 juta token.</p>
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Dengan Terra dan Sol, tugas yang tidak layak dikerjakan Luna tidak selalu harus dikerjakan Astra. Hasil penelitian hanya berlaku untuk keempat LLM ini.
      </p>
    </Slide>
  )
}

export function Ambang() {
  return (
    <Slide sec={M} title="Menentukan batas peluang yang cukup"
      src="Rentang calon adalah pilihan rancangan. Di bawah 0,80, peluang gagal dapat melebihi satu dari lima tugas. Di atas 0,95, ambang diperkirakan sulit dipenuhi.">
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 34 }}>
        <b style={{ marginRight: 14 }}>Calon ambang λ</b>
        {['0,80', '0,85', '0,90', '0,95'].map((v) => <span key={v} style={{ border: '2px solid var(--ink)', padding: '8px 26px', fontSize: 32, fontWeight: 600 }}>{v}</span>)}
      </div>
      <Tabel w={['12%', '88%']} head={['Langkah', 'Yang dilakukan']}
        rows={[
          ['1', 'Mencoba setiap calon pada data calibration'],
          ['2', 'Menyisihkan calon yang tidak memenuhi syarat: keandalan, kesalahan kalibrasi, atau jumlah tugas tanpa LLM layak'],
          ['3', 'Memilih calon dengan perkiraan biaya terendah; jika selisihnya di bawah 1%, dipilih ambang yang lebih tinggi'],
          ['4', 'Menetapkan ambang sebelum final test, lalu tidak mengubahnya lagi'],
        ]} />
    </Slide>
  )
}
