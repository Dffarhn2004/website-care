import { useState } from 'react'
import { Box, Kick, Range, T, Title } from '../ui'
import { nf, normInv } from '../lib'

const x0 = 640
const x1 = 1490
const base = 640
const hmax = 300
const X = (v: number) => x0 + ((v - 0.45) / 0.55) * (x1 - x0)
const c2 = (v: number) => nf(v, 2)

export default function LcbInteractive() {
  const [mu, setMu] = useState(0.7) // peluang setelah kalibrasi
  const [sd, setSd] = useState(0.043) // sebaran K tebakan bootstrap
  const [alpha, setAlpha] = useState(5) // persen
  const [lam, setLam] = useState(0.8)

  const lcb = mu + normInv(alpha / 100) * sd
  const layak = lcb >= lam
  const titikLayak = mu >= lam
  const pdf = (v: number) => Math.exp(-((v - mu) ** 2) / (2 * sd * sd))
  const bins = Array.from({ length: 28 }, (_, i) => 0.45 + i * 0.02)

  return (
    <div className="s">
      <Kick>2 · IDE</Kick>
      <Title>
        Bukan sekadar menebak, <em>tapi berhati-hati</em>
      </Title>

      {/* kiri: tiga angka */}
      {[
        { v: '0,90', lab: 'skor mentah', col: 'var(--ink)' },
        { v: c2(mu), lab: 'setelah kalibrasi', col: 'var(--luna)' },
        { v: c2(lcb), lab: 'batas bawah (LCB)', col: layak ? 'var(--ok)' : 'var(--bad)' },
      ].map((it, i) => (
        <div key={i}>
          <T x={96} y={215 + i * 142} w={300} size={80} weight={700} color={it.col} style={{ fontFamily: 'Georgia, serif', lineHeight: 1 }}>
            {it.v}
          </T>
          <T x={96} y={215 + i * 142 + 84} w={340} size={26} color="var(--ink2)">
            {it.lab}
          </T>
        </div>
      ))}
      <T x={96} y={650} w={470} size={21} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Peluang Luna berhasil untuk satu tugas (angka ilustrasi; geser pengaturan di bawah grafik)
      </T>
      <T x={96} y={742} w={500} size={27} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', lineHeight: 1.3 }}>
        Kalibrasi membuat tebakan jujur; LCB membuatnya hati-hati.
      </T>

      {/* kanan: histogram */}
      <T x={x0} y={205} w={800} size={24} weight={700}>
        K tebakan bootstrap: peluang Luna untuk satu tugas
      </T>
      <svg className="a" style={{ left: 0, top: 0, pointerEvents: 'none' }} width={1600} height={900}>
        {bins.map((v) => {
          const h = hmax * pdf(v + 0.01)
          const merah = v + 0.02 <= lcb + 0.01
          return <rect key={v} x={X(v) + 2} y={base - h} width={X(v + 0.02) - X(v) - 4} height={h} rx={5} fill={merah ? '#F2B8AC' : '#B9CEF3'} />
        })}
        <line x1={x0} y1={base} x2={x1} y2={base} stroke="#0F1B33" strokeWidth={3} />
        {[0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map((v) => (
          <g key={v}>
            <line x1={X(v)} y1={base} x2={X(v)} y2={base + 10} stroke="#0F1B33" strokeWidth={3} />
            <text x={X(v)} y={base + 38} fontSize={22} textAnchor="middle" fill="#44506A">
              {nf(v, 1)}
            </text>
          </g>
        ))}
        <line x1={X(lcb)} y1={base - hmax - 40} x2={X(lcb)} y2={base} stroke="#CE4A34" strokeWidth={5} strokeDasharray="14 10" />
        <line x1={X(lam)} y1={base - hmax - 40} x2={X(lam)} y2={base} stroke="#188F61" strokeWidth={5} />
        <polygon points={`${X(0.9)},${base - 24} ${X(0.9) - 14},${base - 50} ${X(0.9) + 14},${base - 50}`} fill="#0F1B33" />
      </svg>
      <T x={X(lcb) - 250} y={base - hmax - 86} w={250} size={28} weight={700} color="var(--bad)" style={{ textAlign: 'right' }}>
        LCB {c2(lcb)}
      </T>
      <T x={X(lcb) - 250} y={base - hmax - 54} w={250} size={20} color="var(--mute)" style={{ textAlign: 'right' }}>
        kuantil ke-{nf(alpha, 0)}%
      </T>
      <T x={X(lam) + 14} y={base - hmax - 86} w={260} size={28} weight={700} color="var(--ok)">
        ambang λ = {c2(lam)}
      </T>
      <T x={X(0.9) - 70} y={base - 98} w={140} size={20} weight={700} style={{ textAlign: 'center' }}>
        mentah 0,90
      </T>

      {/* keputusan */}
      <Box x={1215} y={300} w={285} h={228} style={{ borderRadius: 18, background: layak ? 'var(--okL)' : 'var(--badL)', padding: '14px 18px' }}>
        <div className="b" style={{ fontSize: 25, color: layak ? 'var(--ok)' : 'var(--bad)' }}>
          LCB {c2(lcb)} {layak ? '≥' : '<'} λ {c2(lam)}
        </div>
        <div style={{ fontSize: 21, marginTop: 6, lineHeight: 1.3 }}>{layak ? 'Luna layak, dan lebih murah: tugas diberikan ke Luna.' : 'Luna tidak layak, tugas diberikan ke Astra.'}</div>
        <div style={{ fontSize: 17, marginTop: 10, color: 'var(--ink2)', lineHeight: 1.3 }}>
          Tanpa LCB (hanya tebakan titik {c2(mu)}): {titikLayak ? 'Luna' : 'Astra'}
          {titikLayak !== layak ? ' ← beda keputusan' : ''}
        </div>
      </Box>

      {/* pengaturan */}
      {[
        { x: 640, lab: `Kalibrasi: ${c2(mu)}`, min: 0.5, max: 0.95, step: 0.01, v: mu, set: setMu },
        { x: 855, lab: `Sebaran: ${nf(sd, 3)}`, min: 0.01, max: 0.1, step: 0.002, v: sd, set: setSd },
        { x: 1070, lab: `α: ${nf(alpha, 0)}%`, min: 1, max: 25, step: 1, v: alpha, set: setAlpha },
        { x: 1285, lab: `λ: ${c2(lam)}`, min: 0.5, max: 0.95, step: 0.01, v: lam, set: setLam },
      ].map((c) => (
        <div key={c.x}>
          <T x={c.x} y={700} w={210} size={20} weight={600} color="var(--ink2)">
            {c.lab}
          </T>
          <Range x={c.x} y={742} w={190} min={c.min} max={c.max} step={c.step} value={c.v} onChange={c.set} label={c.lab} />
        </div>
      ))}
      <T x={640} y={790} w={860} size={18} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Data sedikit membuat sebaran tebakan lebar, sehingga LCB turun. Itulah sebabnya CARE bisa lebih hati-hati daripada tebakan titik.
      </T>
    </div>
  )
}
