import { Box, Kick, T, Title } from '../ui'

const PAPERS = [
  { name: 'FrugalGPT', author: 'Chen et al. · 2023', method: 'Coba model murah, naik jika hasil kurang baik', limitation: 'Perlu keluaran model untuk menentukan langkah berikutnya', gap: 'Menilai model sebelum dijalankan', url: 'https://arxiv.org/abs/2305.05176' },
  { name: 'RouteLLM', author: 'Ong et al. · 2024', method: 'Belajar dari preferensi antarjawaban', limitation: 'Preferensi belum tentu mencerminkan keberhasilan tugas', gap: 'Memprediksi keberhasilan setiap model', url: 'https://arxiv.org/abs/2406.18665' },
  { name: 'AutoMix', author: 'Aggarwal et al. · 2024', method: 'Model memeriksa jawabannya sendiri', limitation: 'Memerlukan verifikasi tambahan', gap: 'Memilih tanpa memeriksa jawaban terlebih dahulu', url: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/ecda225cb187b40ea8edc1f46b03ffda-Abstract-Conference.html' },
  { name: 'CP-Router', author: 'Su et al. · 2025', method: 'Kendali ketidakpastian statistik', limitation: 'Evaluasi berfokus pada question answering', gap: 'Menguji keandalan pada pemanggilan fungsi', url: 'https://arxiv.org/abs/2505.19970' },
  { name: 'UCCI', author: 'Kotte · 2026', method: 'Mengukur ketidakpastian dari keluaran model', limitation: 'Memerlukan keluaran model terlebih dahulu', gap: 'Menilai ketidakpastian sebelum eksekusi', url: 'https://arxiv.org/abs/2605.18796' },
  { name: 'Switchcraft', author: 'Agarwal et al. · 2026', method: 'Prediksi keberhasilan dengan probabilitas terkalibrasi', limitation: 'Belum memakai batas bawah bootstrap sebagai gerbang kelayakan', gap: 'Menguji manfaat LCB terhadap biaya dan keandalan', url: 'https://arxiv.org/html/2605.07112v2' },
]

const GROUPS = [
  { title: 'Berbasis hasil eksekusi', papers: [0, 2], method: 'Menilai hasil model setelah eksekusi.', gap: 'Memilih model awal sebelum eksekusi.' },
  { title: 'Berbasis ketidakpastian', papers: [3, 4], method: 'Memanfaatkan ketidakpastian dari keluaran model.', gap: 'Mengestimasi ketidakpastian sebelum eksekusi.' },
  { title: 'Berbasis prediksi', papers: [1, 5], method: 'Memprediksi preferensi atau keberhasilan model sebelum eksekusi.', gap: 'Mempertimbangkan ketidakpastian estimasi melalui bootstrap LCB.' },
]
export default function ResearchGap() {
  const columns = '440px 430px 1fr'
  return (
    <div className="s">
      <Kick>1 · MASALAH · TINJAUAN PUSTAKA</Kick>
      <Title>Kesenjangan penelitian dan <em>posisi CARE</em></Title>
      <T x={96} y={157} w={1408} size={26} color="var(--ink2)">Tiga pendekatan pemilihan model LLM.</T>
      <Box x={96} y={215} w={1408} h={420} style={{border:'1px solid var(--line)',borderRadius:18,overflow:'hidden',background:'#fff'}}>
        <div style={{display:'grid',gridTemplateColumns:columns,background:'var(--ink)',color:'#fff',height:54,alignItems:'center',padding:'0 24px',fontSize:24,fontWeight:700}}>
          <span>Pendekatan</span><span>Cara kerja</span><span>Posisi CARE</span>
        </div>
        {GROUPS.map((g,i)=><div key={g.title} style={{display:'grid',gridTemplateColumns:columns,alignItems:'center',height:121,padding:'0 24px',borderTop:'1px solid var(--line)',background:i===2?'#EEF4FF':i===1?'#FAFBFD':'#fff'}}>
          <div style={{paddingRight:24}}>
            <div style={{fontSize:26,fontWeight:700,marginBottom:7}}>{g.title}</div>
            {g.papers.map(j=><div key={j} style={{fontSize:19,lineHeight:1.3}}>
              <a href={PAPERS[j].url} target="_blank" rel="noreferrer" style={{color:j===5?'var(--luna)':'var(--ink2)',fontWeight:j===5?700:500,textDecoration:'none'}}>{PAPERS[j].name} · {PAPERS[j].author}{j===5?' · terdekat':''}</a>
            </div>)}
          </div>
          <div style={{fontSize:25,lineHeight:1.25,paddingRight:32}}>{g.method}</div>
          <div style={{fontSize:25,lineHeight:1.25,color:i===2?'var(--luna)':'var(--ink2)',fontWeight:i===2?600:400}}>{g.gap}</div>
        </div>)}
      </Box>
      <Box x={96} y={660} w={1408} h={148} style={{display:'flex',alignItems:'center',background:'#EEF4FF',borderLeft:'7px solid var(--luna)',borderRadius:16,padding:'18px 26px'}}>
        <div><div style={{color:'var(--luna)',fontWeight:700,fontSize:20,marginBottom:8}}>RESEARCH GAP</div>
        <div style={{fontSize:28,fontWeight:600,lineHeight:1.25}}>Belum diketahui apakah penggunaan batas bawah estimasi keberhasilan (LCB) dapat menghemat biaya dengan tetap menjaga keandalan pada tugas pemanggilan fungsi.</div></div>
      </Box>
      <T x={96} y={841} w={1380} size={18} color="var(--mute)">Pengelompokan berdasarkan fokus metode; pendekatan dapat saling beririsan. Klik nama paper untuk sumber.</T>
    </div>
  )
}
