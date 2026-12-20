import { Box, Kick, Title, T } from '../ui'

const phases = [
  {name:'Training', count:'2.185', color:'#2F62D8', bg:'#EDF2FF', steps:['Melatih estimator','Validasi silang per kelompok','Memilih estimator dan hyperparameter'], output:'Estimator terlatih'},
  {name:'Calibration', count:'729', color:'#A86C00', bg:'#FFF5DB', steps:['Melatih kalibrator','Menghitung LCB','Menentukan konfigurasi (λ, α, K)'], output:'Konfigurasi CARE'},
  {name:'Final Test', count:'727', color:'#C54A36', bg:'#FCEDE8', steps:['Prediksi, kalibrasi dan LCB','Pemilihan model','Evaluasi biaya dan keandalan'], output:'Hasil penelitian'},
]

export default function DatasetPhases() {
  return <>
    <Kick>3 · PENELITIAN</Kick>
    <Title>Pembagian data dan <span style={{color:'#2F62D8'}}>tahapan eksperimen</span></Title>
    <T x={96} y={165} size={25} color="var(--ink2)">3.641 tugas BFCL V4 single-turn</T>
    {[{x:96,w:830,p:'60%',c:'#2F62D8'},{x:934,w:277,p:'20%',c:'#A86C00'},{x:1219,w:285,p:'20%',c:'#C54A36'}].map(b=>
      <Box key={b.p+b.x} x={b.x} y={211} w={b.w} h={50} style={{background:b.c,borderRadius:12,color:'white',display:'grid',placeItems:'center',fontSize:28,fontWeight:700}}>{b.p}</Box>
    )}
    {phases.map((p,i)=>
      <Box key={p.name} x={96+i*478} y={294} w={452} h={392} style={{background:p.bg,borderTop:'7px solid '+p.color,borderRadius:20,padding:'24px 30px',boxSizing:'border-box'}}>
        <div style={{fontSize:31,fontWeight:700,color:p.color}}>{p.name}</div>
        <div style={{fontFamily:'Georgia, serif',fontSize:64,fontWeight:700,marginTop:6}}>{p.count} <span style={{fontFamily:'inherit',fontSize:24,fontWeight:400}}>tugas</span></div>
        <div style={{borderTop:'2px solid '+p.color+'33',margin:'17px 0 14px'}}/>
        <div style={{display:'grid',gap:10,fontSize:24,lineHeight:1.25}}>{p.steps.map(t=><div key={t}>{t}</div>)}</div>
        <div style={{position:'absolute',bottom:22,left:30,right:30,borderTop:'1px solid '+p.color+'44',paddingTop:12}}>
          <div style={{fontSize:18,color:'var(--ink2)'}}>Output</div>
          <div style={{fontSize:25,fontWeight:700,color:p.color}}>{p.output}</div>
        </div>
      </Box>
    )}
    <Box x={96} y={710} w={930} h={98} style={{border:'1px solid #A0B5DD',borderRadius:14,padding:'12px 24px',boxSizing:'border-box'}}>
      <div style={{fontSize:25,fontWeight:700,color:'#2F62D8'}}>Bootstrap · Training + Calibration</div>
      <div style={{fontSize:22,marginTop:5}}>Sampel ulang terpisah untuk melatih ulang estimator dan kalibrator.</div>
    </Box>
    <Box x={1052} y={710} w={452} h={98} style={{border:'1px solid #E1B9AF',borderRadius:14,padding:'12px 24px',boxSizing:'border-box'}}>
      <div style={{fontSize:25,fontWeight:700,color:'#C54A36'}}>🔒 Freeze sebelum final test</div>
      <div style={{fontSize:22,marginTop:5}}>Tanpa pelatihan ulang.</div>
    </Box>
    <T x={96} y={835} size={20} color="var(--mute)">Label final test disegel sampai seluruh artefak dan konfigurasi dibekukan.</T>
  </>
}
