import { useState } from 'react'
import { Box, Kick, Title } from '../ui'

const cards = [
 {x:96,y:185,w:410,h:165,title:'Dataset BFCL V4',value:'4.696',sub:'Tugas awal',detail:'BFCL V4 mencakup 19 kategori berskor dengan total 4.696 tugas.'},
 {x:595,y:185,w:410,h:165,title:'Seleksi single-turn',value:'3.641',sub:'Tugas penelitian',detail:'13 kategori single-turn. Multi-turn, web search, dan memory dikeluarkan: 1.055 tugas.'},
 {x:1094,y:185,w:410,h:165,title:'Pembagian dataset',value:'60/20/20',sub:'Latih · kalibrasi · uji',detail:'2.185 tugas latih, 729 kalibrasi, 727 uji. Pembagian berbasis kelompok; final test disegel.'},
 {x:96,y:405,w:680,h:145,title:'Ekstraksi fitur (X)',value:'39 kolom',sub:'Karakteristik setiap tugas',detail:'34 kolom struktural dan 5 semantik, dihitung sebelum eksekusi. Dataset X 3.641 × 39 telah lulus validasi Phase 1.'},
 {x:824,y:405,w:680,h:145,title:'Eksekusi model (Y)',value:'7.282',sub:'Observasi tugas-model (rencana)',detail:'Setiap tugas direncanakan dijalankan pada Luna dan Astra: 3.641 × 2 observasi dengan label keberhasilan.'},
]
export default function Pipeline(){
 const [sel,setSel]=useState(-1)
 return <div className="s">
 <Kick>3 · PENELITIAN · PERSIAPAN DATA</Kick>
 <Title>Alur <em>persiapan dataset</em></Title>
 <svg className="a" style={{left:0,top:0,pointerEvents:'none'}} width={1600} height={900}>
 <defs><marker id="pipeline-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8C97AD"/></marker></defs>
 {['M515 267 H585','M1014 267 H1084','M1299 350 V377 H436 V397','M1299 377 H1164 V397'].map((p,i)=><path key={i} d={p} fill="none" stroke="#8C97AD" strokeWidth="3" markerEnd="url(#pipeline-arrow)"/>)}
 </svg>
 {cards.map((c,i)=><button key={i} className="a stepbox" onClick={()=>setSel(i)} aria-pressed={sel===i} style={{left:c.x,top:c.y,width:c.w,height:c.h,background:sel===i?'#DDE8FF':i===4?'#E3F3E9':'var(--soft)',borderColor:sel===i?'var(--luna)':'transparent',padding:'14px 22px',textAlign:'left'}}>
 <span style={{fontSize:25,fontWeight:700}}>{c.title}</span>
 <span style={{fontFamily:'Georgia, serif',fontSize:46,fontWeight:700,color:i===4?'#16865B':'var(--luna)',lineHeight:1.05,marginTop:8}}>{c.value}</span>
 <span style={{fontSize:22,color:'var(--ink2)',marginTop:6}}>{c.sub}</span>
 </button>)}
 <button className="a stepbox" onClick={()=>setSel(5)} aria-pressed={sel===5} style={{left:96,top:580,width:1408,height:100,background:sel===5?'#DDE8FF':'var(--soft)',borderColor:sel===5?'var(--luna)':'transparent',padding:'12px 24px',textAlign:'left'}}>
 <span style={{fontSize:25,fontWeight:700,color:'var(--luna)'}}>Pencegahan data leakage <span style={{fontSize:18,fontWeight:400}}>· klik untuk rincian</span></span>
 <span style={{fontSize:23,marginTop:7}}>Tugas serupa ditempatkan pada split yang sama. Jumlah tugas tetap 3.641.</span>
 </button>
 <Box x={96} y={705} w={1408} h={125} style={{background:'#fff',border:'1px solid var(--line)',borderRadius:14,padding:'16px 24px',boxSizing:'border-box',fontSize:24,lineHeight:1.35,display:'flex',alignItems:'center'}}>
 {sel===5?<div><strong>333 kelompok · 1.874 tugas serupa · 1.767 tugas berdiri sendiri.</strong><div>Contoh: tiga variasi soal luas segitiga masuk ke split yang sama, bukan tersebar antara latih dan uji. Tidak ada tugas yang dihapus.</div></div>:sel>=0?cards[sel].detail:'Klik setiap tahap untuk melihat penjelasan. Diagram menunjukkan hubungan konseptual persiapan data.'}
 </Box>
 </div>
}
