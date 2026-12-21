import { Box, Kick, Title } from '../ui'

const items = [
 { title:'Pemilihan model yang lebih efisien', body:'Menghasilkan mekanisme pemilihan model LLM yang mempertimbangkan biaya dan probabilitas keberhasilan setiap tugas.', color:'#2F62D8', bg:'#DDE8FF' },
 { title:'Keputusan routing yang lebih andal', body:'Menghasilkan keputusan pemilihan model yang tidak hanya mempertimbangkan probabilitas keberhasilan, tetapi juga ketidakpastian estimasinya.', color:'#A86C00', bg:'#FFEBB8' },
 { title:'Penghematan biaya tanpa mengorbankan keandalan', body:'Memberikan bukti empiris mengenai kemampuan CARE dalam menekan biaya per tugas berhasil dengan tetap memenuhi target keandalan.', color:'#18865E', bg:'#DCEFE5' },
]
export default function Contributions(){
 return <div className="s">
  <Kick>6 · KONTRIBUSI</Kick>
  <Title>Kontribusi <em>penelitian</em></Title>
  <Box x={96} y={166} w={1408} h={55} style={{fontSize:26,color:'var(--ink2)'}}>Tiga kontribusi yang diharapkan dari penelitian ini.</Box>
  {items.map((item,i)=><Box key={item.title} x={96} y={240+i*190} w={1408} h={166} style={{display:'flex',alignItems:'center',gap:30,borderBottom:'1px solid var(--line)'}}>
    <div style={{width:92,height:92,flexShrink:0,display:'grid',placeItems:'center',borderRadius:18,background:item.bg,color:item.color,fontSize:36,fontWeight:700}}>{'0'+(i+1)}</div>
    <div style={{flex:1}}><div style={{fontSize:32,fontWeight:700,color:item.color,marginBottom:10}}>{item.title}</div><div style={{fontSize:28,lineHeight:1.3,color:'var(--ink)'}}>{item.body}</div></div>
  </Box>)}
 </div>
}
