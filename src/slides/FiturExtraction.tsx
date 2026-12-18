import { Box, Kick, Title } from '../ui'

function Card(p: { x: number; judul: string; sub: string; angka: string; ket: string; warna: string; bg: string; items: string[] }) {
  return (
    <Box x={p.x} y={318} w={688} h={360} style={{ background: p.bg, borderRadius: 22, borderTop: `8px solid ${p.warna}`, padding: '24px 34px' }}>
      <div style={{ fontSize: 32, fontWeight: 700, color: p.warna }}>{p.judul}</div>
      <div style={{ fontSize: 22, color: 'var(--mute)', marginTop: 2 }}>{p.sub}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 10 }}>
        <span style={{ fontFamily: 'Georgia, serif', fontSize: 70, fontWeight: 700, lineHeight: 1 }}>{p.angka}</span>
        <span style={{ fontSize: 25, color: 'var(--ink2)' }}>{p.ket}</span>
      </div>
      <div style={{ height: 2, background: `${p.warna}33`, margin: '14px 0 12px' }} />
      <div style={{ fontSize: 26, lineHeight: 1.36 }}>{p.items.map((t) => <div key={t}>{t}</div>)}</div>
    </Box>
  )
}

export default function FiturExtraction() {
  return (
    <div className="s">
      <Kick>3 · PENELITIAN · RINCIAN TEKNIS</Kick>
      <Title>
        Satu soal mentah <em>menjadi satu baris angka</em>
      </Title>

      <Box x={96} y={200} w={1408} h={70} style={{ background: 'var(--ink)', borderRadius: 18, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, fontSize: 30 }}>
        <b>3.641 soal BFCL</b>
        <span style={{ opacity: 0.6 }}>·</span>
        <span style={{ fontSize: 26 }}>instruksi + alat + skema alat</span>
      </Box>

      <svg className="a" style={{ left: 0, top: 0 }} width={1600} height={900}>
        <defs>
          <marker id="fa" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#8C97AD" />
          </marker>
        </defs>
        <path d="M800,272 V294 M440,294 H1160" fill="none" stroke="#8C97AD" strokeWidth={4} strokeLinecap="round" />
        <path d="M440,294 V312 M1160,294 V312" stroke="#8C97AD" strokeWidth={4} strokeLinecap="round" markerEnd="url(#fa)" />
        <path d="M440,680 V698 H1160 V680 M800,698 V714" fill="none" stroke="#8C97AD" strokeWidth={4} strokeLinecap="round" markerEnd="url(#fa)" />
      </svg>

      <Card x={96} judul="Struktural" sub="dihitung dengan aturan pasti" angka="34" ket="fitur" warna="#2F62D8" bg="#EEF4FF" items={['Instruksi', 'Alat dan parameter', 'Deskripsi alat', 'Skema alat']} />
      <Card x={816} judul="Semantik" sub="dibaca model embedding E5" angka="3 + 2" ket="angka + vektor" warna="#A86C00" bg="#FFF6DA" items={['Embedding instruksi', 'Embedding alat', 'Kemiripan instruksi–alat']} />

      <Box x={96} y={722} w={1408} h={100} style={{ background: '#fff', borderRadius: 20, boxShadow: '0 10px 30px rgba(15,27,51,.12), 0 2px 5px rgba(15,27,51,.06)', padding: '0 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: 54, fontWeight: 700 }}>39 kolom</span>
          <span style={{ fontSize: 26, color: 'var(--ink2)' }}>digabung per ID tugas</span>
        </div>
        <div style={{ fontSize: 24, color: 'var(--ink2)', textAlign: 'right', lineHeight: 1.3 }}>
          semua dihitung <b>sebelum</b> soal dijalankan
          <br />
          tanpa kategori, tanpa label
        </div>
      </Box>
    </div>
  )
}
