import { useState } from 'react'
import { Box, Kick, T, Title } from '../ui'

// Angka asli dari manifests/unified_tasks_single_turn.csv dan split_manifest_single_turn.json
type Step = { no: number; judul: string; angka: string; ket: string; detail: string }

const STEPS: Step[] = [
  { no: 1, judul: 'BFCL V4', angka: '4.696', ket: 'tugas mentah', detail: 'Benchmark BFCL V4 punya 19 kategori berskor, totalnya 4.696 tugas.' },
  { no: 2, judul: 'Pilih single-turn', angka: '3.641', ket: 'tugas terpakai', detail: 'Hanya pemanggilan fungsi satu giliran (13 kategori). Multi-turn, web search, dan memory dibuang: 1.055 tugas.' },
  { no: 3, judul: 'Gabung soal kembar', angka: '333', ket: 'kelompok soal kembar', detail: 'Audit kemiripan menemukan 333 kelompok soal kembar atau hampir kembar (1.874 tugas). Satu kelompok tidak pernah terbelah, supaya tidak muncul di latihan sekaligus di ujian.' },
  { no: 4, judul: 'Hitung fitur', angka: '39', ket: 'kolom X', detail: '34 fitur struktural dan 5 fitur semantik; dihitung sebelum eksekusi. Dataset X 3.641 × 39 telah lulus validasi Phase 1.' },
  { no: 5, judul: 'Jalankan 2 model', angka: '7.282', ket: 'observasi (rencana)', detail: 'Fase berikutnya: setiap soal dijalankan ke Luna dan Astra, menghasilkan 3.641 × 2 observasi dengan label lulus atau gagal.' },
  { no: 6, judul: 'Bagi 60/20/20', angka: '60·20·20', ket: 'latih · kalibrasi · uji', detail: '2.185 / 729 / 727 tugas. Bagian uji disegel dan baru dibuka sekali di akhir.' },
]

export default function Pipeline() {
  const [sel, setSel] = useState(1)
  const bw = 206
  const gap = 34
  const y0 = 230
  const h = 230
  const cur = STEPS[sel]

  return (
    <div className="s">
      <Kick>3 · PENELITIAN · RINCIAN TEKNIS</Kick>
      <Title>
        Dari BFCL mentah <em>ke dataset beku</em>
      </Title>

      <svg className="a" style={{ left: 0, top: 0 }} width={1600} height={900}>
        <defs>
          <marker id="pa" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#8C97AD" />
          </marker>
        </defs>
        {STEPS.slice(0, 5).map((_, i) => {
          const x = 96 + i * (bw + gap) + bw
          return <line key={i} x1={x + 5} y1={y0 + h / 2} x2={x + gap - 5} y2={y0 + h / 2} stroke="#8C97AD" strokeWidth={4} strokeLinecap="round" markerEnd="url(#pa)" />
        })}
      </svg>

      {STEPS.map((s, i) => {
        const x = 96 + i * (bw + gap)
        const on = i === sel
        return (
          <button
            key={s.no}
            className="a stepbox"
            onClick={() => setSel(i)}
            style={{ left: x, top: y0, width: bw, height: h, background: on ? '#DDE8FF' : 'var(--soft)', borderColor: on ? 'var(--luna)' : 'transparent' }}
          >
            <span style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.12, height: 54 }}>{s.judul}</span>
            <span style={{ fontFamily: 'Georgia, serif', fontSize: s.angka.length > 6 ? 36 : 46, fontWeight: 700, color: 'var(--luna)', marginTop: 20, lineHeight: 1 }}>{s.angka}</span>
            <span style={{ fontSize: 21, color: 'var(--ink2)', marginTop: 10, lineHeight: 1.25 }}>{s.ket}</span>
          </button>
        )
      })}

      <Box x={96} y={520} w={1408} h={150} style={{ background: '#fff', borderRadius: 22, boxShadow: '0 10px 30px rgba(15,27,51,.12), 0 2px 5px rgba(15,27,51,.06)', padding: '0 36px', display: 'flex', alignItems: 'center', fontSize: 32, lineHeight: 1.35 }}>
        {cur.detail}
      </Box>

      <T x={96} y={700} w={1000} size={20} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Klik tahap untuk melihat penjelasannya.
      </T>
    </div>
  )
}
