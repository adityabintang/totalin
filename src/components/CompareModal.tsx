import { Sparkles, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { MARKETPLACES, bestOffer, merchantById, products, qualityScore, rupiah, total, type Product } from '../data'
import { Label, MpBadge, Rating } from './ui'

type Props = { ids: string[]; onAsk: (items: Product[]) => void; onClose: () => void; onClear: () => void; onOpen: (id: string) => void; onRemove: (id: string) => void }

export default function CompareModal({ ids, onAsk, onClose, onClear, onOpen, onRemove }: Props) {
  const items = products.filter((p) => ids.includes(p.id))
  const totals = items.map((p) => total(bestOffer(p)))
  const minTotal = Math.min(...totals)
  const maxQ = Math.max(...items.map(qualityScore))
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const el = dialog.current
    const previous = document.activeElement
    el?.showModal()
    close.current?.focus()
    return () => {
      el?.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
    }
  }, [])

  const rows: [string, (i: number) => ReactNode][] = [
    ['Kategori', (i) => items[i].category],
    ['Bahan', (i) => items[i].material],
    ['Total terendah', (i) => <span className={`font-mono font-semibold ${totals[i] === minTotal ? 'text-accent' : 'text-white'}`}>{rupiah(totals[i])}</span>],
    ['Marketplace termurah', (i) => { const b = bestOffer(items[i]); return <span className="inline-flex items-center gap-2"><MpBadge mp={b.mp} />{MARKETPLACES[b.mp].name}</span> }],
    ['Merchant', (i) => merchantById(bestOffer(items[i]).merchantId).name],
    ['Skor kualitas', (i) => <span className={`font-mono ${qualityScore(items[i]) === maxQ ? 'text-accent' : ''}`}>{qualityScore(items[i])}/100</span>],
    ['Rating', (i) => <Rating value={items[i].rating} count={items[i].reviewCount.toLocaleString('id-ID')} />],
    ['Saran ukuran', (i) => items[i].ai.fit],
    ['Verdict AI', (i) => <span className="text-white">{items[i].ai.verdict}</span>],
  ]

  return (
    <dialog
      ref={dialog}
      aria-labelledby="compare-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-hidden rounded-xl border border-line-strong bg-panel p-0 text-neutral-100 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:flex-col sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
    >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-3 py-3 sm:px-5 sm:py-4">
          <div>
            <h2 id="compare-title" className="font-semibold text-white">Bandingkan produk</h2>
            <div className="text-sm text-dim">Bandingkan hingga 3 produk</div>
          </div>
          <button ref={close} type="button" onClick={onClose} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md border border-line-strong px-3 text-sm text-neutral-200 hover:border-neutral-500">
            Tutup <X className="h-3.5 w-3.5" />
          </button>
        </div>
        {items.length > 1 && <p className="shrink-0 border-b border-line px-3 py-2 text-sm text-soft md:hidden">Geser tabel untuk melihat produk lainnya.</p>}
        <div role="region" aria-label="Tabel perbandingan produk" tabIndex={0} className="min-h-0 overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent">
          <table className="w-full text-sm" style={{ minWidth: `${108 + items.length * 150}px` }}>
            <thead>
              <tr>
                <th scope="col" className="w-[108px] border-r border-line bg-panel px-2.5 text-left max-md:sticky max-md:left-0 max-md:z-10 md:w-44 md:border-r-0 md:px-4">Produk</th>
                {items.map((p) => (
                  <th key={p.id} scope="col" className="border-l border-line p-3 text-left align-top font-normal md:p-4">
                    <div className="flex flex-col items-start gap-2 md:flex-row md:gap-3">
                      <img src={p.image} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                      <div className="min-w-0 flex-1">
                        <button type="button" onClick={() => onOpen(p.id)} className="min-h-11 text-left font-medium leading-snug text-white hover:underline">
                          {p.name}
                        </button>
                        <button type="button" aria-label={`Hapus ${p.name} dari perbandingan`} onClick={() => { onRemove(p.id); if (items.length === 1) onClose(); else close.current?.focus() }} className="block min-h-11 text-sm text-dim hover:text-white">
                          Hapus
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, render]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="border-r border-line bg-panel px-2.5 py-3 text-left font-normal max-md:sticky max-md:left-0 max-md:z-10 md:border-r-0 md:px-4"><span className="text-sm text-soft">{label}</span></th>
                  {items.map((p, i) => (
                    <td key={p.id} className="border-l border-line px-4 py-3 text-soft">{render(i)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex shrink-0 flex-col gap-x-3 border-t border-line p-3 sm:flex-row sm:items-center sm:px-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button type="button" disabled={items.length < 2} onClick={() => onAsk(items)} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-ink hover:brightness-105 disabled:opacity-50 sm:w-auto">
              <Sparkles className="size-4" /> Tanya AI
            </button>
            <p className="text-sm text-soft">{items.length < 2 ? 'Pilih minimal 2 produk untuk mendapat rekomendasi.' : `Kirim ${items.length} produk terpilih ke AI`}</p>
          </div>
          <button type="button" onClick={onClear} className="min-h-11 self-end text-sm text-accent hover:underline sm:ml-auto">
            Hapus semua perbandingan
          </button>
        </div>
    </dialog>
  )
}
