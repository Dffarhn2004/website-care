import { useState, type ReactElement } from 'react'
import { Box, Kick, T, Title } from '../ui'

const ICON = '/assets/icons/'
// Peluang di bawah ini hanya ilustrasi, bukan hasil eksperimen.
const LAMBDA = 0.9
const TASKS = [
  { judul: 'Luas segitiga', sub: '1 fungsi, 2 parameter', luna: 0.96, astra: 0.97 },
  { judul: 'Pesan tiket + hotel', sub: '4 fungsi, 6 parameter', luna: 0.62, astra: 0.93 },
  { judul: 'Tanya cuaca', sub: 'fungsi tidak relevan', luna: 0.91, astra: 0.92 },
]
const BIRU = '#2F62D8'
const EMAS = '#C79300'
const ABU = '#8C97AD'
const nf2 = (v: number) => v.toFixed(2).replace('.', ',')

function Robot(p: { x: number; y: number; s: number; kind: 'luna' | 'astra' | 'care'; dim?: boolean; label: string; labcol: string }) {
  const bg = p.kind === 'luna' ? 'radial-gradient(circle at 35% 30%,#D6E6FF,#8DB3F2)' : p.kind === 'astra' ? 'radial-gradient(circle at 35% 30%,#FFF0C2,#F2C55C)' : 'radial-gradient(circle at 35% 30%,#FFFFFF,#E3E8F2)'
  const bd = p.kind === 'luna' ? '#6F9BE6' : p.kind === 'astra' ? '#D9A531' : '#0F1B33'
  return (
    <>
      <Box x={p.x} y={p.y} w={p.s} h={p.s} style={{ opacity: p.dim ? 0.3 : 1, transition: 'opacity .25s' }}>
        <div style={{ width: p.s, height: p.s, borderRadius: p.kind === 'astra' ? '28%' : '50%', background: bg, border: `${p.kind === 'care' ? 6 : 4}px solid ${bd}`, boxShadow: '0 10px 26px rgba(15,27,51,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={ICON + 'robot_3d.png'} style={{ width: p.s * 0.7, height: p.s * 0.7 }} alt="" />
        </div>
        {p.kind === 'astra' && (
          <div style={{ position: 'absolute', right: -14, top: -14, width: 46, height: 46, borderRadius: '50%', background: '#fff', boxShadow: '0 4px 10px rgba(15,27,51,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={ICON + 'star_3d.png'} style={{ width: 36 }} alt="" />
          </div>
        )}
      </Box>
      <T x={p.x - 60} y={p.y + p.s + 14} w={p.s + 120} size={26} weight={700} color={p.labcol} style={{ textAlign: 'center', opacity: p.dim ? 0.4 : 1 }}>
        {p.label}
      </T>
    </>
  )
}

export default function CareFlow() {
  const [sel, setSel] = useState<number | null>(null)
  const t = sel === null ? null : TASKS[sel]
  const lunaOk = t ? t.luna >= LAMBDA : false
  const pilih: 'luna' | 'astra' | null = t ? (lunaOk ? 'luna' : 'astra') : null
  const warna = pilih === 'luna' ? BIRU : EMAS

  const cy = (i: number) => 250 + i * 112
  const lines: ReactElement[] = []
  TASKS.forEach((_, i) => {
    const on = sel === i
    lines.push(<line key={'t' + i} x1={556} y1={cy(i)} x2={700} y2={345} stroke={on ? warna : sel === null ? ABU : '#D5DAE5'} strokeWidth={on ? 7 : 4} strokeLinecap="round" markerEnd={on ? `url(#m${pilih})` : undefined} style={{ transition: 'all .25s' }} />)
  })

  return (
    <div className="s">
      <Kick>2 · IDE</Kick>
      <Title>
        Ide saya: <em>CARE</em>, si mandor yang membagi pekerjaan
      </Title>

      <svg className="a" style={{ left: 0, top: 0 }} width={1600} height={900}>
        <defs>
          <marker id="mluna" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={BIRU} /></marker>
          <marker id="mastra" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={EMAS} /></marker>
        </defs>
        {lines}
        <line x1={850} y1={345} x2={1205} y2={262} stroke={pilih === 'luna' ? BIRU : sel === null ? BIRU : '#D5DAE5'} strokeWidth={pilih === 'luna' ? 8 : 5} strokeLinecap="round" markerEnd="url(#mluna)" opacity={pilih === 'astra' ? 0.5 : 1} style={{ transition: 'all .25s' }} />
        <line x1={850} y1={345} x2={1205} y2={465} stroke={pilih === 'astra' ? EMAS : sel === null ? EMAS : '#D5DAE5'} strokeWidth={pilih === 'astra' ? 8 : 5} strokeLinecap="round" markerEnd="url(#mastra)" opacity={pilih === 'luna' ? 0.5 : 1} style={{ transition: 'all .25s' }} />
      </svg>

      {TASKS.map((k, i) => {
        const on = sel === i
        return (
          <button
            key={k.judul}
            className="a"
            onClick={() => setSel(on ? null : i)}
            style={{
              left: 96, top: 200 + i * 112, width: 450, height: 100, borderRadius: 18, textAlign: 'left', cursor: 'pointer', font: 'inherit', padding: '8px 22px', lineHeight: 1.15, overflow: 'hidden',
              background: on ? (lunaOk ? '#DDE8FF' : '#FFF1CC') : 'var(--soft)', border: `3px solid ${on ? warna : 'transparent'}`, transition: 'all .2s',
            }}
          >
            <div style={{ fontSize: 19, color: 'var(--mute)' }}>Tugas {i + 1}</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{k.judul}</div>
            <div className="mono" style={{ fontSize: 19, color: 'var(--mute)', marginTop: 2 }}>{k.sub}</div>
          </button>
        )
      })}

      <Robot x={710} y={270} s={150} kind="care" label="CARE" labcol="var(--ink)" />
      <Robot x={1240} y={190} s={130} kind="luna" label="Luna · murah" labcol="var(--luna)" dim={pilih === 'astra'} />
      <Robot x={1240} y={400} s={130} kind="astra" label="Astra · mahal" labcol="var(--astra)" dim={pilih === 'luna'} />

      {t ? (
        <Box x={590} y={494} w={600} h={128} style={{ background: '#fff', borderRadius: 20, boxShadow: '0 10px 30px rgba(15,27,51,.14), 0 2px 5px rgba(15,27,51,.06)', padding: '12px 26px' }}>
          <div style={{ fontSize: 22, color: 'var(--mute)' }}>Peluang berhasil (ilustrasi) · ambang λ = {nf2(LAMBDA)}</div>
          <div style={{ display: 'flex', gap: 40, marginTop: 4, fontSize: 28, fontWeight: 700 }}>
            <span style={{ color: 'var(--luna)' }}>Luna {nf2(t.luna)} {t.luna >= LAMBDA ? '✓' : '✗'}</span>
            <span style={{ color: 'var(--astra)' }}>Astra {nf2(t.astra)} {t.astra >= LAMBDA ? '✓' : '✗'}</span>
          </div>
          <div style={{ fontSize: 23, marginTop: 6, lineHeight: 1.25 }}>
            {lunaOk ? <>Luna cukup andal dan lebih murah → <b>Luna</b>.</> : <>Luna belum cukup andal → <b>Astra</b>.</>}
          </div>
        </Box>
      ) : (
        <T x={590} y={530} w={600} size={24} color="var(--mute)" style={{ fontStyle: 'italic', textAlign: 'center' }}>
          Klik salah satu tugas untuk melihat ke mana CARE mengirimnya.
        </T>
      )}

      {[
        ['1', 'Membaca tugas', 'teks permintaan dan definisi alat'],
        ['2', 'Menebak peluang berhasil', 'untuk Luna dan untuk Astra'],
        ['3', 'Memilih yang termurah', 'di antara yang diperkirakan cukup andal'],
      ].map(([k, a, c], i) => (
        <div key={k}>
          <T x={96 + i * 480} y={688} w={70} size={64} weight={700} color="var(--luna)" style={{ fontFamily: 'Georgia, serif', lineHeight: 1 }}>{k}</T>
          <T x={96 + i * 480 + 66} y={692} w={390} size={27}>
            <b>{a}</b>
            <br />
            <span className="mute" style={{ fontSize: 24 }}>{c}</span>
          </T>
          {i > 0 && <Box x={96 + i * 480 - 26} y={688} w={2} h={100} style={{ background: 'var(--line)' }} />}
        </div>
      ))}
      <T x={96} y={818} w={1408} size={34} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
        CARE hanya memilih model di awal. Ia tidak mengerjakan tugasnya sendiri.
      </T>
    </div>
  )
}
