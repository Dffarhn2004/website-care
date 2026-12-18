import type { CSSProperties, ReactNode } from 'react'

/** Teks berposisi absolut pada kanvas 1600x900, setara helper T() di build.py. */
export function T(p: {
  x: number
  y: number
  w?: number
  size?: number
  weight?: number
  color?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div
      className="a"
      style={{
        left: p.x,
        top: p.y,
        width: p.w,
        fontSize: p.size ?? 28,
        fontWeight: p.weight ?? 400,
        color: p.color ?? 'var(--ink)',
        ...p.style,
      }}
    >
      {p.children}
    </div>
  )
}

/** Kotak berposisi absolut, setara R(). */
export function Box(p: { x: number; y: number; w: number; h: number; style?: CSSProperties; children?: ReactNode; className?: string }) {
  return (
    <div className={'a ' + (p.className ?? '')} style={{ left: p.x, top: p.y, width: p.w, height: p.h, ...p.style }}>
      {p.children}
    </div>
  )
}

export const Kick = ({ children }: { children: ReactNode }) => <div className="kick">{children}</div>
export const Title = ({ children }: { children: ReactNode }) => <div className="ttl">{children}</div>

export function Range(p: {
  x: number
  y: number
  w: number
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  label: string
}) {
  return (
    <input
      className="rng a"
      type="range"
      aria-label={p.label}
      min={p.min}
      max={p.max}
      step={p.step}
      value={p.value}
      style={{ left: p.x, top: p.y, width: p.w }}
      onChange={(e) => p.onChange(Number(e.target.value))}
      onPointerUp={(e) => (e.currentTarget as HTMLInputElement).blur()}
    />
  )
}

export function Pill(p: { on?: boolean; onClick: () => void; children: ReactNode; style?: CSSProperties }) {
  return (
    <button className={'pill' + (p.on ? ' on' : '')} onClick={p.onClick} style={p.style}>
      {p.children}
    </button>
  )
}
