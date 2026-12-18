import { useEffect, useState } from 'react'
import { Box, Kick, T, Title } from '../ui'

const ROWS: [string, boolean][] = [
  ['Luas segitiga', true],
  ['Konversi suhu', true],
  ['Cek cuaca Jakarta', true],
  ['Pesan tiket + hotel (4 fungsi)', false],
  ['Kurs mata uang', true],
]
const LOOP = 18 // satu putaran = 18 langkah
const STEP_MS = 800

export default function ReceiptFlow() {
  const [t, setT] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setT((v) => (v + 1) % LOOP), STEP_MS)
    return () => clearInterval(id)
  }, [auto])

  // t 0..5: baris muncul satu per satu (semua ke Astra); t >= 9: baris mudah berpindah ke Luna satu per satu
  const shown = (i: number) => t >= i + 1
  const switched = (i: number) => t >= 9 + i
  const pintar = t >= 9
  const coins = (i: number) => (!shown(i) ? 0 : switched(i) && ROWS[i][1] ? 1 : 4)
  const total = ROWS.reduce((s, _, i) => s + coins(i), 0)

  const pick = (p: 'astra' | 'pintar') => {
    setAuto(false)
    setT(p === 'astra' ? 6 : 14)
  }

  const y0 = 196
  const rh = 78
  return (
    <div className="s">
      <Kick>1 · MASALAH</Kick>
      <Title>
        Selalu yang mahal: <em>soal mudah pun dibayar mahal</em>
      </Title>

      <Box x={96} y={y0} w={760} h={650} style={{ background: '#fff', borderRadius: 8, boxShadow: '0 14px 40px rgba(15,27,51,.16)', border: '2px solid #E7ECF5' }} />
      <T x={136} y={y0 + 26} w={680} size={22} weight={700} color="var(--mute)" style={{ letterSpacing: '.12em' }}>
        STRUK TAGIHAN · {pintar ? 'dipilih sesuai kesulitan' : 'semua ke Astra'}
      </T>

      {ROWS.map(([nama, mudah], i) => {
        const y = y0 + 80 + i * rh
        const low = switched(i) && mudah
        return (
          <div key={nama} style={{ opacity: shown(i) ? 1 : 0, transition: 'opacity .4s' }}>
            <Box x={136} y={y + rh - 4} w={680} h={2} style={{ background: 'var(--line)' }} />
            <T x={136} y={y + 18} w={380} size={25} weight={600}>{nama}</T>
            <T x={500} y={y + 20} w={90} size={19} weight={700} color={mudah ? '#1F9D63' : '#CE4A34'} style={{ background: mudah ? '#E3F6EC' : '#FCE3DD', borderRadius: 6, padding: '2px 10px', textAlign: 'center', width: 'auto' }}>
              {mudah ? 'mudah' : 'sulit'}
            </T>
            <T x={596} y={y + 22} w={70} size={19} weight={700} color={low ? 'var(--luna)' : 'var(--astra)'} style={{ textAlign: 'right', transition: 'color .3s' }}>
              {pintar && shown(i) ? (low ? 'Luna' : 'Astra') : ''}
            </T>
            <div className="a" style={{ left: 680, top: y + 16, display: 'flex', gap: 4 }}>
              {[0, 1, 2, 3].map((k) => (
                <img key={k} src="/assets/icons/coin_3d.png" alt="" style={{ width: 34, height: 34, opacity: k < coins(i) ? 1 : 0.1, filter: k < coins(i) ? 'none' : 'grayscale(1)', transition: 'all .35s' }} />
              ))}
            </div>
          </div>
        )
      })}

      <T x={136} y={y0 + 80 + 5 * rh + 20} w={300} size={30} weight={700}>Total</T>
      <T x={520} y={y0 + 80 + 5 * rh + 6} w={296} size={52} weight={700} color={pintar ? 'var(--ok)' : 'var(--astra)'} style={{ textAlign: 'right', fontFamily: 'Georgia, serif', transition: 'color .3s' }}>
        {total} koin
      </T>
      <T x={136} y={y0 + 80 + 5 * rh + 84} w={680} size={20} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Ilustrasi: 1 koin untuk Luna, 4 koin untuk Astra.
      </T>

      {/* Sisi kanan */}
      <div className="a" style={{ left: 940, top: 200, display: 'flex', gap: 12 }}>
        {(['astra', 'pintar'] as const).map((p) => {
          const on = (p === 'pintar') === pintar
          return (
            <button key={p} onClick={() => pick(p)} className="pill" style={{ fontSize: 22, cursor: 'pointer', fontWeight: 700, background: on ? 'var(--ink)' : '#fff', color: on ? '#fff' : 'var(--ink)', border: '2px solid var(--ink)' }}>
              {p === 'astra' ? 'Semua ke Astra' : 'Dipilih sesuai kesulitan'}
            </button>
          )
        })}
      </div>

      <T x={940} y={300} w={560} size={54} weight={700} style={{ fontFamily: 'Georgia, serif', lineHeight: 1.1 }}>
        {pintar ? (
          <>
            Hemat <span style={{ color: 'var(--ok)' }}>60%</span>, soal sulit tetap aman.
          </>
        ) : (
          <>
            Aman, tapi <span style={{ color: 'var(--astra)' }}>boros</span>.
          </>
        )}
      </T>
      <T x={940} y={500} w={540} size={28} color="var(--ink2)" style={{ lineHeight: 1.4 }}>
        {pintar ? (
          <>Empat soal mudah cukup dikerjakan Luna. Hanya yang benar-benar sulit dikirim ke Astra.</>
        ) : (
          <>
            Banyak tugas sebenarnya cukup dikerjakan model efisien. Mengirim semuanya ke model frontier berarti membayar tarif tertinggi untuk pekerjaan yang tidak membutuhkannya.
          </>
        )}
      </T>

      <button
        onClick={() => { setAuto((a) => !a); if (!auto) setT(0) }}
        className="pill"
        style={{ position: 'absolute', left: 940, top: 780, fontSize: 20, cursor: 'pointer' }}
      >
        {auto ? '⏸ Jeda' : '▶ Putar otomatis'}
      </button>
    </div>
  )
}
