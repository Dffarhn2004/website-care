import { useState } from 'react'
import { nf, Opsi, Panah, Slide, Tabel } from './kit'

const LB = 'Latar belakang'

export function Judul() {
  return (
    <section className="s" aria-label="Judul">
      <div style={{ position: 'absolute', inset: '0 0 330px 0', background: 'var(--navy)', color: '#fff', padding: '92px 96px' }}>
        <div style={{ fontSize: 26, opacity: 0.85 }}>Seminar Proposal Tesis</div>
        <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.14, marginTop: 34, width: 1330, letterSpacing: '-.015em' }}>
          Perutean Model Adaptif Berbasis Kendala Keandalan untuk Sistem LLM Agentik
        </div>
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 626, display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: 48, fontSize: 27 }}>
        <div><div className="lab">Mahasiswa</div><b>Muhammad Daffa Raihan</b><br />25917045</div>
        <div><div className="lab">Pembimbing</div>Ahmad Fathan Hidayatullah, S.T., M.Cs., Ph.D.<br />Dr. Syarif Hidayat, S.Kom., M.I.T.</div>
        <div><div className="lab">Program</div>Magister Informatika<br />Universitas Islam Indonesia</div>
      </div>
    </section>
  )
}

export function Fungsi() {
  return (
    <Slide sec={LB} title="Pemanggilan fungsi: LLM memilih fungsi dan mengisi parameter" src="Contoh: tugas simple_python_0 pada BFCL V4.">
      <div style={{ display: 'grid', gridTemplateColumns: '560px 1fr 560px', alignItems: 'center' }}>
        <div>
          <div className="lab">Permintaan pengguna</div>
          <div className="code" style={{ fontFamily: 'inherit', fontSize: 27 }}>“Find the area of a triangle with a base of 10 units and height of 5 units.”</div>
          <div className="lab" style={{ marginTop: 26 }}>Fungsi yang tersedia</div>
          <div className="code">{'calculate_triangle_area(\n  base: integer, wajib\n  height: integer, wajib\n  unit: string, opsional\n)'}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <Panah w={62} /><b style={{ fontSize: 34 }}>LLM</b><Panah w={62} />
        </div>
        <div>
          <div className="lab">Panggilan fungsi yang dihasilkan</div>
          <div className="code" style={{ fontSize: 29, background: 'var(--okL)' }}>{'calculate_triangle_area(\n  base = 10,\n  height = 5\n)'}</div>
          <p style={{ marginTop: 26 }}>Hasil dinilai <b>benar</b> jika fungsi dan nilai parameternya sesuai.</p>
        </div>
      </div>
      <p className="note" style={{ position: 'absolute', bottom: 0 }}>
        Sistem agentik menyelesaikan pekerjaan melalui beberapa pemanggilan fungsi. Penelitian ini menguji satu langkah dasarnya. Pada slide berikutnya, fungsi juga disebut alat.
      </p>
    </Slide>
  )
}

export function Biaya() {
  const [n, setN] = useState(100000)
  const luna = (n * (750 * 0.1 + 75 * 0.5)) / 1e6
  const terra = luna * 10
  const sol = luna * 20
  const astra = luna * 80
  const Baris = ({ nama, c, v, w }: { nama: string; c: string; v: number; w: number }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', alignItems: 'center', height: 58 }}>
      <b style={{ color: c }}>{nama}</b>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: w, height: 40, background: c, flex: 'none' }} />
        <b style={{ fontSize: 34 }}>US${nf(v, 2)}</b>
      </div>
    </div>
  )
  return (
    <Slide sec={LB} title="Tarif Astra 80 kali tarif Luna"
      src="Tarif standar pada daftar model utama OpenAI (developers.openai.com), diakses 26 Desember 2026. Asumsi perhitungan: 750 token masukan dan 75 token keluaran per tugas.">
      <Tabel num style={{ ['--pad' as string]: '9px' }} w={['40%', '30%', '30%']} head={['Tarif per 1 juta token', 'Token masukan', 'Token keluaran']}
        rows={[[<span className="cl">GPT-6 Luna</span>, 'US$0,10', 'US$0,50'], [<span className="ct">GPT-6.1 Terra</span>, 'US$1,00', 'US$5,00'], [<span className="cs">GPT-6.2 Sol</span>, 'US$2,00', 'US$10,00'], [<span className="ca">GPT-6.3 Astra</span>, 'US$8,00', 'US$40,00']]} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, margin: '26px 0 8px' }}>
        <b>Perkiraan biaya untuk</b>
        <Opsi label="Jumlah tugas" value={n} set={setN} items={[[1000, '1.000 tugas'], [10000, '10.000 tugas'], [100000, '100.000 tugas']]} />
      </div>
      <Baris nama="Luna" c="var(--luna)" v={luna} w={12.5} />
      <Baris nama="Terra" c="var(--terra)" v={terra} w={125} />
      <Baris nama="Sol" c="var(--sol)" v={sol} w={250} />
      <Baris nama="Astra" c="var(--astra)" v={astra} w={1000} />
    </Slide>
  )
}

