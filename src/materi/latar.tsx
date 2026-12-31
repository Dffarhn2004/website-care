import type { ReactNode } from 'react'
import { nf, Panah, Slide, Tabel } from './kit'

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

/** Satu kalimat besar di bawah isi slide. */
const Inti = ({ children }: { children: ReactNode }) => (
  <p className="note" style={{ position: 'absolute', bottom: 20, fontSize: 36, right: 0 }}>{children}</p>
)

const Kotak = ({ label, children, bg }: { label: string; children: ReactNode; bg?: string }) => (
  <div style={{ background: bg ?? 'var(--wash)', padding: '34px 38px', minHeight: 230 }}>
    <div className="lab">{label}</div>
    <div style={{ fontSize: 38, lineHeight: 1.35 }}>{children}</div>
  </div>
)

export function Agentik() {
  return (
    <Slide sec={LB} title="LLM agentik: tidak hanya menjawab, tetapi juga mengerjakan">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, marginTop: 50 }}>
        <Kotak label="LLM biasa">Ditanya, lalu <b>menjawab</b>.<br /><br />“Museum biasanya buka dari pagi sampai sore.”</Kotak>
        <Kotak label="LLM agentik" bg="var(--okL)">Diminta, lalu <b>mengerjakan</b>.<br /><br />Mengecek jam buka Museum Louvre dengan alat, lalu melaporkan hasilnya.</Kotak>
      </div>
      <Inti>LLM (<i>large language model</i>) adalah mesin di balik AI seperti ChatGPT.</Inti>
    </Slide>
  )
}

export function Langkah() {
  const L = ['Memikirkan langkahnya', 'Memilih alat', 'Memakai alat', 'Membaca hasilnya']
  return (
    <Slide sec={LB} title="LLM agentik bekerja langkah demi langkah" src="Yao dkk. (2023).">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 90 }}>
        {L.map((t, i) => (
          <div key={t} style={{ display: 'contents' }}>
            <div style={{ background: i === 1 || i === 2 ? 'var(--okL)' : 'var(--wash)', width: 270, height: 180, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 20, fontSize: 36, lineHeight: 1.3 }}>{t}</div>
            {i < 3 && <Panah w={70} />}
          </div>
        ))}
      </div>
      <p style={{ textAlign: 'center', marginTop: 50, fontSize: 36 }}>↺ diulang sampai pekerjaannya selesai</p>
      <Inti>Kalau satu langkah salah, langkah berikutnya bisa ikut salah.</Inti>
    </Slide>
  )
}

export function Fungsi() {
  return (
    <Slide sec={LB} title="Penelitian ini melihat satu langkahnya: memakai alat">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 1fr 100px 1fr', alignItems: 'center', marginTop: 50 }}>
        <Kotak label="1. Membaca permintaan">Jam buka Museum Louvre di Paris</Kotak>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Panah w={70} /></div>
        <Kotak label="2. Memilih alat">Pencari jam buka museum</Kotak>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Panah w={70} /></div>
        <Kotak label="3. Mengisi isiannya" bg="var(--okL)">museum = Louvre<br />lokasi = Paris</Kotak>
      </div>
      <Inti>Kalau alat dan isiannya benar, tugasnya <b>berhasil</b>.</Inti>
    </Slide>
  )
}

const LLM4 = [
  ['Luna', 'var(--luna)', 1, 'Paling murah'],
  ['Terra', 'var(--terra)', 10, ''],
  ['Sol', 'var(--sol)', 20, ''],
  ['Astra', 'var(--astra)', 80, 'Paling mahal'],
] as const

export function Pilihan() {
  return (
    <Slide sec={LB} title="LLM-nya ada beberapa, dan harganya berbeda" src="GPT-6 Luna, GPT-6.1 Terra, GPT-6.2 Sol, dan GPT-6.3 Astra. Tarif standar OpenAI, diakses 26 Desember 2026.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36, marginTop: 50 }}>
        {LLM4.map(([n, c, k, ket]) => (
          <div key={n} style={{ borderTop: `8px solid ${c}`, paddingTop: 24 }}>
            <p style={{ fontSize: 40, color: c }}><b>{n}</b></p>
            <p style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.2 }}>{k}×</p>
            <p className="mut">{ket || '\u00a0'}</p>
          </div>
        ))}
      </div>
      <Inti>Angka di atas adalah harga dibandingkan Luna.</Inti>
    </Slide>
  )
}

export function Biaya() {
  return (
    <Slide sec={LB} title="Kalau tugasnya banyak, selisih biayanya besar" src="Perkiraan untuk 100.000 tugas, dengan asumsi 750 token masukan dan 75 token keluaran per tugas.">
      <div style={{ marginTop: 40 }}>
        {LLM4.map(([n, c, k]) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '190px 1fr', alignItems: 'center', height: 100 }}>
            <b style={{ color: c, fontSize: 40 }}>{n}</b>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: k * 12.5, height: 62, background: c, flex: 'none' }} />
              <b style={{ fontSize: 42 }}>US${nf(11.25 * k, 0)}</b>
            </div>
          </div>
        ))}
      </div>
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

