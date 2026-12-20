import { Box, Kick, Title, T } from '../ui'
export function EvaluationMetrics(){
 const panel={border:'1px solid #D5DDEB',borderRadius:16,padding:'18px 24px',boxSizing:'border-box' as const}
 return <div className="s">
 <Kick>3 · PENELITIAN · EVALUASI 1/2</Kick>
 <Title>Metrik <em>keberhasilan CARE</em></Title>
 <T x={96} y={158} size={24}>Ilustrasi cara membaca hasil evaluasi, bukan hasil eksperimen.</T>
 <Box x={96} y={210} w={690} h={420} style={panel}>
 <div style={{fontSize:27,fontWeight:700,color:'#2F62D8'}}>01 · CPST dan keandalan</div>
 <svg viewBox="0 0 620 270" width="100%" height="270" style={{marginTop:8}}>
 <rect x="72" y="15" width="510" height="72" fill="#E6F5EE"/>
 <path d="M72 15 V230 H582" stroke="#0F1B33" strokeWidth="2" fill="none"/>
 <path d="M72 87 H582" stroke="#16865B" strokeDasharray="7 5" strokeWidth="2"/>
 <g fontSize="18" fill="#44506A"><text x="63" y="22" textAnchor="end">100%</text><text x="63" y="93" textAnchor="end">90%</text><text x="63" y="235" textAnchor="end">70%</text><text x="575" y="79" textAnchor="end" fill="#16865B">Contoh target</text><text x="327" y="260" textAnchor="middle">CPST (lebih kecil lebih baik)</text><text transform="translate(14 128) rotate(-90)" textAnchor="middle">Keandalan</text></g>
 <circle cx="150" cy="158" r="8" fill="#2F62D8"/><text x="166" y="164" fontSize="20">A</text>
 <circle cx="500" cy="44" r="8" fill="#A86C00"/><text x="515" y="50" fontSize="20">B</text>
 <circle cx="230" cy="51" r="9" fill="#16865B"/><text x="245" y="46" fontSize="20" fill="#16865B">C</text>
 </svg>
 <div style={{fontSize:22,fontWeight:600}}>Ideal: CPST rendah dan target keandalan terpenuhi.</div>
 <div style={{fontSize:19,color:'var(--mute)',marginTop:5}}>A, B, C adalah strategi hipotetis.</div>
 </Box>
 <Box x={810} y={210} w={694} h={420} style={panel}>
 <div style={{fontSize:27,fontWeight:700,color:'#A86C00'}}>02 · Kualitas prediksi</div>
 <svg viewBox="0 0 620 270" width="100%" height="270" style={{marginTop:8}}>
 <path d="M80 15 V230 H570" stroke="#0F1B33" strokeWidth="2" fill="none"/>
 <path d="M80 230 L570 15" stroke="#929BAD" strokeDasharray="7 5" strokeWidth="2"/>
 <path d="M80 230 L178 208 L276 180 L374 144 L472 91 L570 15" stroke="#A86C00" strokeWidth="4" fill="none"/>
 <path d="M80 230 L178 191 L276 148 L374 104 L472 61 L570 15" stroke="#2F62D8" strokeWidth="4" fill="none"/>
 <g fontSize="18" fill="#44506A"><text x="70" y="22" textAnchor="end">1</text><text x="70" y="235" textAnchor="end">0</text><text x="570" y="248" textAnchor="middle">1</text><text x="325" y="265" textAnchor="middle">Probabilitas prediksi</text><text transform="translate(22 125) rotate(-90)" textAnchor="middle">Frekuensi berhasil</text></g>
 </svg>
 <div style={{fontSize:19,display:'flex',gap:20}}><span style={{color:'#A86C00'}}>━ Sebelum</span><span style={{color:'#2F62D8'}}>━ Sesudah</span><span style={{color:'#76829A'}}>┄ Ideal</span></div>
 <div style={{fontSize:21,marginTop:8}}>Log loss dan Brier score: semakin kecil semakin baik.</div>
 </Box>
 <Box x={96} y={650} w={1408} h={165} style={{...panel,background:'#F1F4F9'}}>
 <div style={{fontSize:25,fontWeight:700,color:'#16865B'}}>03 · Metrik pendukung</div>
 <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:45,marginTop:8}}>
 <div><div style={{fontSize:20,fontWeight:600}}>Total biaya (satuan ekuivalen API)</div>{[100,110].map((v,i)=><div key={v} style={{display:'flex',alignItems:'center',gap:12,fontSize:18,marginTop:5}}><span>{i===0?'A':'B'}</span><div style={{width:330*v/110,height:12,background:'#2F62D8',borderRadius:4}}/>{v}</div>)}</div>
 <div><div style={{fontSize:20,fontWeight:600}}>Waktu penyelesaian (detik)</div>{[2,4,5].map((v,i)=><div key={v} style={{display:'flex',alignItems:'center',gap:12,fontSize:17,marginTop:3}}><span style={{width:65}}>{['Median','p90','p95'][i]}</span><div style={{width:300*v/5,height:10,background:'#16865B',borderRadius:4}}/>{v}s</div>)}</div>
 </div></Box>
 <T x={96} y={840} size={19} color="var(--mute)">Seluruh angka hipotetis. Target aktual ditetapkan pada calibration; latency juga dilaporkan sebagai rata-rata.</T>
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
 <div style={{display:'grid',gridTemplateColumns:'1.3fr 1fr 1fr',columnGap:12,rowGap:0,marginTop:16,fontSize:23,lineHeight:1.2}}>
 {['Metrik','Strategi A','Strategi B','Total biaya','100','110','Berhasil','80','90','Keandalan','80%','90%','CPST','1,25','1,22'].map((v,i)=><div key={i} style={{padding:'6px 0',borderBottom:'1px solid #D5DDEB',fontWeight:i<3||i>=12?700:400,color:i===14?'#16865B':'var(--ink)'}}>{v}</div>)}
 </div><div style={{fontSize:20,lineHeight:1.3,marginTop:12}}>B lebih efisien per tugas berhasil, meski biaya total lebih tinggi.</div>
 </Box>
 <Box x={96} y={680} w={1408} h={132} style={{background:'#EDF2FF',borderRadius:16,padding:'18px 26px',boxSizing:'border-box'}}>
 <div style={{fontSize:26,fontWeight:700,color:'#2F62D8'}}>Syarat klaim hemat: CPST lebih rendah dan target keandalan terpenuhi.</div>
 <div style={{fontSize:23,marginTop:10}}>R CARE ≥ τ_rel = R_ref − δ · Target absolut 90% dilaporkan sebagai acuan.</div>
 <div style={{fontSize:20,marginTop:7,color:'var(--ink2)'}}>Hasil positif maupun negatif tetap dilaporkan sesuai hipotesis penelitian.</div>
 </Box>
 </div>
}
