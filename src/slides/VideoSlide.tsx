import { Box, Kick, Title } from '../ui'

export default function VideoSlide() {
  return (
    <div className="s dark">
      <Kick>RINGKASAN</Kick>
      <Title>
        CARE dalam <em>3 menit</em>
      </Title>
      <Box x={236} y={196} w={1128} h={636} style={{ borderRadius: 22, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,.45)' }} />
      <video
        className="a"
        controls
        preload="metadata"
        poster="/assets/poster.jpg"
        src="/assets/video.mp4"
        style={{ left: 240, top: 199, width: 1120, height: 630, borderRadius: 18, background: '#000', objectFit: 'contain' }}
      />
    </div>
  )
}
