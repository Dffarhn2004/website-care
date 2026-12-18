import { Box, Kick, T, Title } from '../ui'

// Nilai asli dari laporan ekstraksi fitur Phase 1 (lima tugas contoh)
const ROWS: [string, number, number, number, number, string][] = [
  ['simple_python_0', 17, 1, 2, 3, '0,8831'],
  ['multiple_0', 25, 2, 4, 9, '0,8723'],
  ['live_parallel_multiple_1-1-0', 2, 4, 6, 9, '0,7631'],
  ['live_irrelevance_121-9-1', 67, 0, 0, 0, 'NA'],
  ['live_relevance_0-0-0', 53, 3, 4, 13, '0,7864'],
]
const COLS = ['kata', 'alat', 'wajib', 'param', 'kemiripan']

export default function FiturContoh() {
  const x0 = 96, wn = 420, wc = 118, wh = 300
  const xf = x0 + wn
  const xh = xf + COLS.length * wc + 20
  const top = 214, hh = 92, rh = 72
  return (
    <div className="s">
      <Kick>3 · PENELITIAN · RINCIAN TEKNIS</Kick>
      <Title>
        Contoh baris dataset: <em>lima soal asli</em>
      </Title>

      <Box x={xf} y={top} w={COLS.length * wc} h={hh + ROWS.length * rh} style={{ background: '#EEF4FF', borderRadius: 16 }} />
      <Box x={xh} y={top} w={wh} h={hh + ROWS.length * rh} style={{ background: '#F2F4F8', borderRadius: 16, border: '2px dashed #B6BFD0' }} />
      <T x={xf} y={top + 10} w={COLS.length * wc} size={22} weight={700} color="var(--luna)" style={{ textAlign: 'center' }}>fitur (wakil dari 39 kolom)</T>
      <T x={xh} y={top + 10} w={wh} size={22} weight={700} color="var(--mute)" style={{ textAlign: 'center' }}>hasil Luna · Astra</T>
      <T x={x0} y={top + 52} size={20} weight={700} color="var(--mute)">soal</T>
      {COLS.map((c, i) => (
        <T key={c} x={xf + i * wc} y={top + 52} w={wc} size={20} weight={600} color="var(--ink2)" style={{ textAlign: 'center' }}>{c}</T>
      ))}

      {ROWS.map((r, k) => {
        const y = top + hh + k * rh
        const na = r[5] === 'NA'
        return (
          <div key={r[0]}>
            <Box x={x0} y={y} w={1408} h={1} style={{ background: 'var(--line)' }} />
            <T x={x0} y={y + 22} w={wn - 10} size={20} style={{ fontFamily: 'Consolas, monospace' }}>{r[0]}</T>
            {r.slice(1, 5).map((v, i) => (
              <T key={i} x={xf + i * wc} y={y + 18} w={wc} size={26} style={{ textAlign: 'center' }}>{v as number}</T>
            ))}
            <T x={xf + 4 * wc} y={y + 18} w={wc} size={26} weight={na ? 700 : 400} color={na ? '#CE4A34' : 'var(--ink)'} style={{ textAlign: 'center' }}>{r[5]}</T>
            <T x={xh} y={y + 22} w={wh} size={21} color="var(--mute)" style={{ textAlign: 'center', fontStyle: 'italic' }}>menyusul (Fase 2)</T>
          </div>
        )
      })}

      <Box x={96} y={top + hh + ROWS.length * rh + 22} w={1408} h={110} style={{ background: 'var(--soft)', borderRadius: 18, padding: '14px 26px', fontSize: 25, lineHeight: 1.38 }}>
        <b style={{ color: '#CE4A34' }}>NA</b> pada <span className="mono">live_irrelevance_121-9-1</span>: soal ini tidak punya alat, jadi tidak ada kemiripan untuk dihitung. Sengaja dikosongkan, <b>bukan nol</b>. Kolom hasil baru terisi setelah soal dijalankan ke kedua model.
      </Box>
      <T x={96} y={836} w={1408} size={19} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        1 baris = 1 soal, total 3.641 baris. Hanya 5 dari 39 kolom yang ditampilkan.
      </T>
    </div>
  )
}
