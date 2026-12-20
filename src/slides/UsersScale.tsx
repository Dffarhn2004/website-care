import { useState } from 'react'
import { Box, Kick, Pill, Range, T, Title } from '../ui'
import { biayaPerTugas, nf, TARIF, TOKEN } from '../lib'

const KURS = 16000 // asumsi ilustrasi, bukan kurs live
const rupiah = (usd: number) => 'Rp'+Math.round(usd*KURS).toLocaleString('id-ID')
const PRESET = [1, 10, 100, 1000]
// penggeser berskala logaritma: 0..300 -> 1..1000 pengguna
const toUsers = (v: number) => Math.max(1, Math.round(Math.pow(10, v / 100)))
const toSlider = (u: number) => Math.round(Math.log10(u) * 100)

export default function UsersScale() {
  const [users, setUsers] = useState(1)
  const [tasks, setTasks] = useState(100)

  const perHari = (m: 'luna' | 'astra', u: number) => biayaPerTugas(m) * tasks * u
  const astra = perHari('astra', users)
  const luna = perHari('luna', users)
  const maxA = astra // skala relatif agar perbandingan terlihat pada setiap jumlah pengguna
  const base = 640
  const hmax = 330
  const hA = Math.max(3, (astra / maxA) * hmax)
  const hL = Math.max(3, (luna / maxA) * hmax)
  const selisihBulan = (astra - luna) * 30

  return (
    <div className="s">
      <Kick>1 · MASALAH</Kick>
      <Title>
        Satu orang tak terasa, <em>seribu orang terasa</em>
      </Title>

      {/* kiri: kontrol */}
      <T x={96} y={205} w={640} size={26} weight={700}>
        Jumlah pengguna
      </T>
      <T x={96} y={238} w={640} size={80} weight={700} style={{ fontFamily: 'Georgia, serif', lineHeight: 1 }} color="var(--luna)">
        {nf(users, 0)}
      </T>
      <Range x={96} y={348} w={640} min={0} max={300} step={1} value={toSlider(users)} onChange={(v) => setUsers(toUsers(v))} label="Jumlah pengguna" />
      <div className="a" style={{ left: 96, top: 392, width: 640, display: 'flex', gap: 12 }}>
        {PRESET.map((u) => (
          <Pill key={u} on={users === u} onClick={() => setUsers(u)} style={{ fontSize: 22 }}>
            {nf(u, 0)}
          </Pill>
        ))}
      </div>

      <T x={96} y={478} w={640} size={26} weight={700}>
        Tugas per pengguna per hari
      </T>
      <T x={96} y={512} w={640} size={44} weight={700} style={{ fontFamily: 'Georgia, serif', lineHeight: 1 }}>
        {nf(tasks, 0)}
      </T>
      <Range x={96} y={582} w={640} min={10} max={500} step={10} value={tasks} onChange={setTasks} label="Tugas per pengguna per hari" />
      <T x={96} y={636} w={660} size={20} color="var(--mute)" style={{ fontStyle: 'italic', lineHeight: 1.35 }}>
        Per tugas: {TOKEN.masuk} token masuk + {TOKEN.keluar} token keluar. Tarif per juta token (masuk/keluar): Luna {rupiah(TARIF.luna.masuk)} / {rupiah(TARIF.luna.keluar)}, Astra {rupiah(TARIF.astra.masuk)} / {rupiah(TARIF.astra.keluar)}.
      </T>

      {/* kanan: batang */}
      <Box x={820} y={205} w={684} h={2} style={{ background: 'var(--line)', display: 'none' }} />
      <T x={860} y={205} w={600} size={24} weight={700}>
        Tagihan per hari bila semua tugas ke satu model
      </T>
      <Box x={900} y={base - hA} w={150} h={hA} style={{ background: '#F2C55C', borderRadius: '12px 12px 0 0', transition: 'height .25s, top .25s' }} />
      <Box x={1210} y={base - hL} w={150} h={hL} style={{ background: '#8DB3F2', borderRadius: '12px 12px 0 0', transition: 'height .25s, top .25s' }} />
      <Box x={860} y={base} w={560} h={3} style={{ background: 'var(--ink)' }} />
      <T x={820} y={base - hA - 56} w={280} size={32} weight={700} color="var(--astra)" style={{ textAlign: 'center', left: 900 + 75 - 140, transition: 'top .25s' }}>
        {rupiah(astra)}
      </T>
      <T x={1210 + 75 - 140} y={base - hL - 56} w={230} size={40} weight={700} color="var(--luna)" style={{ textAlign: 'center', transition: 'top .25s' }}>
        {rupiah(luna)}
      </T>
      <T x={875} y={base + 14} w={200} size={26} weight={700} color="var(--astra)" style={{ textAlign: 'center' }}>
        Selalu Astra
      </T>
      <T x={1185} y={base + 14} w={200} size={26} weight={700} color="var(--luna)" style={{ textAlign: 'center' }}>
        Selalu Luna
      </T>
      <T x={830} y={base + 50} w={290} size={20} color="var(--ink2)" style={{ textAlign: 'center' }}>
        {rupiah(astra * 30)} / bulan
      </T>
      <T x={1140} y={base + 50} w={290} size={20} color="var(--ink2)" style={{ textAlign: 'center' }}>
        {rupiah(luna * 30)} / bulan
      </T>
      <T x={1090} y={base - 70} w={100} size={20} color="var(--mute)" style={{ textAlign: 'center', fontStyle: 'italic' }}>
        ± 100×
      </T>

      <T x={96} y={742} w={1408} size={32} style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
        Selisih untuk {nf(users, 0)} pengguna: <b style={{ color: 'var(--bad)', fontStyle: 'normal' }}>± {rupiah(selisihBulan)} per bulan</b>.
      </T>
      <T x={96} y={800} w={1300} size={21} color="var(--mute)" style={{ fontStyle: 'italic' }}>
        Asumsi kurs Rp16.000/USD, 30 hari/bulan. Ilustrasi biaya, bukan hasil penelitian CARE.
      </T>
    </div>
  )
}
