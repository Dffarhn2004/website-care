import { useEffect, useState } from 'react'
import { Box, Kick, T, Title } from '../ui'

// Ilustrasi: 1 koin = satu panggilan Luna, 4 koin = satu panggilan Astra.
const STEPS = [
  { who: 'Luna', ok: false, coins: 1, note: 'gagal' },
  { who: 'Luna', ok: false, coins: 1, note: 'gagal lagi' },
  { who: 'Luna', ok: false, coins: 1, note: 'gagal lagi' },
  { who: 'Astra', ok: true, coins: 4, note: 'berhasil' },
]
const LOOP = 10

export default function RetryChain() {
  const [t, setT] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setT((v) => (v + 1) % LOOP), 1000)
    return () => clearInterval(id)
  }, [auto])

  const n = Math.min(t, 4)
  const biaya = STEPS.slice(0, n).reduce((s, x) => s + x.coins, 0)
  const selesai = n === 4

  const cw = 320
  const gap = 40
  return (
    <div className="s">
      <Kick>1 · MASALAH</Kick>
      <Title>
        Selalu yang murah: <em>dipanggil berkali-kali</em>
      </Title>

      <Box x={96} y={194} w={1408} h={64} style={{ background: 'var(--soft)', borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 28px', fontSize: 26 }}>
        <span style={{ color: 'var(--mute)', marginRight: 16 }}>Satu tugas:</span>
        <b>Pesan tiket + hotel (4 fungsi)</b>
        <span style={{ marginLeft: 'auto', color: 'var(--ink2)', fontSize: 22 }}>strategi: coba model murah dulu, naik kalau gagal</span>
      </Box>

      {STEPS.map((s, i) => {
        const x = 96 + i * (cw + gap)
        const on = n > i
        const luna = s.who === 'Luna'
        return (
          <div key={i}>
            {i > 0 && (
              <T x={x - gap} y={372} w={gap} size={34} color={on ? 'var(--ink2)' : '#D5DAE5'} style={{ textAlign: 'center', transition: 'color .3s' }}>→</T>
            )}
            <Box x={x} y={288} w={cw} h={206} style={{ borderRadius: 20, background: on ? (luna ? '#EEF4FF' : '#FFF6DA') : '#F7F8FB', border: `3px solid ${on ? (luna ? '#8DB3F2' : '#F2C55C') : 'transparent'}`, padding: '16px 22px', opacity: on ? 1 : 0.35, transition: 'all .35s' }}>
              <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '.1em', color: 'var(--mute)' }}>PERCOBAAN {i + 1}</div>
              <div style={{ fontSize: 32, fontWeight: 700, fontFamily: 'Georgia, serif', color: luna ? 'var(--luna)' : 'var(--astra)', marginTop: 2 }}>{s.who}</div>
              <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6, color: s.ok ? 'var(--ok)' : 'var(--bad)' }}>
                {s.ok ? '✓' : '✗'} {s.note}
              </div>
              <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
                {Array.from({ length: s.coins }).map((_, k) => (
                  <img key={k} src="/assets/icons/coin_3d.png" alt="" style={{ width: 32, height: 32 }} />
                ))}
              </div>
            </Box>
          </div>
        )
      })}

      <Box x={96} y={524} w={1408} h={100} style={{ background: '#fff', borderRadius: 20, boxShadow: '0 10px 30px rgba(15,27,51,.12), 0 2px 5px rgba(15,27,51,.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
        <Stat label="panggilan" v={`${n}×`} warn={n > 1} />
        <Stat label="biaya terkumpul" v={`${biaya} koin`} warn={selesai} />
        <Stat label="bila langsung ke Astra" v="4 koin" />
        <Stat label="pengguna menunggu" v={`${n} putaran`} warn={n > 1} />
      </Box>

      <Box x={96} y={648} w={1408} h={118} style={{ background: 'var(--badL, #FCE3DD)', borderRadius: 20, padding: '14px 28px', fontSize: 24, lineHeight: 1.38 }}>
        <b style={{ color: 'var(--bad)' }}>Lebih buruk lagi:</b> kalau salahnya tampak valid, tidak ada yang mencoba ulang. Contoh nyata dari uji coba (<span className="mono">multiple_136</span>): Luna mengisi <span className="mono">type = "violent crime"</span>, padahal yang benar <span className="mono">"violent"</span>. Format valid, tidak ada error, dan soal tidak pernah naik ke Astra.
      </Box>

      <T x={96} y={790} w={1100} size={34} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
        Jadi model yang tepat harus dipilih di awal.
      </T>
      <button onClick={() => { setAuto((a) => !a); if (!auto) setT(0) }} className="pill" style={{ position: 'absolute', left: 1330, top: 794, fontSize: 20, cursor: 'pointer' }}>
        {auto ? '⏸ Jeda' : '▶ Putar'}
      </button>
      <T x={96} y={846} w={1200} size={19} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Ilustrasi urutan percobaan; 1 koin = satu panggilan Luna, 4 koin = satu panggilan Astra (bukan rasio tarif sebenarnya).
      </T>
    </div>
  )
}

function Stat({ label, v, warn }: { label: string; v: string; warn?: boolean }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 20, color: 'var(--mute)' }}>{label}</div>
      <div style={{ fontSize: 40, fontWeight: 700, fontFamily: 'Georgia, serif', color: warn ? 'var(--bad)' : 'var(--ink)', transition: 'color .3s' }}>{v}</div>
    </div>
  )
}
