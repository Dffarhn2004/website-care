import { Box, Kick, T, Title } from '../ui'

const PAPERS = [
  { name: 'FrugalGPT', author: 'Chen et al. · 2023', method: 'Cascade dengan skor keluaran', gap: 'Kelayakan model awal tanpa menghasilkan jawaban', url: 'https://arxiv.org/abs/2305.05176' },
  { name: 'RouteLLM', author: 'Ong et al. · 2024', method: 'Routing berbasis preferensi', gap: 'Peluang lulus setiap model, bukan preferensi relatif', url: 'https://arxiv.org/abs/2406.18665' },
  { name: 'AutoMix', author: 'Aggarwal et al. · 2024', method: 'Self-verification dan POMDP', gap: 'Pemilihan model awal tanpa verifikasi keluaran', url: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/ecda225cb187b40ea8edc1f46b03ffda-Abstract-Conference.html' },
  { name: 'CP-Router', author: 'Su et al. · 2025', method: 'Conformal prediction', gap: 'Kendali empiris pada function calling dan pemulihan', url: 'https://arxiv.org/abs/2505.19970' },
  { name: 'UCCI', author: 'Kotte · 2026', method: 'Cascade dengan kalibrasi', gap: 'Ketidakpastian dari fitur pra-eksekusi, bukan token keluaran', url: 'https://arxiv.org/abs/2605.18796' },
  { name: 'Switchcraft', author: 'Agarwal et al. · 2026', method: 'Prediksi keberhasilan tool calling', gap: 'Uji manfaat kalibrasi + bootstrap LCB dan CPST akhir', url: 'https://arxiv.org/abs/2605.07112' },
]

export default function ResearchGap() {
  return (
    <div className="s">
      <Kick>1 · MASALAH · TINJAUAN PUSTAKA</Kick>
      <Title>Di mana <em>posisi CARE?</em></Title>
      <T x={96} y={157} w={1408} size={26} color="var(--ink2)">
        Routing hemat biaya sudah diteliti; apa yang masih perlu diuji pada pemanggilan fungsi?
      </T>
      <Box x={96} y={215} w={1408} h={446} style={{ border: '1px solid var(--line)', borderRadius: 18, overflow: 'hidden', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 425px 1fr', background: 'var(--ink)', color: '#fff', minHeight: 50, alignItems: 'center', padding: '0 24px', fontSize: 22, fontWeight: 700 }}>
          <span>Penelitian</span><span>Pendekatan</span><span>Perbedaan fokus CARE</span>
        </div>
        {PAPERS.map((p, i) => (
          <div key={p.name} style={{ display: 'grid', gridTemplateColumns: '300px 425px 1fr', alignItems: 'center', height: 65, padding: '0 24px', borderTop: '1px solid var(--line)', background: i === 5 ? '#EEF4FF' : i % 2 ? '#FAFBFD' : '#fff' }}>
            <div>
              <a href={p.url} target="_blank" rel="noreferrer" style={{ color: i === 5 ? 'var(--luna)' : 'var(--ink)', textDecoration: 'none', fontSize: 24, fontWeight: 700 }}>{p.name}</a>
              <div style={{ fontSize: 17, color: 'var(--ink2)', lineHeight: 1.1 }}>{p.author}{i === 5 ? ' · terdekat' : ''}</div>
            </div>
            <div style={{ fontSize: 23, lineHeight: 1.18, paddingRight: 20 }}>{p.method}</div>
            <div style={{ fontSize: 22, lineHeight: 1.2, fontWeight: i === 5 ? 600 : 400, color: i === 5 ? 'var(--luna)' : 'var(--ink2)' }}>{p.gap}</div>
          </div>
        ))}
      </Box>
      <Box x={96} y={687} w={1408} h={128} style={{ display: 'flex', alignItems: 'center', gap: 28, background: '#EEF4FF', borderLeft: '7px solid var(--luna)', borderRadius: 16, padding: '18px 26px' }}>
        <div style={{ flex: '0 0 202px' }}>
          <div style={{ color: 'var(--luna)', fontWeight: 700, fontSize: 21, letterSpacing: '.05em' }}>POSISI CARE</div>
          <div style={{ fontSize: 28, fontFamily: 'Georgia, serif', fontWeight: 700, marginTop: 6 }}>Yang diuji</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
          {[
            ['Keberhasilan tugas', 'Label lulus/gagal BFCL V4'],
            ['Kalibrasi + LCB', 'Kelayakan sebelum eksekusi'],
            ['Reliability + CPST', 'Evaluasi setelah pemulihan'],
          ].map(([title, sub]) => (
            <div key={title} style={{ borderLeft: '1px solid #B8CCE9', paddingLeft: 20 }}>
              <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
              <div style={{ fontSize: 20, color: 'var(--ink2)', marginTop: 5, lineHeight: 1.2 }}>{sub}</div>
            </div>
          ))}
        </div>
      </Box>
      <T x={96} y={841} w={1380} size={18} color="var(--mute)">Perbandingan fokus, bukan klaim keunggulan. CARE tidak memberikan jaminan statistik formal. Klik nama paper untuk sumber.</T>
    </div>
  )
}
