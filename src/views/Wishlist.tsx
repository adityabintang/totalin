import { Heart, Trash2 } from 'lucide-react'
import { Label, MpBadge } from '../components/ui'
import { MARKETPLACES, bestOffer, merchantById, products, rupiah, total } from '../data'
import type { Actions } from '../App'

export default function Wishlist({ a }: { a: Actions }) {
  const items = products.filter((p) => a.wishlist.includes(p.id))
  const sum = items.reduce((s, p) => s + total(bestOffer(p)), 0)

  return (
    <div className="mx-auto max-w-[1000px] px-4 pb-12 pt-6 sm:px-5 sm:pt-10 md:pb-28">
      <Label>Daftar simpan</Label>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">Wishlist</h1>
      <p className="mt-2 text-soft">Produk yang kamu simpan beserta pilihan total biaya termurahnya saat ini.</p>

      {items.length === 0 ? (
        <div className="mt-10 grid place-items-center rounded-xl border border-dashed border-line-strong px-4 py-10 text-center sm:p-16">
          <Heart className="h-8 w-8 text-dim" />
          <p className="mt-4 text-white">Belum ada produk tersimpan</p>
          <button type="button" onClick={() => a.go({ name: 'home' })} className="mt-4 h-11 rounded-md bg-neutral-100 px-4 text-sm font-medium text-ink">
            Jelajahi katalog
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 overflow-hidden rounded-xl border border-line">
            {items.map((p, i) => {
              const b = bestOffer(p)
              const t = total(b)
              const over = a.budget !== null && t > a.budget
              return (
                <div key={p.id} className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 bg-ink p-3 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:items-center sm:gap-4 sm:p-4 ${i ? 'border-t border-line' : ''}`}>
                  <img src={p.image} alt="" className="size-12 rounded-md object-cover sm:size-16" />
                  <button type="button" onClick={() => a.go({ name: 'product', id: p.id })} className="min-h-11 min-w-0 text-left">
                    <div className="font-medium text-white">{p.name}</div>
                    <div className="mt-1 flex items-start gap-2 text-sm text-dim">
                      <MpBadge mp={b.mp} /> {MARKETPLACES[b.mp].name} · {merchantById(b.merchantId).name}
                    </div>
                  </button>
                  <div className="max-sm:col-start-2 max-sm:row-start-2 sm:text-right">
                    <div className="font-mono font-medium tabular-nums text-white">{rupiah(t)}</div>
                    {a.budget !== null && <div className={`text-xs ${over ? 'text-amber-300' : 'text-accent'}`}>{over ? 'Melebihi anggaran' : 'Sesuai anggaran'}</div>}
                  </div>
                  <button type="button" onClick={() => a.toggleWish(p.id)} aria-label={`Hapus ${p.name} dari wishlist`} className="grid size-11 place-items-center rounded-md text-dim hover:bg-raised hover:text-white max-sm:col-start-3 max-sm:row-start-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-4 py-4 sm:px-5">
            <span className="text-soft">Estimasi total jika semua dibeli di opsi termurah</span>
            <span className="font-mono text-xl font-medium tabular-nums text-accent">{rupiah(sum)}</span>
          </div>
        </>
      )}
    </div>
  )
}
