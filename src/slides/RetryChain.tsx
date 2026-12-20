import { useState } from 'react'
import { Box, Kick, Title } from '../ui'

export default function RetryChain(){
 const [retry,setRetry]=useState(2)
 const [escalate,setEscalate]=useState(true)
 const count=retry+1+(escalate?1:0)
 const cost=retry+1+(escalate?100:0)
 const steps=Array.from({length:retry+1},(_,i)=>({name:'Luna',ok:!escalate&&i===retry,cost:1}))
 if(escalate) steps.push({name:'Astra',ok:true,cost:100})
 const gap=24, w=(1408-gap*(steps.length-1))/steps.length
 return <div className="s">
 <Kick>1 · MASALAH · BIAYA EKSEKUSI</Kick>
 <Title>Model murah belum tentu <em>murah hingga tugas selesai</em></Title>
 <Box x={96} y={185} w={1408} h={65} style={{background:'var(--soft)',borderRadius:14,padding:'15px 24px',boxSizing:'border-box',fontSize:25}}><strong>Satu tugas pengguna</strong> · coba model murah, ulangi jika gagal terdeteksi</Box>
 {steps.map((s,i)=><Box key={i} x={96+i*(w+gap)} y={280} w={w} h={170} style={{background:s.name==='Luna'?'#EEF4FF':'#FFF6DA',border:'2px solid '+(s.name==='Luna'?'#93B1E9':'#D6A64F'),borderRadius:14,padding:'16px 12px',boxSizing:'border-box',textAlign:'center'}}>
 <div style={{fontSize:18,color:'var(--mute)'}}>Percobaan {i+1}</div><div style={{fontSize:30,fontWeight:700,color:s.name==='Luna'?'var(--luna)':'var(--astra)',marginTop:8}}>{s.name}</div><div style={{fontSize:24,fontWeight:700,color:s.ok?'var(--ok)':'var(--bad)',marginTop:8}}>{s.ok?'✓ Berhasil':'✗ Gagal'}</div><div style={{fontSize:22,marginTop:8}}>+{s.cost} biaya</div>
 </Box>)}
 {steps.slice(1).map((_,i)=><Box key={i} x={96+(i+1)*(w+gap)-gap} y={343} w={gap} h={35} style={{textAlign:'center',fontSize:24,color:'var(--mute)'}}>→</Box>)}
 <Box x={96} y={480} w={680} h={115} style={{background:'var(--soft)',borderRadius:14,padding:'14px 22px',boxSizing:'border-box'}}>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:24}}><label htmlFor="retry-count">Jumlah pengulangan Luna</label><strong>{retry} retry</strong></div>
 <input id="retry-count" type="range" min={0} max={5} value={retry} onChange={e=>setRetry(Number(e.target.value))} style={{width:'100%',accentColor:'#2F62D8',marginTop:12}}/>
 </Box>
 <Box x={804} y={480} w={700} h={115} style={{background:'var(--soft)',borderRadius:14,padding:'18px 22px',boxSizing:'border-box',fontSize:24}}>
 <label style={{display:'flex',alignItems:'center',gap:14,cursor:'pointer'}}><input type="checkbox" checked={escalate} onChange={e=>setEscalate(e.target.checked)} style={{width:25,height:25,accentColor:'#2F62D8'}}/>Luna tetap gagal → eskalasi ke Astra</label>
 <div style={{fontSize:20,color:'var(--ink2)',marginTop:10}}>{escalate?'Astra diasumsikan berhasil.':'Luna berhasil pada percobaan terakhir.'}</div>
 </Box>
 <Box x={96} y={620} w={1408} h={105} style={{border:'1px solid var(--line)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'space-around'}}>
 {[[String(count)+'×','Total panggilan'],[String(cost)+' satuan','Akumulasi biaya'],[String(count)+' putaran','Eksekusi berurutan']].map(([v,l])=><div key={l} style={{textAlign:'center'}}><div style={{fontSize:38,fontWeight:700,fontFamily:'Georgia',color:'var(--luna)'}}>{v}</div><div style={{fontSize:21,color:'var(--ink2)'}}>{l}</div></div>)}
 </Box>
 <Box x={96} y={750} w={1408} h={70} style={{background:'#EDF2FF',borderRadius:12,padding:'10px 24px',boxSizing:'border-box'}}><div style={{fontSize:27,fontWeight:700}}>Biaya per panggilan ≠ biaya penyelesaian tugas</div><div style={{fontSize:21}}>Pertimbangkan biaya sekaligus peluang keberhasilan model.</div></Box>
 <Box x={96} y={838} w={1408} h={40} style={{fontSize:17,color:'var(--mute)'}}>Ilustrasi retry umum, bukan protokol CARE. Asumsi biaya tetap: Luna 1, Astra 100; bukan rata-rata biaya aktual.</Box>
 </div>
}