function SatuCara({ title, ke, a, b, inti }: { title: string; ke: number[]; a: string; b: string; inti: ReactNode }) {
  return (
    <Slide sec={LB} title={title} src="Gambar ini hanya ilustrasi.">
      <div style={{ display: 'grid', gridTemplateColumns: '620px 1fr', gap: 90, alignItems: 'center', marginTop: 20 }}>
        <div style={{ height: 360 }}><div style={{ transform: 'scale(1.45)', transformOrigin: 'left top' }}><Rute ke={ke} /></div></div>
        <div style={{ fontSize: 42, lineHeight: 1.4 }}><p style={{ marginBottom: 30 }}>{a}</p><p>{b}</p></div>
      </div>
      <Inti>{inti}</Inti>
    </Slide>
  )
}

export const SemuaMahal = () => (
  <SatuCara title="Cara 1: semua tugas ke yang paling mahal" ke={[3, 3, 3, 3]} a="Tugas yang mudah pun dikerjakan Astra." b="Padahal LLM yang lebih murah mungkin sudah bisa." inti={<>Akibatnya <b>boros</b>.</>} />
)

export const SemuaMurah = () => (
  <SatuCara title="Cara 2: semua tugas ke yang paling murah" ke={[0, 0, 0, 0]} a="Biayanya rendah." b="Tetapi ada tugas yang tidak bisa dikerjakan Luna." inti={<>Akibatnya sebagian tugas <b>gagal</b>.</>} />
)

export const PerTugas = () => (
  <SatuCara title="Cara 3: dipilih sesuai tugasnya" ke={[0, 1, 3, 0]} a="Tugas mudah cukup ke yang murah." b="Yang sulit baru ke yang lebih mahal." inti={<>Inilah yang ingin dilakukan penelitian ini.</>} />
)

export function Sulit() {
  return (
    <Slide sec={LB} title="Sulitnya: harus memilih sebelum tahu hasilnya">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px 1fr 130px 1fr', alignItems: 'center', marginTop: 60 }}>
        <Kotak label="Ada tugas">Cek jam buka Museum Louvre</Kotak>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Panah w={90} /></div>
        <Kotak label="Pilih LLM sekarang" bg="var(--lunaL)">Luna? Terra?<br />Sol? Astra?</Kotak>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Panah w={90} /></div>
        <Kotak label="Hasilnya">Baru diketahui setelah dikerjakan</Kotak>
      </div>
    </Slide>
  )
}

export function Rumusan() {
  return (
    <Slide sec="Rumusan masalah dan tujuan" title="Jadi, ini masalahnya">
      <div style={{ fontSize: 44, lineHeight: 1.4, marginTop: 30 }}>
        <p style={{ marginBottom: 30 }}>LLM yang mahal membuat biaya <b>boros</b>.</p>
        <p style={{ marginBottom: 30 }}>LLM yang murah dapat <b>gagal</b> pada sebagian tugas.</p>
        <p>LLM harus dipilih <b>sebelum</b> tugas dijalankan.</p>
      </div>
      <p className="note" style={{ position: 'absolute', bottom: 24, fontSize: 38 }}>
        Karena itu, diperlukan model pemilihan LLM yang dapat <b>menghemat biaya tanpa mengorbankan keberhasilan tugas</b>.
      </p>
    </Slide>
  )
}

export function Tujuan() {
  const T = ({ k, a, t }: { k: string; a: string; t: string }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', padding: '40px 0', borderTop: '2px solid var(--line)' }}>
      <b style={{ fontSize: 44 }}>{k}</b>
      <div><p style={{ fontSize: 44 }}><b>{a}</b></p><p className="mut" style={{ marginTop: 14 }}>{t}</p></div>
    </div>
  )
  return (
    <Slide sec="Rumusan masalah dan tujuan" title="Ada dua tujuan">
      <div style={{ marginTop: 30 }}>
        <T k="RQ1" a="Membuat pemilihnya" t="Merancang model pemilihan LLM berdasarkan karakteristik tugas dan mengevaluasi ketepatan prediksinya." />
        <T k="RQ2" a="Mengukur hematnya" t="Mengukur penghematan biaya dengan tetap menjaga keandalan, dibandingkan strategi pemilihan LLM lain." />
      </div>
    </Slide>
  )
}

const PT = 'Penelitian terdahulu'

export function Terdahulu() {
  return (
    <Slide sec={PT} title="Penelitian lain yang mirip"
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
    <Slide sec="Metode" title="11 fitur yang dipakai dan acuannya"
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