/** Empat tugas dihubungkan ke LLM yang dipilih. ke[i] = 0 untuk Luna, 1 untuk Terra, 2 untuk Sol, 3 untuk Astra. */
function Rute({ ke }: { ke: number[] }) {
  const M = [['Luna', '#1B5FAA', 28], ['Terra', '#6B3FA0', 89], ['Sol', '#5F6B1E', 150], ['Astra', '#A94C08', 211]] as const
  return (
    <svg width="420" height="240" role="img" aria-label={`Tugas 1 sampai 4 dikirim ke ${ke.map((k) => M[k][0]).join(', ')}`}>
      {ke.map((k, i) => {
        const y = 30 + i * 60
        return (
          <g key={i}>
            <line x1="124" y1={y} x2="276" y2={M[k][2] + (i - 1.5) * 7} stroke={M[k][1]} strokeWidth="4" />
            <rect x="0" y={y - 22} width="124" height="44" fill="#F2F4F7" />
            <text x="62" y={y + 8} textAnchor="middle" fontSize="23" fill="#16202E">Tugas {i + 1}</text>
          </g>
        )
      })}
      {M.map(([n, c, y], j) => {
        const on = ke.includes(j)
        return (
          <g key={n}>
            <rect x="276" y={y - 25} width="130" height="50" fill={on ? c : '#fff'} stroke={on ? c : '#C6CED8'} strokeWidth="3" />
            <text x="341" y={y + 10} textAnchor="middle" fontSize="26" fontWeight="600" fill={on ? '#fff' : '#4A5668'}>{n}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function Masalah() {
  const K: [string, number[], string, string][] = [
    ['Semua tugas ke Astra', [3, 3, 3, 3], 'Tinggi untuk setiap tugas, termasuk tugas yang mudah', 'Belum tentu berhasil pada semua tugas'],
    ['Semua tugas ke Luna', [0, 0, 0, 0], 'Rendah untuk setiap tugas', 'Gagal pada tugas yang tidak mampu diselesaikan Luna'],
    ['LLM dipilih untuk setiap tugas', [0, 1, 3, 0], 'Lebih tinggi hanya pada tugas yang memerlukan LLM lebih mahal', 'Bergantung pada ketepatan pemilihan'],
  ]
  return (
    <Slide sec={LB} title="Memakai satu LLM untuk semua tugas memiliki kelemahan">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 46 }}>
        {K.map(([j, ke, b, h], i) => (
          <div key={j} style={{ borderTop: `6px solid ${i === 2 ? 'var(--ink)' : 'var(--line)'}`, paddingTop: 16 }}>
            <p style={{ fontSize: 30, marginBottom: 22 }}><b>{j}</b></p>
            <Rute ke={ke} />
            <p style={{ marginTop: 22, fontSize: 26, minHeight: 106 }}><span className="mut">Biaya:</span> {b}</p>
            <p style={{ fontSize: 26 }}><span className="mut">Hasil:</span> {h}</p>
          </div>
        ))}
      </div>
      <p className="note" style={{ position: 'absolute', bottom: -28 }}>
        Kesulitannya: LLM harus dipilih <b>sebelum</b> tugas dijalankan, ketika hasilnya belum diketahui.
      </p>
    </Slide>
  )
}

export function Rumusan() {
  const R = ({ k, q, t }: { k: string; q: string; t: string }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', padding: '0 0 30px', marginBottom: 30, borderBottom: '1.5px solid var(--line)' }}>
      <b style={{ fontSize: 40, lineHeight: 1.15 }}>{k}</b>
      <div><div style={{ fontSize: 35, lineHeight: 1.28 }}>{q}</div><div className="mut" style={{ marginTop: 12 }}>Tujuan: {t}</div></div>
    </div>
  )
  return (
    <Slide sec="Rumusan masalah dan tujuan" title="Penelitian ini menjawab dua pertanyaan">
      <R k="RQ1" q="Bagaimana merancang model pemilihan LLM berdasarkan karakteristik tugas?"
        t="merancang model pemilihan LLM berdasarkan karakteristik tugas dan mengevaluasi ketepatan prediksinya." />
      <R k="RQ2" q="Sejauh mana model tersebut dapat menghemat biaya dengan tetap menjaga keandalan dibandingkan strategi pemilihan LLM lain?"
        t="mengukur penghematan biaya dan keandalan model tersebut terhadap strategi pemilihan LLM lain." />
      <p><b>Keandalan</b> adalah proporsi tugas yang diselesaikan dengan benar menurut penilai resmi BFCL V4.</p>
    </Slide>
  )
}

const PT = 'Penelitian terdahulu'

export function Terdahulu() {
  return (
    <Slide sec={PT} title="Data masukan router pada penelitian terdahulu"
      src="Ding dkk. (2024); Ong dkk. (2024); Agarwal dkk. (2026); Zhao dkk. (2026).">
      <Tabel hl={4} w={['29%', '34%', '37%']} head={['Penelitian', 'Masukan', 'Fitur tambahan selain teks']}
        rows={[
          ['Hybrid LLM (memilih LLM)', 'Teks permintaan', 'Tidak ada'],
          ['RouteLLM (memilih LLM)', 'Teks permintaan', 'Tidak ada'],
          ['Switchcraft (memilih LLM)', 'Teks permintaan, nama fungsi dan parameter, riwayat percakapan', 'Panjang teks, jumlah alat, jumlah giliran'],
          ['Zhao dkk. (memilih alat)', 'Permintaan dan definisi alat', 'Kecocokan permintaan dengan alat dan bentuk skema'],
          ['CARE (memilih LLM)', 'Teks permintaan dan definisi alat', 'Fitur Zhao dkk., panjang permintaan, dan kedalaman skema'],
        ]} />
    </Slide>
  )
}

export function Tambahan() {
  return (
    <Slide sec={PT} title="CARE memakai 11 fitur yang mengacu pada penelitian terdahulu"
      src="Zhao dkk. (2026); Agarwal dkk. (2026); Yu dkk. (2026); Ong dkk. (2024); Ding dkk. (2024).">
      <Tabel w={['32%', '68%']} head={['Acuan', 'Fitur yang dipakai']}
        rows={[
          ['Zhao dkk. (7 fitur)', 'Jumlah alat, jumlah parameter, rasio parameter wajib, panjang deskripsi alat, kecocokan nama alat, kecocokan nama parameter, kemiripan permintaan dengan deskripsi alat'],
          ['Switchcraft (2 fitur)', 'Panjang permintaan dan makna definisi alat'],
          ['ParamBench (1 fitur)', 'Kedalaman skema'],
          ['RouteLLM dan Hybrid LLM (1 fitur)', 'Makna permintaan'],
        ]} />
      <p className="note" style={{ position: 'absolute', bottom: 24 }}>
        Zhao dkk. memakai fitur tersebut untuk memilih alat, bukan LLM. Karena itu, manfaatnya diuji dengan membandingkan fitur struktural saja, fitur semantik saja, dan gabungan keduanya.
      </p>
    </Slide>
  )
}
