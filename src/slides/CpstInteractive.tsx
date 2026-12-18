import { Box, Kick, T, Title } from '../ui'
import { nf } from '../lib'

const CHIPS = ['Always-Efficient', 'Always-Frontier', 'Best Static', 'Random Mix', 'Category Lookup', 'Router titik (≈ RouteLLM)', 'Oracle (acuan)']

type P = { nama: string; biaya: number; ok: number; col: string }

export default function CpstInteractive() {
  const a: P = { nama: 'Kebijakan A', biaya: 100, ok: 80, col: 'var(--ink)' }
  const b: P = { nama: 'Kebijakan B', biaya: 110, ok: 90, col: 'var(--ok)' }
  const cp = (p: P) => p.biaya / p.ok
  const verdict = 'Kebijakan B lebih mahal totalnya, tetapi lebih murah per tugas berhasil.'

  const base = 392
  const sc = 0.9
  const col = (p: P, x: number, win: boolean) => (
    <div key={p.nama}>
      <T x={x} y={205} w={300} size={28} weight={700} color={p.col}>
        {p.nama}
      </T>
      <Box x={x} y={base - p.biaya * sc} w={80} h={p.biaya * sc} style={{ background: '#8DB3F2', borderRadius: '10px 10px 0 0', transition: 'all .2s' }} />
      <Box x={x + 100} y={base - p.ok * sc} w={80} h={p.ok * sc} style={{ background: '#6FCFA2', borderRadius: '10px 10px 0 0', transition: 'all .2s' }} />
      <T x={x - 10} y={base - p.biaya * sc - 34} w={100} size={26} weight={700} style={{ textAlign: 'center', transition: 'top .2s' }}>
        {p.biaya}
      </T>
      <T x={x + 90} y={base - p.ok * sc - 34} w={100} size={26} weight={700} style={{ textAlign: 'center', transition: 'top .2s' }}>
        {p.ok}
      </T>
      <Box x={x - 10} y={base} w={200} h={3} style={{ background: 'var(--ink)' }} />
      <T x={x - 10} y={base + 6} w={100} size={20} color="var(--ink2)" style={{ textAlign: 'center' }}>
        biaya
      </T>
      <T x={x + 90} y={base + 6} w={100} size={20} color="var(--ink2)" style={{ textAlign: 'center' }}>
        berhasil
      </T>
      <T x={x - 10} y={432} w={330} size={32} style={{ fontFamily: 'Georgia, serif' }}>
        {p.biaya} ÷ {p.ok} = <b style={{ color: win ? 'var(--ok)' : p.col }}>{nf(cp(p), 2)}</b>
      </T>
    </div>
  )

  return (
    <div className="s">
      <Kick>3 · PENELITIAN</Kick>
      <Title>
        Diuji <em>secara adil</em> melawan pembanding
      </Title>

      <T x={96} y={205} w={700} size={30} weight={700} color="var(--luna)">
        Biaya per tugas berhasil <span className="mute" style={{ fontSize: 24 }}>(CPST)</span>
      </T>
      <T x={96} y={262} w={700} size={28}>
        <span className="ser" style={{ fontSize: 44 }}>total biaya</span>
        <br />
        <span className="mute" style={{ fontSize: 24 }}>termasuk tugas gagal dan pemulihan</span>
      </T>
      <Box x={96} y={388} w={400} h={3} style={{ background: 'var(--ink)' }} />
      <T x={96} y={404} w={700} size={28}>
        <span className="ser" style={{ fontSize: 44 }}>jumlah tugas berhasil</span>
      </T>
      {col(a, 800, false)}
      {col(b, 1150, true)}
      <T x={96} y={500} w={620} size={27} weight={600} color="var(--ink)" style={{ lineHeight: 1.3 }}>
        {verdict} <i style={{ fontWeight: 400, color: 'var(--mute)', fontSize: 20 }}>(contoh angka)</i>
      </T>

      <Box x={96} y={626} w={1408} h={2} style={{ background: 'var(--line)' }} />
      <T x={96} y={644} w={300} size={24} weight={700}>
        Pembanding
      </T>
      <div className="a" style={{ left: 96, top: 686, width: 1408, display: 'flex', flexWrap: 'wrap', gap: '10px 12px' }}>
        {CHIPS.map((c) => (
          <span key={c} className="pill" style={{ fontSize: 22 }}>
            {c}
          </span>
        ))}
      </div>
      <T x={96} y={808} w={1408} size={22} color="var(--ink2)">
        <b>Syarat klaim hemat:</b> R_CARE ≥ τ_rel = R_ref − δ. Target absolut τ = 0,90 dilaporkan sebagai acuan. Bila CARE tidak lebih baik, hasil itu tetap dilaporkan.
      </T>
    </div>
  )
}
