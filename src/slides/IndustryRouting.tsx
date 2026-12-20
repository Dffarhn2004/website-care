import { useState } from 'react'
import { Box, Kick, Title } from '../ui'
export default function IndustryRouting(){
 const [n,setN]=useState(3)
 const panel={border:'1px solid var(--line)',borderRadius:18,padding:'22px 28px',boxSizing:'border-box' as const}
 return <div className="s">
 <Kick>1 · MASALAH · PERSPEKTIF INDUSTRI</Kick>
 <Title>Peluang dan tantangan <em>model routing</em></Title>
 <Box x={96} y={175} w={680} h={555} style={panel}>
 <div style={{fontSize:20,fontWeight:700,color:'#16865B',letterSpacing:2}}>01 · POTENSI BISNIS</div>
 <div style={{fontSize:34,fontWeight:700,marginTop:12}}><a href="https://cursor.com/blog/router" target="_blank" rel="noreferrer" style={{color:'var(--ink)'}}>Cursor · AI Coding</a></div>
 <div style={{fontSize:24,marginTop:8}}>Pemilihan model otomatis untuk kebutuhan pemrograman.</div>
 <div style={{fontSize:76,fontFamily:'Georgia',fontWeight:700,color:'#16865B',marginTop:20}}>$60 miliar</div>
 <div style={{fontSize:23}}>Nilai ekuitas tersirat dalam akuisisi SpaceX · 2026</div>
 <div style={{borderTop:'1px solid var(--line)',marginTop:20,paddingTop:15,fontSize:38,fontWeight:700}}>$2,3 miliar</div>
 <div style={{fontSize:22}}>Pendanaan Series D · November 2025</div>
 <div style={{background:'#F1F4F9',borderRadius:12,padding:'14px 18px',marginTop:22}}>
 <div style={{fontSize:23,fontWeight:700}}>🔒 Implementasi proprietary</div>
 <div style={{fontSize:21,marginTop:5}}>Mekanisme internal routing tidak sepenuhnya terbuka.</div></div>
 </Box>
 <Box x={804} y={175} w={700} h={555} style={panel}>
 <div style={{fontSize:20,fontWeight:700,color:'#A86C00',letterSpacing:2}}>02 · TANTANGAN TEKNIS</div>
 <div style={{fontSize:34,fontWeight:700,marginTop:12}}><a href="https://github.com/decolua/9router/blob/master/gitbook/content/en/features/combos.md" target="_blank" rel="noreferrer" style={{color:'var(--ink)'}}>9Router · Fusion Combo</a></div>
 <div style={{fontSize:23,marginTop:8}}>Implementasi terbuka: panel model + judge.</div>
 <svg viewBox="0 0 620 250" width="100%" height="250">
 <rect x="220" y="8" width="180" height="35" rx="7" fill="#F1F4F9"/><text x="310" y="31" textAnchor="middle" fontSize="19">1 permintaan</text>
 {Array.from({length:n},(_,i)=>{const x=15+(i+.5)*590/n;const w=Math.min(110,550/n);return <g key={i}><path d={`M310 43 V57 H${x} V75 M${x} 112 V128 H310 V145`} fill="none" stroke="#76829A" strokeWidth="2"/><rect x={x-w/2} y="75" width={w} height="37" rx="6" fill="#DDE8FF" stroke="#2F62D8"/><text x={x} y="99" textAnchor="middle" fontSize="17" fill="#2F62D8">{'M'+(i+1)}</text></g>})}
 <rect x="205" y="145" width="210" height="43" rx="7" fill="#FFEBB8" stroke="#A86C00"/><text x="310" y="172" textAnchor="middle" fontSize="20" fontWeight="700" fill="#A86C00">Judge model +1</text>
 <path d="M310 188 V207" stroke="#76829A" strokeWidth="2"/><rect x="220" y="207" width="180" height="35" rx="7" fill="#F1F4F9"/><text x="310" y="230" textAnchor="middle" fontSize="19">Jawaban akhir</text>
 </svg>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:20}}><span>Jumlah model dalam panel</span><strong>{n}</strong></div>
 <input aria-label="Jumlah model panel" type="range" min={2} max={8} value={n} onChange={e=>setN(Number(e.target.value))} style={{width:'100%',accentColor:'#2F62D8'}}/>
 <div style={{fontSize:34,fontWeight:700,color:'#A86C00'}}>n + 1 = {n+1} panggilan</div>
 <div style={{fontSize:20,marginTop:5}}>Potensi overhead jika satu model sudah mencukupi.</div>
 </Box>
 <Box x={96} y={750} w={1408} h={76} style={{background:'#EDF2FF',borderRadius:12,padding:'14px 24px',boxSizing:'border-box'}}>
 <div style={{fontSize:18,fontWeight:700,color:'#2F62D8'}}>MOTIVASI CARE</div><div style={{fontSize:26,fontWeight:700}}>Bagaimana memilih model yang tepat tanpa menjalankan seluruh kandidat?</div>
 </Box>
 <Box x={96} y={842} w={1408} h={30} style={{fontSize:17,color:'var(--mute)'}}>Sumber: Cursor Series D, SpaceX SEC filing 2026, 9Router Combos. Fusion: jalur normal; jumlah panggilan bukan biaya aktual.</Box>
 </div>
}
