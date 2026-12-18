import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DECK } from './deck'

const W = 1600
const H = 900
const PAD = 28
const TOP = 56
const NOTES_H = 160

const fromHash = () => {
  const m = location.hash.match(/#\/(\d+)/)
  const n = m ? parseInt(m[1], 10) : 1
  return Math.min(DECK.length, Math.max(1, n)) - 1
}

const cap = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()

/** Kelompokkan slide menjadi bab dari teks kick. */
function sectionOf(kick: string, i: number, prev: string): string {
  const m = kick.match(/^(\d)\s*\S\s*([A-Z]+)/)
  if (m) return cap(m[2])
  if (kick.startsWith('CADANGAN')) return 'Cadangan'
  if (kick.startsWith('RINGKASAN')) return 'Penutup'
  if (i === 0) return 'Awal'
  return prev
}

export default function Player() {
  const [idx, setIdx] = useState(fromHash)
  const [notes, setNotes] = useState(false)
  const [grid, setGrid] = useState(false)
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  const [full, setFull] = useState(false)
  const [active, setActive] = useState(true)
  const idle = useRef<number | undefined>(undefined)
  const touchX = useRef<number | null>(null)

  const sections = useMemo(() => {
    const out: { label: string; start: number; count: number }[] = []
    let prev = 'Awal'
    DECK.forEach((d, i) => {
      const lab = sectionOf(d.kick, i, prev)
      prev = lab
      const last = out[out.length - 1]
      if (last && last.label === lab) last.count++
      else out.push({ label: lab, start: i, count: 1 })
    })
    return out
  }, [])

  const go = useCallback((i: number) => {
    const n = Math.min(DECK.length - 1, Math.max(0, i))
    setIdx(n)
    history.replaceState(null, '', `#/${n + 1}`)
  }, [])

  const wake = useCallback(() => {
    setActive(true)
    window.clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setActive(false), 2600)
  }, [])

  useEffect(() => {
    const onHash = () => setIdx(fromHash())
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    const onFs = () => setFull(!!document.fullscreenElement)
    window.addEventListener('hashchange', onHash)
    window.addEventListener('resize', onResize)
    document.addEventListener('fullscreenchange', onFs)
    wake()
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('fullscreenchange', onFs)
    }
  }, [wake])

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      wake()
      const t = e.target as HTMLElement
      const inRange = t instanceof HTMLInputElement && t.type === 'range'
      if (inRange && e.key.startsWith('Arrow')) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          e.preventDefault()
          go(idx + 1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault()
          go(idx - 1)
          break
        case 'Home':
          go(0)
          break
        case 'End':
          go(DECK.length - 1)
          break
        case 'n':
        case 'N':
          setNotes((v) => !v)
          break
        case 'g':
        case 'G':
          setGrid((v) => !v)
          break
        case 'f':
        case 'F':
          toggleFull()
          break
        case 'Escape':
          setGrid(false)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, go, toggleFull, wake])

  const availW = size.w - PAD * 2
  const availH = size.h - TOP - PAD - (notes ? NOTES_H : 0)
  const k = Math.max(0.2, Math.min(availW / W, availH / H))
  const e = DECK[idx]
  const Comp = e.comp
  const curSec = sections.findIndex((s) => idx >= s.start && idx < s.start + s.count)
  const show = active || grid || notes

  return (
    <div className={'app' + (show ? '' : ' calm')} onMouseMove={wake} onTouchStart={wake}>
      <div className="chapters" role="navigation" aria-label="Bab">
        {sections.map((s, i) => {
          const done = i < curSec ? 1 : i === curSec ? (idx - s.start + 1) / s.count : 0
          return (
            <button key={s.label + i} className={'chap' + (i === curSec ? ' on' : '')} style={{ flexGrow: s.count }} onClick={() => go(s.start)} title={s.label}>
              <span className="chap-lab">{s.label}</span>
              <span className="chap-track">
                <span style={{ width: `${done * 100}%` }} />
              </span>
            </button>
          )
        })}
      </div>

      <div
        className="stage-area"
        style={{ height: availH }}
        onTouchStart={(ev) => (touchX.current = ev.touches[0].clientX)}
        onTouchEnd={(ev) => {
          if (touchX.current == null) return
          const dx = ev.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) > 70) go(idx + (dx < 0 ? 1 : -1))
        }}
      >
        <div className="stage-wrap" style={{ width: W * k, height: H * k }}>
          <div className="stage" key={e.id} style={{ transform: `scale(${k})` }}>
            {Comp ? <Comp /> : <div dangerouslySetInnerHTML={{ __html: e.html ?? '' }} />}
            <div className="pgnum">{idx + 1}</div>
            {e.interactive && <div className="ibadge">Interaktif</div>}
          </div>
        </div>
      </div>

      {notes && (
        <div className="notes" style={{ height: NOTES_H }}>
          <b>Catatan pembicara · slide {idx + 1}</b>
          <p>{e.notes}</p>
        </div>
      )}

      <div className={'dock' + (show ? '' : ' hide')} style={{ bottom: notes ? NOTES_H + 16 : 18 }}>
        <button className="dk-ic" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Sebelumnya">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span className="count">
          <b>{idx + 1}</b> / {DECK.length}
        </span>
        <button className="dk-ic" onClick={() => go(idx + 1)} disabled={idx === DECK.length - 1} aria-label="Berikutnya">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <span className="sep" />
        <button className="txt" onClick={() => setNotes((v) => !v)} aria-pressed={notes} title="Catatan pembicara (N)">
          Catatan
        </button>
        <button className="txt" onClick={() => setGrid(true)} title="Daftar slide (G)">
          Daftar
        </button>
        <button className="txt" onClick={toggleFull} title="Layar penuh (F)">
          {full ? 'Keluar' : 'Layar penuh'}
        </button>
      </div>

      {grid && (
        <div className="grid-back" onClick={() => setGrid(false)}>
          <div className="grid" onClick={(ev) => ev.stopPropagation()}>
            <div className="grid-head">
              <b>Daftar slide</b>
              <button className="txt" onClick={() => setGrid(false)}>
                Tutup (Esc)
              </button>
            </div>
            <div className="grid-list">
              {DECK.map((d, i) => (
                <button
                  key={d.id}
                  className={'gi' + (i === idx ? ' on' : '')}
                  onClick={() => {
                    go(i)
                    setGrid(false)
                  }}
                >
                  <span className="gn">{i + 1}</span>
                  <span className="gt">
                    <small>{d.kick}</small>
                    {d.title || 'Slide ' + (i + 1)}
                  </span>
                  {d.interactive && <span className="badge">interaktif</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
