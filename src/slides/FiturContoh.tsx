import { useState } from 'react'
import { Box, Kick, T, Title } from '../ui'
import data from './taskExample.json'
const tabs = ['Input asli', '34 fitur struktural', '5 fitur semantik']
export default function FiturContoh() {
 const [tab,setTab]=useState(0)
 const [full,setFull]=useState(false)
 const [technical,setTechnical]=useState(false)
 const sem=data.semantic
 return <div className="s">
 <Kick>3 · PENELITIAN · RINCIAN TEKNIS</Kick>
 <Title>Transformasi satu tugas menjadi <em>39 fitur</em></Title>
 <T x={96} y={157} w={1408} size={24} color="var(--ink2)">simple_python_0 · satu tugas asli BFCL V4 · hasil ekstraksi Phase 1</T>
 <Box x={96} y={208} w={1408} h={54} style={{display:'flex',gap:12}}>
 {tabs.map((t,i)=><button key={t} onClick={()=>setTab(i)} style={{flex:1,border:'1px solid var(--line)',borderRadius:12,background:tab===i?'var(--luna)':'var(--soft)',color:tab===i?'white':'var(--ink)',fontSize:24,fontWeight:600,cursor:'pointer'}}>{i+1} · {t}</button>)}
 </Box>
 {tab===0 && <>
 <Box x={96} y={285} w={550} h={490} style={{background:'var(--soft)',borderRadius:18,padding:28}}>
 <div style={{fontSize:21,color:'var(--luna)',fontWeight:700}}>INSTRUKSI PENGGUNA</div>
 <div style={{fontSize:34,marginTop:24,lineHeight:1.35}}>{data.task.question[0][0].content}</div>
 <div style={{marginTop:35,fontSize:23,color:'var(--ink2)'}}>17 kata · 1 alat · 3 parameter · 2 wajib</div>
 <div style={{marginTop:24,fontSize:22,color:'var(--ink2)'}}>Label Luna dan Astra belum tersedia pada Phase 1.</div>
 </Box>
 <Box x={670} y={285} w={834} h={490} style={{border:'1px solid var(--line)',borderRadius:18,padding:20,overflow:'auto'}}>
 <div style={{fontSize:22,fontWeight:700,marginBottom:12}}>Skema alat asli (JSON)</div>
 <pre className="mono" style={{fontSize:18,lineHeight:1.3,whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{JSON.stringify(data.task.function,null,2)}</pre>
 </Box></>}
 {tab===1 && <>
 <Box x={96} y={279} w={1408} h={48} style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
 <span style={{fontSize:22,color:'var(--ink2)'}}>34 nilai aktual · 33 numerik + 1 kategorikal</span>
 <button onClick={()=>setTechnical(!technical)} style={{padding:'8px 18px',border:'1px solid var(--line)',borderRadius:12,background:'white',fontSize:20,cursor:'pointer'}}>{technical?'Nama ringkas':'Nama kolom asli'}</button>
 </Box>
 <Box x={96} y={337} w={1408} h={438} style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
 {[data.structural.slice(0,12),data.structural.slice(12,23),data.structural.slice(23)].map((group,i)=><div key={i} style={{border:'1px solid var(--line)',borderRadius:12,overflow:'hidden',padding:'4px 12px'}}>
 {group.map((r,j)=><div key={r.key} title={r.key+' = '+r.value} style={{height:35,display:'flex',alignItems:'center',gap:8,borderBottom:j===group.length-1?'none':'1px solid var(--line)'}}><span style={{flex:1,fontSize:technical?15:19,lineHeight:1.05,overflowWrap:'anywhere'}}>{technical?r.key:r.label}</span><strong style={{fontSize:19,color:'var(--luna)',whiteSpace:'nowrap'}}>{typeof r.value==='number'?Number(r.value.toFixed(6)):r.value}</strong></div>)}
 </div>)}
 </Box></>}
 {tab===2 && <>
 <Box x={96} y={285} w={1408} h={72} style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
 {[['Mean',sem.mean_instruction_tool_similarity],['Max',sem.max_instruction_tool_similarity],['Std',sem.std_instruction_tool_similarity]].map(([label,value])=><div key={label} style={{background:'var(--soft)',borderRadius:12,padding:'10px 20px',display:'flex',alignItems:'center',justifyContent:'space-between'}}><span style={{fontSize:22}}>{label} similarity</span><strong style={{fontSize:30,color:'var(--luna)'}}>{Number(value).toFixed(6)}</strong></div>)}
 </Box>
 <Box x={96} y={374} w={1408} h={48} style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><span style={{fontSize:22,color:'var(--ink2)'}}>Satu alat: mean = max, std = 0</span><button onClick={()=>setFull(!full)} style={{fontSize:20,padding:'8px 18px',border:'1px solid var(--line)',borderRadius:12,background:'white',cursor:'pointer'}}>{full?'Ringkas vektor':'Buka semua 768 nilai'}</button></Box>
 <Box x={96} y={436} w={1408} h={339} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
 {([['Instruction embedding',sem.instruction_embedding],['Tool embedding',sem.tool_embedding]] as const).map(([label,vec])=><div key={label} style={{border:'1px solid var(--line)',borderRadius:14,padding:18,overflow:'auto'}}><div style={{fontSize:25,fontWeight:700}}>{label}</div><div style={{fontSize:20,color:'var(--ink2)',margin:'6px 0 12px'}}>384 dimensi · E5 small</div><div className="mono" style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:7,fontSize:17}}>{vec.slice(0,full?384:24).map((v,i)=><span key={i} title={String(v)}>{i+1}: {v.toFixed(5)}</span>)}</div>{!full&&<div style={{fontSize:19,color:'var(--mute)',marginTop:14}}>24 dari 384 nilai ditampilkan</div>}</div>)}
 </Box></>}
 <T x={96} y={803} w={1408} size={23} weight={600}>1 tugas → 39 kolom → 805 komponen sebelum encoding kategori</T>
 <T x={96} y={849} w={1370} size={17} color="var(--mute)">Sumber: BFCL V4 commit 6ea5797 · artefak Phase 1 run 50282221888 · nilai tampilan dibulatkan</T>
 </div>
}
