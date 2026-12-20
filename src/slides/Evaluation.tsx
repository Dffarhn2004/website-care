import { Box, Kick, Title, T } from '../ui'
const colors = ['#2F62D8','#A86C00','#16865B']
const backgrounds = ['#EDF2FF','#FFF5DB','#E6F5EE']
export function EvaluationMetrics(){
 return <div className="s">
 <Kick>3 · PENELITIAN · EVALUASI 1/2</Kick>
 <Title>Metrik <em>keberhasilan CARE</em></Title>
 <T x={96} y={160} size={26}>Apa yang diukur untuk menilai kualitas dan efisiensi routing?</T>
 {[
 {head:'01 · Metrik utama',items:[['CPST','Total biaya ÷ jumlah tugas berhasil'],['Keandalan (R)','Jumlah tugas berhasil ÷ seluruh tugas yang dinilai']],foot:'Biaya lebih rendah, keandalan tetap terjaga.'},
 {head:'02 · Kualitas prediksi',items:[['Log loss','Menilai kesalahan probabilitas, terutama prediksi yakin tetapi salah.'],['Brier score','Rata-rata kuadrat selisih probabilitas dan label aktual.']],foot:'Semakin kecil, semakin baik.'},
 {head:'03 · Metrik pendukung',items:[['Total biaya','Biaya ekuivalen API, termasuk pemulihan.'],['Waktu penyelesaian','Rata-rata, median, p90 dan p95.']],foot:'Menjelaskan dampak operasional.'}
 ].map((p,i)=><Box key={p.head} x={96+i*478} y={225} w={452} h={465} style={{background:backgrounds[i],borderTop:'7px solid '+colors[i],borderRadius:18,padding:'24px 28px',boxSizing:'border-box',display:'flex',flexDirection:'column'}}>
 <div style={{fontSize:25,fontWeight:700,color:colors[i]}}>{p.head}</div>
 {p.items.map(([n,v])=><div key={n} style={{marginTop:24}}><div style={{fontSize:30,fontWeight:700,fontFamily:'Georgia'}}>{n}</div><div style={{fontSize:24,lineHeight:1.3,marginTop:8}}>{v}</div></div>)}
 <div style={{marginTop:'auto',borderTop:'1px solid '+colors[i]+'44',paddingTop:12,fontSize:21,color:colors[i],fontWeight:600}}>{p.foot}</div>
 </Box>)}
 <Box x={96} y={720} w={1408} h={96} style={{background:'#F1F4F9',borderRadius:14,padding:'16px 24px',boxSizing:'border-box'}}>
 <div style={{fontSize:24,fontWeight:700}}>Fokus utama: CPST dan keandalan harus dinilai bersama.</div><div style={{fontSize:22,marginTop:7}}>Selanjutnya, metrik yang sama digunakan untuk membandingkan CARE dengan strategi lain.</div></Box>
 </div>
}
export function EvaluationBaselines(){
 return <div className="s">
 <Kick>3 · PENELITIAN · EVALUASI 2/2</Kick>
 <Title>Strategi pembanding dan <em>kriteria keberhasilan</em></Title>
 <T x={96} y={160} size={25}>Seluruh strategi diuji pada tugas dan aturan pemulihan yang sama.</T>
 <Box x={96} y={220} w={680} h={430} style={{background:'#F1F4F9',borderRadius:18,padding:'24px 30px',boxSizing:'border-box'}}>
 <div style={{fontSize:28,fontWeight:700}}>Strategi pembanding</div>
 {[
 ['Model tetap','Always-Efficient, Always-Frontier, Best Static Feasible'],
 ['Routing alternatif','Random Mix, Category Lookup, Router estimasi titik'],
 ['Acuan retrospektif','Oracle (bukan strategi yang dapat diterapkan langsung)']
 ].map(([n,v])=><div key={n} style={{marginTop:22}}><div style={{fontSize:24,fontWeight:700,color:'#2F62D8'}}>{n}</div><div style={{fontSize:23,lineHeight:1.3,marginTop:5}}>{v}</div></div>)}
 </Box>
 <Box x={804} y={220} w={700} h={430} style={{border:'1px solid #D5DDEB',borderRadius:18,padding:'24px 30px',boxSizing:'border-box'}}>
 <div style={{fontSize:28,fontWeight:700}}>Contoh perbandingan CPST</div>
 <div style={{fontSize:20,color:'var(--mute)',marginTop:8}}>Ilustrasi: masing-masing 100 tugas</div>
 <div style={{display:'grid',gridTemplateColumns:'1.3fr 1fr 1fr',gap:12,marginTop:24,fontSize:24}}>
 {['Metrik','Strategi A','Strategi B','Total biaya','100','110','Berhasil','80','90','Keandalan','80%','90%','CPST','1,25','1,22'].map((v,i)=><div key={i} style={{padding:'8px 0',borderBottom:'1px solid #D5DDEB',fontWeight:i<3||i>=12?700:400,color:i===14?'#16865B':'var(--ink)'}}>{v}</div>)}
 </div><div style={{fontSize:20,marginTop:14}}>B lebih efisien per tugas berhasil, meski biaya total lebih tinggi.</div>
 </Box>
 <Box x={96} y={680} w={1408} h={132} style={{background:'#EDF2FF',borderRadius:16,padding:'18px 26px',boxSizing:'border-box'}}>
 <div style={{fontSize:26,fontWeight:700,color:'#2F62D8'}}>Syarat klaim hemat: CPST lebih rendah dan target keandalan terpenuhi.</div>
 <div style={{fontSize:23,marginTop:10}}>R CARE ≥ τ_rel = R_ref − δ · Target absolut 90% dilaporkan sebagai acuan.</div>
 <div style={{fontSize:20,marginTop:7,color:'var(--ink2)'}}>Hasil positif maupun negatif tetap dilaporkan sesuai hipotesis penelitian.</div>
 </Box>
 </div>
}
