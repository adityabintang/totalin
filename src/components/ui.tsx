import { Star } from 'lucide-react'
import type { ReactNode } from 'react'
import { MARKETPLACES, type MP } from '../data'

export function MpBadge({ mp, size = 'sm', label = false }: { mp: MP; size?: 'sm' | 'md'; label?: boolean }) {
  const m = MARKETPLACES[mp]
  const dim = size === 'md' ? 'h-7 w-7 text-[11px]' : 'h-5 w-5 text-[9px]'
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`${dim} inline-grid shrink-0 place-items-center rounded-[5px] font-mono font-semibold`}
        style={{ background: m.color, color: m.text }}
        aria-hidden
      >
        {m.short}
      </span>
      {label && <span className="text-sm text-neutral-200">{m.name}</span>}
    </span>
  )
}

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-[11px] uppercase tracking-[0.14em] text-dim ${className}`}>{children}</span>
}

export function Rating({ value, count }: { value: number; count?: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-soft">
      <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
      <span className="tabular-nums text-neutral-100">{value.toFixed(1)}</span>
      {count && <span className="text-dim">({count})</span>}
    </span>
  )
}

export function ScoreBar({ label, score }: { label: string; score: number }) {
  const tone = score >= 90 ? 'bg-accent' : score >= 80 ? 'bg-neutral-200' : 'bg-amber-400'
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="text-soft">{label}</span>
        <span className="font-mono tabular-nums text-neutral-100">{score}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

export function Pill({ children, active, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm transition-colors sm:min-h-8 ${
        active
          ? 'border-neutral-200 bg-neutral-100 text-ink'
          : 'border-line-strong bg-panel text-soft hover:border-neutral-500 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}

export function Avatar({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-16 w-16 text-xl' : size === 'sm' ? 'h-8 w-8 text-xs' : 'h-10 w-10 text-sm'
  return (
    <span className={`${dim} grid shrink-0 place-items-center rounded-lg border border-line-strong bg-raised font-semibold text-white`}>
      {initials}
    </span>
  )
}
