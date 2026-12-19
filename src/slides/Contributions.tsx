import { Box, Kick, Title } from '../ui'

const items = [
 { title:'Mekanisme pemilihan model', body:'Mengembangkan CARE untuk memilih model yang ekonomis berdasarkan perkiraan keberhasilan dan ketidakpastiannya.', color:'#2F62D8', bg:'#DDE8FF' },
 { title:'Metode evaluasi yang adil', body:'Membandingkan setiap strategi pemilihan model dengan data uji dan aturan pemulihan yang sama.', color:'#A86C00', bg:'#FFEBB8' },
 { title:'Bukti empiris', body:'Menguji apakah CARE dapat mengurangi biaya per tugas berhasil dengan tetap memenuhi target keandalan.', color:'#18865E', bg:'#DCEFE5' },
]
export default function Contributions(){
 return <div className="s">
  <Kick>6 · KONTRIBUSI</Kick>
  <Title>Kontribusi <em>utama penelitian</em></Title>
  <Box x={96} y={166} w={1408} h={55} style={{fontSize:26,color:'var(--ink2)'}}>Tiga kontribusi yang ditargetkan dalam penelitian ini.</Box>
  {items.map((item,i)=><Box key={item.title} x={96} y={240+i*170} w={1408} h={146} style={{display:'flex',alignItems:'center',gap:30,borderBottom:'1px solid var(--line)'}}>
    <div style={{width:92,height:92,flexShrink:0,display:'grid',placeItems:'center',borderRadius:18,background:item.bg,color:item.color,fontSize:36,fontWeight:700}}>{'0'+(i+1)}</div>
    <div style={{flex:1}}><div style={{fontSize:32,fontWeight:700,color:item.color,marginBottom:10}}>{item.title}</div><div style={{fontSize:28,lineHeight:1.3,color:'var(--ink)'}}>{item.body}</div></div>
  </Box>)}
  <Box x={96} y={778} w={1408} h={70} style={{background:'var(--soft)',borderRadius:12,padding:'17px 24px',fontSize:25,fontWeight:600}}>Fokus: biaya, peluang keberhasilan, dan ketidakpastian estimasi.</Box>
 </div>
}
