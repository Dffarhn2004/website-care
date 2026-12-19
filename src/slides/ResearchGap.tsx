import { Box, Kick, T, Title } from '../ui'

const PAPERS = [
  { name: 'FrugalGPT', author: 'Chen et al. · 2023', method: 'Coba model murah, naik jika hasil kurang baik', limitation: 'Perlu keluaran model untuk menentukan langkah berikutnya', gap: 'Menilai model sebelum dijalankan', url: 'https://arxiv.org/abs/2305.05176' },
  { name: 'RouteLLM', author: 'Ong et al. · 2024', method: 'Belajar dari preferensi antarjawaban', limitation: 'Preferensi belum tentu mencerminkan keberhasilan tugas', gap: 'Memprediksi keberhasilan setiap model', url: 'https://arxiv.org/abs/2406.18665' },
  { name: 'AutoMix', author: 'Aggarwal et al. · 2024', method: 'Model memeriksa jawabannya sendiri', limitation: 'Memerlukan verifikasi tambahan', gap: 'Memilih tanpa memeriksa jawaban terlebih dahulu', url: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/ecda225cb187b40ea8edc1f46b03ffda-Abstract-Conference.html' },
  { name: 'CP-Router', author: 'Su et al. · 2025', method: 'Kendali ketidakpastian statistik', limitation: 'Evaluasi berfokus pada question answering', gap: 'Menguji keandalan pada pemanggilan fungsi', url: 'https://arxiv.org/abs/2505.19970' },
  { name: 'UCCI', author: 'Kotte · 2026', method: 'Mengukur ketidakpastian dari keluaran model', limitation: 'Memerlukan keluaran model terlebih dahulu', gap: 'Menilai ketidakpastian sebelum eksekusi', url: 'https://arxiv.org/abs/2605.18796' },
  { name: 'Switchcraft', author: 'Agarwal et al. · 2026', method: 'Prediksi keberhasilan dengan probabilitas terkalibrasi', limitation: 'Belum memakai batas bawah bootstrap sebagai gerbang kelayakan', gap: 'Menguji manfaat LCB terhadap biaya dan keandalan', url: 'https://arxiv.org/html/2605.07112v2' },
]

export default function ResearchGap() {
  return (
    <div className="s">
      <Kick>1 · MASALAH · TINJAUAN PUSTAKA</Kick>
      <Title>Kesenjangan penelitian dan <em>posisi CARE</em></Title>
      <T x={96} y={157} w={1408} size={26} color="var(--ink2)">
        Bagaimana memilih model yang murah, tetapi tetap dapat diandalkan?
      </T>
      <Box x={96} y={215} w={1408} h={446} style={{ border: '1px solid var(--line)', borderRadius: 18, overflow: 'hidden', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '235px 320px 365px 1fr', background: 'var(--ink)', color: '#fff', minHeight: 50, alignItems: 'center', padding: '0 24px', fontSize: 22, fontWeight: 700 }}>
          <span>Penelitian</span><span>Cara kerja</span><span>Keterbatasan</span><span>Pendekatan CARE</span>
        </div>
        {PAPERS.map((p, i) => (
          <div key={p.name} style={{ display: 'grid', gridTemplateColumns: '235px 320px 365px 1fr', alignItems: 'center', height: 65, padding: '0 24px', borderTop: '1px solid var(--line)', background: i === 5 ? '#EEF4FF' : i % 2 ? '#FAFBFD' : '#fff' }}>
            <div>
              <a href={p.url} target="_blank" rel="noreferrer" style={{ color: i === 5 ? 'var(--luna)' : 'var(--ink)', textDecoration: 'none', fontSize: 24, fontWeight: 700 }}>{p.name}</a>
              <div style={{ fontSize: 17, color: 'var(--ink2)', lineHeight: 1.1 }}>{p.author}{i === 5 ? ' · terdekat' : ''}</div>
            </div>
            <div style={{ fontSize: 20, lineHeight: 1.12, paddingRight: 20 }}>{p.method}</div>
            <div style={{ fontSize: 20, lineHeight: 1.12, paddingRight: 18, color: "var(--ink2)" }}>{p.limitation}</div>
            <div style={{ fontSize: 20, lineHeight: 1.12, fontWeight: i === 5 ? 600 : 400, color: i === 5 ? 'var(--luna)' : 'var(--ink2)' }}>{p.gap}</div>
          </div>
        ))}
      </Box>
      <Box x={96} y={687} w={1408} h={128} style={{ display: 'flex', alignItems: 'center', gap: 28, background: '#EEF4FF', borderLeft: '7px solid var(--luna)', borderRadius: 16, padding: '18px 26px' }}>
        <div style={{ flex: 1 }}>
<div style={{ color: 'var(--luna)', fontWeight: 700, fontSize: 20, marginBottom: 8 }}>RESEARCH GAP</div>
<div style={{ fontSize: 27, fontWeight: 600, lineHeight: 1.2 }}>Apakah mempertimbangkan ketidakpastian estimasi keberhasilan sebelum eksekusi dapat menghasilkan pemilihan model yang lebih hemat dengan keandalan yang sebanding?</div>
</div>
      </Box>
      <T x={96} y={841} w={1380} size={18} color="var(--mute)">Keterbatasan dalam konteks CARE, bukan kelemahan universal. Klik nama paper untuk sumber.</T>
    </div>
  )
}
