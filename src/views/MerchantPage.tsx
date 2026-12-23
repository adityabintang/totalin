import { ArrowLeft, ArrowUpRight, BadgeCheck, MapPin, Search, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Avatar, Label, MpBadge, Pill, Rating } from '../components/ui'
import { MARKETPLACES, merchantById, productsByMerchant, rupiah, total, type MP } from '../data'
import type { Actions } from '../App'

export default function MerchantPage({ id, a }: { id: string; a: Actions }) {
  const m = merchantById(id)
  const [mp, setMp] = useState<MP | 'all'>('all')
  const [q, setQ] = useState('')
  const catalog = productsByMerchant(id).filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-12 pt-4 sm:px-5 sm:pt-6 md:pb-28">
      <button type="button" onClick={() => a.back()} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-soft hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Kembali
      </button>

      <section className="mt-5 overflow-hidden rounded-xl border border-line bg-panel">
        <div className="flex flex-wrap items-start gap-3 p-4 sm:gap-6 sm:p-8">
          <Avatar initials={m.initials} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">{m.name}</h1>
              {m.verified && <BadgeCheck className="size-5 shrink-0 text-sky-400 sm:size-6" />}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-soft">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-dim" /> {m.city}
              </span>
              <span>Bergabung {m.joined}</span>
              <Rating value={m.rating} count="rata-rata" />
            </div>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-soft">{m.description}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {[
            [m.followers, 'Total pengikut'],
            [`${m.responseRate}%`, 'Tingkat respons chat'],
            [`${m.shipOnTime}%`, 'Kirim tepat waktu'],
            [String(productsByMerchant(id).length), 'Produk terindeks'],
          ].map(([n, l], i) => (
            <div key={l} className={`px-6 py-5 sm:px-8 ${i ? 'border-l border-line' : ''} ${i === 2 ? 'max-md:border-l-0 max-md:border-t' : ''} ${i === 3 ? 'max-md:border-t' : ''}`}>
              <div className="font-mono text-2xl font-medium tabular-nums text-white">{n}</div>
              <div className="mt-1 text-sm text-soft">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <Label>Kehadiran di marketplace</Label>
          <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {(['shopee', 'tiktok', 'tokopedia'] as MP[]).map((k) => {
              const pr = m.presence.find((x) => x.mp === k)
              return (
                <div key={k} className={`bg-ink p-5 ${pr ? '' : 'opacity-40'}`}>
                  <MpBadge mp={k} size="md" label />
                  {pr ? (
                    <>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <Rating value={pr.rating} />
                        <span className="rounded border border-line-strong px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-soft">{pr.badge}</span>
                      </div>
                      <div className="mt-2 text-sm text-dim">{pr.followers} pengikut</div>
                      <a href="#" onClick={(e) => e.preventDefault()} className="mt-4 inline-flex items-center gap-1 text-[13px] text-neutral-200 hover:text-white">
                        Kunjungi toko <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <div className="mt-4 text-sm text-dim">Tidak tersedia</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
        <div className="rounded-xl border border-line-strong bg-panel p-5">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
            <span className="grid h-6 w-6 place-items-center rounded bg-accent text-accent-ink">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            Ringkasan AI merchant
          </span>
          <p className="mt-3 text-sm leading-relaxed text-soft">{m.aiSummary}</p>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Katalog merchant</h2>
            <p className="mt-1 text-sm text-soft">Harga dan total biaya untuk setiap marketplace tempat {m.name} berjualan.</p>
          </div>
          <label className="flex h-11 w-full items-center gap-2 rounded-md border border-line-strong bg-panel px-3 focus-within:border-accent sm:w-auto">
            <Search className="h-4 w-4 shrink-0 text-dim" />
            <input aria-label="Cari di toko ini" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari di toko ini" className="h-full w-full min-w-0 bg-transparent text-base text-white placeholder:text-dim sm:w-44 sm:text-sm" />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Pill active={mp === 'all'} onClick={() => setMp('all')}>
            Semua marketplace
          </Pill>
          {m.presence.map((pr) => (
            <Pill key={pr.mp} active={mp === pr.mp} onClick={() => setMp(pr.mp)}>
              <MpBadge mp={pr.mp} /> {MARKETPLACES[pr.mp].name}
            </Pill>
          ))}
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-line">
          {catalog.map((p, idx) => {
            const offers = p.offers.filter((x) => x.merchantId === id && (mp === 'all' || x.mp === mp))
            if (!offers.length) return null
            const cheapest = offers.reduce((s, x) => (total(x) < total(s) ? x : s))
            return (
              <div key={p.id} className={`grid grid-cols-1 gap-4 bg-ink p-4 md:grid-cols-[120px_minmax(0,1fr)_auto] md:gap-5 md:p-5 ${idx ? 'border-t border-line' : ''}`}>
                <button type="button" onClick={() => a.go({ name: 'product', id: p.id })} className="overflow-hidden rounded-lg">
                  <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover md:aspect-square md:w-[120px]" />
                </button>
                <div className="min-w-0">
                  <Label>{p.category}</Label>
                  <button type="button" onClick={() => a.go({ name: 'product', id: p.id })} className="mt-1 block text-left text-lg font-semibold text-white hover:underline">
                    {p.name}
                  </button>
                  <div className="mt-1 text-sm text-dim">{p.material}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {offers.map((x) => (
                      <span key={x.mp} className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm ${x === cheapest && offers.length > 1 ? 'border-accent/50 bg-accent/[0.06]' : 'border-line-strong'}`}>
                        <MpBadge mp={x.mp} />
                        <span className="font-mono tabular-nums text-neutral-100">{rupiah(total(x))}</span>
                        <span className="text-xs text-dim">harga {rupiah(x.price)}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end md:justify-center">
                  <Rating value={p.rating} />
                  <button
                    type="button"
                    onClick={() => a.toggleCompare(p.id)}
                    aria-pressed={a.compare.includes(p.id)}
                    className={`h-11 rounded-md px-3 text-sm font-medium md:h-8 ${a.compare.includes(p.id) ? 'bg-accent text-accent-ink' : 'border border-line-strong text-neutral-200 hover:border-neutral-500'}`}
                  >
                    {a.compare.includes(p.id) ? 'Dipilih' : 'Bandingkan'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
