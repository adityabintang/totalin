import { Check, Heart, Plus } from 'lucide-react'
import { bestOffer, merchantById, qualityScore, rupiah, rupiahShort, total, type Product } from '../data'
import { Label, MpBadge, Rating } from './ui'

type Props = {
  product: Product
  selected: boolean
  saved: boolean
  budget: number | null
  onOpen: () => void
  onCompare: () => void
  onSave: () => void
}

export default function ProductCard({ product: p, selected, saved, budget, onOpen, onCompare, onSave }: Props) {
  const best = bestOffer(p)
  const totals = p.offers.map(total)
  const min = Math.min(...totals)
  const max = Math.max(...totals)
  const mps = Array.from(new Set(p.offers.map((x) => x.mp)))
  const overBudget = budget !== null && min > budget
  const q = qualityScore(p)

  return (
    <article className="group relative flex min-w-0 flex-col rounded-xl border border-line bg-ink transition-colors hover:bg-panel sm:rounded-none sm:border-0">
      <span className="pointer-events-none absolute -left-[5px] -top-[5px] z-10 hidden h-[9px] w-[9px] border border-line-strong bg-ink sm:block" />
      <button type="button" onClick={onOpen} className="relative block aspect-[4/3] overflow-hidden rounded-t-xl bg-raised text-left sm:rounded-none">
        <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-md bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-200 backdrop-blur">
          {p.category}
        </span>
      </button>
      <button
        type="button"
        onClick={onSave}
        aria-pressed={saved}
        aria-label={saved ? 'Hapus dari wishlist' : 'Simpan ke wishlist'}
        className="absolute right-3 top-3 grid size-11 place-items-center rounded-md bg-ink/80 backdrop-blur hover:bg-ink sm:size-8"
      >
        <Heart className={`h-4 w-4 ${saved ? 'fill-accent text-accent' : 'text-neutral-300'}`} />
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <button type="button" onClick={onOpen} className="min-h-11 text-left sm:min-h-0">
          <h3 className="text-[15px] font-semibold leading-snug text-white">{p.name}</h3>
        </button>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-line pb-3">
          <span className="text-sm text-soft">{p.offers.length} penawaran · {new Set(p.offers.map((x) => x.merchantId)).size} merchant</span>
          <Label className="!text-neutral-300">Kualitas {q}</Label>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <Label>Total terendah</Label>
            <div className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-white">{rupiah(min)}</div>
            <div className="mt-0.5 text-[13px] text-dim">
              Rentang {rupiahShort(min)}–{rupiahShort(max)}
            </div>
            {overBudget && <div className="mt-1 text-sm text-amber-300">Melebihi anggaran</div>}
          </div>
          <div className="text-right">
            <MpBadge mp={best.mp} size="md" />
            <div className="mt-1 max-w-[120px] truncate text-[12px] text-dim">{merchantById(best.merchantId).name}</div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {mps.map((mp) => (
                <span key={mp} className="rounded-[6px] ring-2 ring-ink group-hover:ring-panel">
                  <MpBadge mp={mp} />
                </span>
              ))}
            </div>
            <Rating value={p.rating} />
          </div>
          <button
            type="button"
            onClick={onCompare}
            aria-pressed={selected}
            className={`inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors sm:h-8 ${
              selected ? 'bg-accent text-accent-ink' : 'border border-line-strong text-neutral-200 hover:border-neutral-400'
            }`}
          >
            {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {selected ? 'Dipilih' : 'Bandingkan'}
          </button>
        </div>
      </div>
    </article>
  )
}
