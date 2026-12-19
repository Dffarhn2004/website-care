import { useState } from 'react'
import { Box, Kick, Title } from '../ui'
export default function IndustryRouting(){
 const [n,setN]=useState(3)
 return <div className="s">
 <Kick>1 · MASALAH · PERSPEKTIF INDUSTRI</Kick>
 <Title>Pemanfaatan multi-model di <em>industri</em></Title>
 <Box x={96} y={165} w={1408} h={90} style={{display:'flex',gap:20}}>
 <div style={{flex:1,background:'var(--soft)',borderRadius:14,padding:18,fontSize:23}}><a href="https://github.com/decolua/9router/blob/master/gitbook/content/en/features/combos.md" target="_blank" rel="noreferrer" style={{color:'var(--luna)',fontWeight:700}}>9Router · Fusion</a><div>Menggabungkan jawaban beberapa model</div></div>
 <div style={{flex:1,background:'var(--soft)',borderRadius:14,padding:18,fontSize:23}}><a href="https://cursor.com/blog/router" target="_blank" rel="noreferrer" style={{color:'var(--ink)',fontWeight:700}}>Cursor · Router</a><div>Pemilihan model otomatis dalam produk coding</div></div>
 </Box>
 <Box x={96} y={280} w={800} h={450} style={{border:'1px solid var(--line)',borderRadius:16,padding:16}}>
 <svg viewBox="0 0 760 410" width="100%" height="100%">
 <text x="380" y="24" textAnchor="middle" fontSize="23" fontWeight="700" fill="#0F1B33">Alur Fusion (panel + judge)</text>
 <rect x="270" y="42" width="220" height="44" rx="9" fill="#F1F4F9"/><text x="380" y="70" textAnchor="middle" fontSize="21" fill="#0F1B33">1 permintaan</text>
 {Array.from({length:n},(_,i)=>{const x=40+(i+.5)*680/n;const w=Math.min(120,620/n);return <g key={i}><path d={`M380 86 V105 H${x} V130 M${x} 180 V205 H380 V228`} fill="none" stroke="#76829A" strokeWidth="2"/><rect x={x-w/2} y="130" width={w} height="50" rx="8" fill="#DDE8FF" stroke="#2F62D8"/><text x={x} y="160" textAnchor="middle" fontSize={n>6?15:20} fill="#2F62D8">{'M'+(i+1)}</text></g>})}
 <rect x="250" y="228" width="260" height="64" rx="10" fill="#FFEBB8" stroke="#A86C00"/><text x="380" y="254" textAnchor="middle" fontSize="23" fontWeight="700" fill="#A86C00">Judge model</text><text x="380" y="278" textAnchor="middle" fontSize="18" fill="#A86C00">+1 panggilan</text>
 <path d="M380 292 V320" stroke="#76829A" strokeWidth="2"/><rect x="270" y="320" width="220" height="48" rx="9" fill="#F1F4F9"/><text x="380" y="350" textAnchor="middle" fontSize="21" fill="#0F1B33">Jawaban akhir</text>
 </svg></Box>
 <Box x={920} y={280} w={584} h={450} style={{border:'1px solid var(--line)',borderRadius:16,padding:24}}>
 <div style={{fontSize:23,fontWeight:700}}>Jumlah panggilan LLM</div>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:21,marginTop:15}}><span>Model dalam panel</span><strong>{n}</strong></div>
 <input aria-label="Jumlah model panel" type="range" min={2} max={10} value={n} onChange={e=>setN(Number(e.target.value))} style={{width:'100%',accentColor:'#2F62D8'}}/>
 <div style={{fontSize:22,marginTop:18}}>Fusion · n + 1 <strong style={{float:'right',color:'var(--astra)'}}>{n+1} calls</strong></div>
 <div style={{height:25,background:'#FFEBB8',borderRadius:6,marginTop:8}}/>
 <div style={{fontSize:22,marginTop:18}}>CARE · eksekusi awal <strong style={{float:'right',color:'var(--luna)'}}>1 call</strong></div>
 <div style={{height:25,background:'var(--soft)',borderRadius:6,marginTop:8}}><div style={{height:'100%',width:100/(n+1)+'%',background:'#2F62D8',borderRadius:6}}/></div>
 <div style={{fontSize:21,marginTop:22,color:'var(--ink2)'}}>Untuk 1.000 permintaan: <strong>{((n+1)*1000).toLocaleString('id-ID')}</strong> vs <strong>1.000</strong> panggilan awal.</div>
 <div style={{fontSize:18,marginTop:14,color:'var(--mute)'}}>Ilustrasi jalur normal, tanpa retry atau fallback. Jumlah panggilan bukan biaya token aktual.</div>
 </Box>
 <Box x={96} y={748} w={1408} h={76} style={{background:'var(--soft)',borderRadius:12,padding:'17px 24px',fontSize:27,fontWeight:700}}>Apakah setiap tugas benar-benar membutuhkan banyak model?</Box>
 <Box x={96} y={842} w={1408} h={30} style={{fontSize:17,color:'var(--mute)'}}>Sumber: dokumentasi 9Router Combos dan Cursor Router · ilustrasi, bukan hasil eksperimen.</Box>
 </div>
}
