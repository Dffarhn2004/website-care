import { useEffect, useState } from 'react'
import { Box, Kick, T, Title } from '../ui'

// Ilustrasi alur agen; langkah dan nama fungsi hanya contoh, bukan hasil uji coba.
const STEPS = [
  { judul: 'Mencari penerbangan', alat: 'search_flights()' },
  { judul: 'Membandingkan harga dan jam', alat: 'filter_flights()' },
  { judul: 'Mengisi data penumpang', alat: 'fill_passenger()' },
  { judul: 'Memesan dan membayar', alat: 'book_flight()' },
  { judul: 'Tiket terpesan', alat: 'menjawab pengguna' },
]
const LOOP = 14
const MS = 900

export default function AgenticIntro() {
  const [t, setT] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setT((v) => (v + 1) % LOOP), MS)
    return () => clearInterval(id)
  }, [auto])

  const q = t >= 1
  const a = t >= 2
  const goal = t >= 3
  const n = Math.max(0, Math.min(t - 3, STEPS.length))
  const cw = 256
  const gap = 32

  return (
    <div className="s">
      <Kick>1 · MASALAH</Kick>
      <Title>
        Apa itu <em>agentik</em>?
      </Title>

      <T x={96} y={188} w={600} size={22} color="var(--mute)" style={{ fontWeight: 700, letterSpacing: '.1em' }}>LLM BIASA</T>
      <Box x={96} y={222} w={1408} h={88} style={{ background: '#F7F8FB', borderRadius: 20, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 22, fontSize: 28 }}>
        <span style={{ opacity: q ? 1 : 0.25, transition: 'opacity .3s', background: '#fff', borderRadius: 14, padding: '8px 20px', boxShadow: '0 2px 6px rgba(15,27,51,.08)' }}>“Apa ibu kota Bali?”</span>
        <span style={{ color: 'var(--ink2)', fontSize: 34, opacity: a ? 1 : 0.25, transition: 'opacity .3s' }}>→</span>
        <span style={{ opacity: a ? 1 : 0.25, transition: 'opacity .3s', background: '#EEF4FF', borderRadius: 14, padding: '8px 20px' }}>“Denpasar.”</span>
        <span style={{ marginLeft: 'auto', fontSize: 24, color: 'var(--ink2)', opacity: a ? 1 : 0.25, transition: 'opacity .3s' }}>
          <b style={{ fontFamily: 'Georgia, serif', fontSize: 36, color: 'var(--ink)' }}>1</b> panggilan
        </span>
      </Box>

      <T x={96} y={332} w={600} size={22} color="var(--astra)" style={{ fontWeight: 700, letterSpacing: '.1em' }}>AGENTIK</T>
      <Box x={96} y={366} w={1408} h={60} style={{ background: '#FFF6DA', borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 28px', fontSize: 27, opacity: goal ? 1 : 0.3, transition: 'opacity .3s' }}>
        <span style={{ color: 'var(--mute)', marginRight: 14 }}>Tujuan:</span>
        <b>“Pesankan saya tiket pesawat ke Bali.”</b>
        <span style={{ marginLeft: 'auto', fontSize: 24, color: 'var(--ink2)' }}>
          <b style={{ fontFamily: 'Georgia, serif', fontSize: 36, color: n > 1 ? 'var(--bad)' : 'var(--ink)', transition: 'color .3s' }}>{n}</b> panggilan
        </span>
      </Box>

      {STEPS.map((s, i) => {
        const x = 96 + i * (cw + gap)
        const on = n > i
        const last = i === STEPS.length - 1
        return (
          <div key={i}>
            {i > 0 && <T x={x - gap} y={500} w={gap} size={28} color={on ? 'var(--ink2)' : '#D5DAE5'} style={{ textAlign: 'center', transition: 'color .3s' }}>›</T>}
            <Box x={x} y={444} w={cw} h={170} style={{ borderRadius: 18, padding: '14px 18px', background: on ? (last ? '#E7F6EE' : '#fff') : '#F7F8FB', border: `3px solid ${on ? (last ? '#7CCBA5' : '#F2C55C') : 'transparent'}`, boxShadow: on ? '0 6px 18px rgba(15,27,51,.10)' : 'none', opacity: on ? 1 : 0.35, transition: 'all .35s' }}>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '.1em', color: 'var(--mute)' }}>LANGKAH {i + 1}</div>
              <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.2, marginTop: 4, color: last ? 'var(--ok)' : 'var(--ink)' }}>{last ? '✓ ' : ''}{s.judul}</div>
              <div className="mono" style={{ fontSize: 18, marginTop: 10, color: 'var(--ink2)' }}>{s.alat}</div>
            </Box>
          </div>
        )
      })}

      <Box x={96} y={640} w={1408} h={100} style={{ background: '#fff', borderRadius: 20, boxShadow: '0 10px 30px rgba(15,27,51,.12), 0 2px 5px rgba(15,27,51,.06)', display: 'flex', alignItems: 'center', padding: '0 32px', fontSize: 26, lineHeight: 1.38 }}>
        <span>
          <b>LLM biasa menjawab.</b> <b style={{ color: 'var(--astra)' }}>Agentik bertindak:</b> memilih langkah, memakai alat, melihat hasilnya, lalu memutuskan langkah berikutnya sampai tujuan tercapai.
        </span>
      </Box>

      <T x={96} y={766} w={1200} size={32} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
        Biasanya tiap langkah satu panggilan AI, dan tiap panggilan ada tagihannya.
      </T>
      <button onClick={() => { setAuto((v) => !v); if (!auto) setT(0) }} className="pill" style={{ position: 'absolute', left: 1330, top: 770, fontSize: 20, cursor: 'pointer' }}>
        {auto ? '⏸ Jeda' : '▶ Putar'}
      </button>
      <T x={96} y={846} w={1200} size={19} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Ilustrasi alur agen; langkah dan nama fungsi hanyalah contoh.
      </T>
    </div>
  )
}
