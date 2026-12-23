import { ArrowRight, Link2, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { Avatar, Label, MpBadge, Pill, Rating } from '../components/ui'
import { MARKETPLACES, bestOffer, merchants, products, qualityScore, rupiah, total, type MP } from '../data'
import type { Actions } from '../App'

const CATEGORIES = ['Semua', 'Kaos', 'Kemeja', 'Hoodie', 'Jaket', 'Celana', 'Outer']
const SORTS = { total: 'Total termurah', quality: 'Kualitas tertinggi', rating: 'Rating tertinggi' } as const

export default function Home({ a }: { a: Actions }) {
  const [mode, setMode] = useState<'name' | 'link'>('name')
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('Semua')
  const [mpFilter, setMpFilter] = useState<MP[]>(['shopee', 'tiktok', 'tokopedia'])
  const [sort, setSort] = useState<keyof typeof SORTS>('total')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products
      .filter((p) => cat === 'Semua' || p.category === cat)
      .filter((p) => !q || mode === 'link' || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .filter((p) => p.offers.some((x) => mpFilter.includes(x.mp)))
      .sort((x, y) =>
        sort === 'total' ? total(bestOffer(x)) - total(bestOffer(y)) : sort === 'quality' ? qualityScore(y) - qualityScore(x) : y.rating - x.rating,
      )
  }, [query, cat, mpFilter, sort, mode])

  const toggleMp = (mp: MP) => setMpFilter((s) => (s.includes(mp) ? (s.length > 1 ? s.filter((x) => x !== mp) : s) : [...s, mp]))

  return (
    <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 pb-12 pt-4 sm:px-5 sm:pt-6 md:pb-24 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0">
        {/* Hero */}
        <section className="rounded-xl border border-line bg-panel">
          <div className="px-4 pb-6 pt-5 sm:px-10 sm:pb-10 sm:pt-7">
            <div className="flex items-center justify-between text-sm">
              <span>
                <span className="font-medium text-white">Totalin.id</span>
                <span className="text-dim"> / Pembanding total biaya belanja pakaian</span>
              </span>
              <button type="button" className="hidden items-center gap-1.5 text-soft hover:text-white sm:inline-flex">
                Cara kami menghitung <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <h1 className="mt-6 text-[clamp(1.875rem,7vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:mt-10 sm:text-[clamp(2.25rem,5.5vw,4rem)] sm:leading-[1.02]">
              Harga bukan segalanya.
              <br />
              <span className="text-dim">Total biaya yang menentukan.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-soft sm:mt-6 sm:text-[17px]">
              Bandingkan harga, ongkir, biaya layanan, voucher, kualitas, dan ulasan dari Shopee, TikTok Shop, dan Tokopedia dalam satu
              tampilan — lengkap dengan ringkasan AI sebelum kamu checkout.
            </p>

            <div className="mt-5 max-w-3xl rounded-xl border border-line-strong bg-ink p-1.5 sm:mt-8">
              <div className="grid grid-cols-2 gap-1 pb-1.5 pt-0.5 sm:flex sm:px-1">
                {(['name', 'link'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    aria-pressed={mode === m}
                    className={`min-h-11 rounded-md px-1.5 py-1.5 text-sm sm:min-h-0 sm:px-3 ${mode === m ? 'bg-raised text-white' : 'text-dim hover:text-soft'}`}
                  >
                    {m === 'name' ? 'Cari nama produk' : 'Tempel tautan produk'}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 rounded-lg bg-panel px-2 sm:flex sm:pl-4 sm:pr-0">
                {mode === 'name' ? <Search className="h-5 w-5 text-dim" /> : <Link2 className="h-5 w-5 text-dim" />}
                <input
                  value={query}
                  aria-label={mode === 'name' ? 'Nama produk' : 'Tautan produk'}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={mode === 'name' ? 'Contoh: hoodie fleece, kaos oversized…' : 'https://shopee.co.id/… atau tiktok.com/… atau tokopedia.com/…'}
                  className="h-12 min-w-0 flex-1 rounded bg-transparent text-base text-white placeholder:text-dim sm:text-[15px]"
                />
                <button type="button" className="col-span-2 mb-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-neutral-100 px-4 text-sm font-medium text-ink hover:bg-white sm:m-1.5">
                  {mode === 'name' ? 'Cari' : 'Cocokkan'} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            {mode === 'link' && query && (
              <p className="mt-3 flex items-center gap-2 text-sm text-soft">
                <Sparkles className="h-4 w-4 text-accent" /> Ditemukan {products.length} produk setara di 3 marketplace. Pilih produk di bawah untuk mengonfirmasi.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
            {[
              ['3', 'Marketplace terhubung'],
              ['12.480', 'Produk fashion terindeks'],
              ['2.316', 'Merchant terverifikasi'],
              ['Rp38rb', 'Rata-rata hemat per transaksi'],
            ].map(([n, l], i) => (
              <div key={l} className={`px-4 py-4 lg:px-5 xl:px-10 sm:py-6 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line sm:border-t-0' : ''} sm:[&:nth-child(3)]:border-l`}>
                <div className="font-mono text-xl font-medium tabular-nums tracking-tight text-white sm:text-[28px]">{n}</div>
                <div className="mt-1 text-sm text-soft">{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filters */}
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Katalog produk</h2>
              <p className="mt-1 text-sm text-soft">
                Kami menemukan <span className="font-semibold text-white">{list.length}</span> produk · estimasi ongkir ke{' '}
                <span className="text-white underline decoration-line-strong underline-offset-4">Semarang</span>
              </p>
            </div>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <SlidersHorizontal className="h-4 w-4 text-dim" />
              <select
                value={sort}
                aria-label="Urutkan produk"
                onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}
                className="h-11 min-w-0 flex-1 rounded-md border border-line-strong bg-panel px-2 text-base text-neutral-200 sm:h-8 sm:text-sm"
              >
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((c) => (
              <Pill key={c} active={cat === c} onClick={() => setCat(c)}>
                {c}
              </Pill>
            ))}
            <span className="mx-1 h-0 w-full sm:h-5 sm:w-px sm:bg-line-strong" />
            {(Object.keys(MARKETPLACES) as MP[]).map((mp) => (
              <Pill key={mp} active={mpFilter.includes(mp)} onClick={() => toggleMp(mp)}>
                <MpBadge mp={mp} /> {MARKETPLACES[mp].name}
              </Pill>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 rounded-lg border border-line bg-panel px-4 py-2 sm:flex sm:gap-4 sm:py-3">
            <Label>Filter anggaran</Label>
            <input
              type="range"
              min={80000}
              max={350000}
              step={5000}
              value={a.budget ?? 350000}
              onChange={(e) => a.setBudget(Number(e.target.value) >= 350000 ? null : Number(e.target.value))}
              className="col-span-2 row-start-2 h-11 w-full min-w-0 flex-1 cursor-pointer accent-accent sm:h-5 sm:w-auto"
              aria-label="Batas anggaran"
            />
            <span className="text-right font-mono text-sm tabular-nums text-white sm:min-w-[120px]">
              {a.budget === null ? 'Tanpa batas' : `≤ ${rupiah(a.budget)}`}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-px sm:border sm:border-line sm:bg-line xl:grid-cols-3">
            {list.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                budget={a.budget}
                selected={a.compare.includes(p.id)}
                saved={a.wishlist.includes(p.id)}
                onOpen={() => a.go({ name: 'product', id: p.id })}
                onCompare={() => a.toggleCompare(p.id)}
                onSave={() => a.toggleWish(p.id)}
              />
            ))}
            {list.length % 3 !== 0 && <div className="hidden bg-ink xl:block" style={{ gridColumn: `span ${3 - (list.length % 3)}` }} />}
          </div>
        </section>
      </div>

      {/* Right rail */}
      <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-xl border border-line-strong bg-panel p-4">
          <Label>Merchant pilihan</Label>
          <div className="mt-3 space-y-1">
            {merchants.slice(0, 4).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => a.go({ name: 'merchant', id: m.id })}
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-raised"
              >
                <Avatar initials={m.initials} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-white">{m.name}</span>
                  <span className="block text-xs text-dim">{m.city}</span>
                </span>
                <Rating value={m.rating} />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line-strong bg-panel p-4">
          <Label>Voucher aktif hari ini</Label>
          <ul className="mt-3 space-y-3">
            {(
              [
                ['tiktok', 'Diskon live s/d Rp30rb', 'Berakhir 21:00'],
                ['shopee', 'Gratis ongkir min. Rp50rb', 'Kuota 62%'],
                ['tokopedia', 'Cashback 10% fashion', 'Sampai 31 Des'],
              ] as [MP, string, string][]
            ).map(([mp, t, s]) => (
              <li key={mp} className="flex items-start gap-3">
                <MpBadge mp={mp} size="md" />
                <span>
                  <span className="block text-sm text-white">{t}</span>
                  <span className="block font-mono text-[11px] text-dim">{s}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-dim">
            Voucher sudah diperhitungkan dalam estimasi total biaya. Nilai checkout aktual dapat berbeda.
          </p>
        </div>
      </aside>
    </div>
  )
}
