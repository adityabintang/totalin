import { GitCompareArrows, Heart, Search } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import AiAssistant from './components/AiAssistant'
import CompareModal from './components/CompareModal'
import type { Product } from './data'
import Home from './views/Home'
import Landing from './views/Landing'
import MerchantPage from './views/MerchantPage'
import ProductDetail from './views/ProductDetail'
import Wishlist from './views/Wishlist'

export type View = { name: 'landing' } | { name: 'home' } | { name: 'product'; id: string } | { name: 'merchant'; id: string } | { name: 'wishlist' }

export type Actions = {
  go: (v: View) => void
  back: () => void
  compare: string[]
  toggleCompare: (id: string) => void
  wishlist: string[]
  toggleWish: (id: string) => void
  budget: number | null
  setBudget: (n: number | null) => void
}

export default function App() {
  const [history, setHistory] = useState<View[]>([{ name: 'landing' }])
  const view = history[history.length - 1]
  const [compare, setCompare] = useState<string[]>(['hoodie', 'oversized-tee'])
  const [wishlist, setWishlist] = useState<string[]>(['cardigan'])
  const [budget, setBudget] = useState<number | null>(null)
  const [compareOpen, setCompareOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [comparisonContext, setComparisonContext] = useState<Product[] | null>(null)

  function openComparison() {
    setAssistantOpen(false)
    setCompareOpen(true)
  }

  const go = useCallback((v: View) => setHistory((h) => [...h, v]), [])
  const back = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h))

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [history.length])

  const a: Actions = {
    go,
    back,
    compare,
    toggleCompare: (id) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? [...c.slice(1), id] : [...c, id])),
    wishlist,
    toggleWish: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    budget,
    setBudget,
  }

  const nav: [string, View['name']][] = [
    ['Beranda', 'home'],
    ['Wishlist', 'wishlist'],
  ]

  return (
    <div className="min-h-screen bg-ink text-neutral-100 max-md:pb-[calc(5rem+env(safe-area-inset-bottom))]">
      <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-3 px-4 sm:px-5 md:h-16 md:gap-6">
          <button type="button" onClick={() => go({ name: 'landing' })} aria-label="Totalin.id, ke halaman utama" className="flex min-h-11 items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-[15px] font-bold text-accent-ink">T</span>
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Totalin<span className="text-dim">.id</span>
            </span>
          </button>
          <nav className="hidden items-center gap-1 rounded-full border border-line p-1 md:flex">
            {nav.map(([l, n]) => (
              <button
                key={n}
                type="button"
                onClick={() => go({ name: n } as View)}
                className={`rounded-full px-4 py-1.5 text-sm ${view.name === n ? 'bg-neutral-100 font-medium text-ink' : 'text-soft hover:text-white'}`}
              >
                {l}
              </button>
            ))}
            <button type="button" onClick={openComparison} disabled={compare.length === 0} className="rounded-full px-4 py-1.5 text-sm text-soft hover:text-white disabled:opacity-40">
              Bandingkan
            </button>
            <button type="button" onClick={() => go({ name: 'merchant', id: 'kaosan' })} className={`rounded-full px-4 py-1.5 text-sm ${view.name === 'merchant' ? 'bg-neutral-100 font-medium text-ink' : 'text-soft hover:text-white'}`}>
              Merchant
            </button>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={() => go({ name: 'home' })} className="hidden h-9 items-center gap-2 rounded-lg border border-line-strong px-3 text-sm text-dim hover:text-white lg:flex">
              <Search className="h-4 w-4" /> Cari produk
              <kbd className="ml-4 rounded border border-line-strong bg-raised px-1.5 font-mono text-[10px] text-soft">Ctrl K</kbd>
            </button>
            <button type="button" onClick={() => go({ name: 'wishlist' })} aria-label="Wishlist" className="relative grid size-11 place-items-center rounded-lg text-soft hover:bg-raised hover:text-white md:size-9">
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-ink">{wishlist.length}</span>}
            </button>
            <button type="button" className="h-11 rounded-lg border border-neutral-300 px-3 text-sm font-medium text-white hover:bg-raised md:h-9 md:px-4">
              Masuk
            </button>
          </div>
        </div>
      </header>

      <main>
        {view.name === 'landing' && <Landing a={a} />}
        {view.name === 'home' && <Home a={a} />}
        {view.name === 'product' && <ProductDetail key={view.id} id={view.id} a={a} />}
        {view.name === 'merchant' && <MerchantPage key={view.id} id={view.id} a={a} />}
        {view.name === 'wishlist' && <Wishlist a={a} />}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-dim">
          <span>© 2026 Totalin.id</span>
          <span>Data harga merupakan estimasi dari Shopee, TikTok Shop, dan Tokopedia.</span>
        </div>
      </footer>

      <div className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:flex max-md:items-center max-md:gap-2 max-md:border-t max-md:border-line max-md:bg-ink max-md:p-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {compare.length > 0 && !compareOpen && view.name !== 'landing' && (
          <button
            type="button"
            onClick={openComparison}
            aria-label={`Bandingkan ${compare.length} produk`}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-3 text-sm font-semibold text-accent-ink hover:brightness-105 md:fixed md:bottom-6 md:left-1/2 md:z-40 md:h-12 md:-translate-x-1/2 md:px-6 md:text-[15px] md:shadow-[0_10px_40px_-10px_rgba(198,243,107,0.6)]"
          >
            <GitCompareArrows className="size-4 shrink-0" />
            <span className="md:hidden">Bandingkan ({compare.length})</span>
            <span className="hidden md:inline">Bandingkan {compare.length} produk</span>
          </button>
        )}
        <AiAssistant
          open={assistantOpen}
          onOpenChange={setAssistantOpen}
          items={comparisonContext}
          budget={budget}
          onGeneralChat={() => setComparisonContext(null)}
          onBack={openComparison}
        />
      </div>

      {compareOpen && (
        <CompareModal
          ids={compare}
          onAsk={(items) => {
            setComparisonContext(items)
            setCompareOpen(false)
            setAssistantOpen(true)
          }}
          onClose={() => setCompareOpen(false)}
          onClear={() => {
            setCompare([])
            setCompareOpen(false)
          }}
          onRemove={(id) => setCompare((c) => c.filter((x) => x !== id))}
          onOpen={(id) => {
            setCompareOpen(false)
            go({ name: 'product', id })
          }}
        />
      )}

    </div>
  )
}
