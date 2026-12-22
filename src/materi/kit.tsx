import type { CSSProperties, ReactNode } from 'react'

/** Kerangka satu slide: bagian, judul berupa pernyataan, isi, dan sumber. */
export function Slide(p: { sec: string; title: string; src?: ReactNode; children: ReactNode }) {
  return (
    <section className="s" aria-label={p.title}>
      <div className="sec">{p.sec}</div>
      <h1>{p.title}</h1>
      <div className="body">{p.children}</div>
      {p.src && <div className="src">{p.src}</div>}
    </section>
  )
}

export function Tabel(p: { head: ReactNode[]; rows: ReactNode[][]; w?: string[]; hl?: number; num?: boolean; style?: CSSProperties }) {
  return (
    <table className={'tb' + (p.num ? ' num' : '')} style={p.style}>
      {p.w && <colgroup>{p.w.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>}
      <thead><tr>{p.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>
        {p.rows.map((r, i) => (
          <tr key={i} className={p.hl === i ? 'hl' : ''}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

export const Pecahan = ({ a, b }: { a: ReactNode; b: ReactNode }) => (
  <span className="frac"><span>{a}</span><span>{b}</span></span>
)

export function Opsi<T extends string | number>(p: { label: string; items: [T, string][]; value: T; set: (v: T) => void }) {
  return (
    <div role="group" aria-label={p.label}>
      {p.items.map(([v, t]) => (
        <button key={String(v)} className={'opt' + (p.value === v ? ' on' : '')} aria-pressed={p.value === v} onClick={() => p.set(v)}>{t}</button>
      ))}
    </div>
  )
}

/** Panah mendatar sederhana. */
export const Panah = ({ w = 70 }: { w?: number }) => (
  <svg width={w} height="24" viewBox={`0 0 ${w} 24`} aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
    <path d={`M0 12H${w - 4}M${w - 16} 3L${w - 4} 12L${w - 16} 21`} fill="none" stroke="#16202E" strokeWidth="3" />
  </svg>
)

export const nf = (v: number, d: number) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d })
