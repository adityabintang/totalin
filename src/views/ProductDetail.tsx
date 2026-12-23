import { ArrowLeft, ArrowUpRight, BadgeCheck, Check, Heart, MapPin, Plus, Sparkles, ThumbsDown, ThumbsUp, TriangleAlert } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Avatar, Label, MpBadge, Rating, ScoreBar } from '../components/ui'
import { MARKETPLACES, bestOffer, merchantById, products, qualityScore, rupiah, total, type MP } from '../data'
import type { Actions } from '../App'

export default function ProductDetail({ id, a }: { id: string; a: Actions }) {
  const p = products.find((x) => x.id === id)!
  const best = bestOffer(p)
  const bestTotal = total(best)
  const [reviewMp, setReviewMp] = useState<MP | 'all'>('all')
  const merchantIds = Array.from(new Set(p.offers.map((x) => x.merchantId)))
  const maxTotal = Math.max(...p.offers.map(total))
  const reviews = p.reviews.filter((r) => reviewMp === 'all' || r.mp === reviewMp)
  const saved = a.wishlist.includes(p.id)
  const inCompare = a.compare.includes(p.id)

  const rows: { label: string; get: (i: number) => number; neg?: boolean }[] = [
    { label: 'Harga produk', get: (i) => p.offers[i].price },
    { label: 'Ongkos kirim', get: (i) => p.offers[i].shipping },
    { label: 'Biaya layanan', get: (i) => p.offers[i].serviceFee },
    { label: 'Biaya penanganan', get: (i) => p.offers[i].handling },
    { label: 'Asuransi pengiriman', get: (i) => p.offers[i].insurance },
    { label: 'Voucher & diskon', get: (i) => p.offers[i].voucher, neg: true },
  ]

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-12 pt-4 sm:px-5 sm:pt-6 md:pb-28">
      <div className="flex items-center gap-2 text-sm">
        <button type="button" onClick={() => a.go({ name: 'home' })} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-soft hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Katalog
        </button>
        <span className="text-neutral-700">/</span>
        <span className="text-dim">{p.category}</span>
        <span className="text-neutral-700">/</span>
        <span className="truncate text-neutral-200">{p.name}</span>
      </div>

      {/* Header */}
      <section className="mt-3 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-panel md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <img src={p.image} alt={p.name} className="aspect-[4/3] h-full w-full object-cover md:aspect-auto lg:aspect-[4/3] xl:aspect-auto" />
          <div className="flex min-w-0 flex-col p-4 sm:p-6 xl:p-8">
            <Label>{p.category} · {p.material}</Label>
            <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl">{p.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Rating value={p.rating} count={`${p.reviewCount.toLocaleString('id-ID')} ulasan`} />
              <span className="text-sm text-soft">dari {p.offers.length} penawaran di {new Set(p.offers.map((x) => x.mp)).size} marketplace</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
              <div className="bg-ink p-2.5 sm:p-4">
                <Label>Total terendah</Label>
                <div className="mt-1 text-lg font-semibold tabular-nums text-accent sm:text-2xl">{rupiah(bestTotal)}</div>
                <div className="mt-1 flex items-center gap-2 text-xs text-dim">
                  <MpBadge mp={best.mp} /> {MARKETPLACES[best.mp].name}
                </div>
              </div>
              <div className="bg-ink p-2.5 sm:p-4">
                <Label>Potensi hemat</Label>
                <div className="mt-1 text-lg font-semibold tabular-nums text-white sm:text-2xl">{rupiah(maxTotal - bestTotal)}</div>
                <div className="mt-1 text-xs text-dim">vs. penawaran termahal</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              <span className="text-dim">Ukuran</span>
              {p.sizes.map((s) => (
                <span key={s} className="rounded border border-line-strong px-2 font-mono text-xs leading-6 text-neutral-200">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-2 text-sm text-dim">
              Warna <span className="text-soft">{p.colors.join(' · ')}</span>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <button
                type="button"
                onClick={() => a.toggleCompare(p.id)}
                aria-pressed={inCompare}
                className={`inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium sm:px-4 ${
                  inCompare ? 'bg-accent text-accent-ink' : 'bg-neutral-100 text-ink hover:bg-white'
                }`}
              >
                {inCompare ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {inCompare ? 'Di daftar banding' : 'Tambah ke banding'}
              </button>
              <button
                type="button"
                onClick={() => a.toggleWish(p.id)}
                aria-pressed={saved}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong px-3 text-sm text-neutral-200 hover:border-neutral-500 sm:px-4"
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-accent text-accent' : ''}`} />
                {saved ? 'Tersimpan' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>

        {/* AI summary */}
        <aside className="relative overflow-hidden rounded-xl border border-line-strong bg-panel p-4 sm:p-6">
          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-accent-ink">
                <Sparkles className="h-4 w-4" />
              </span>
              Ringkasan AI
            </span>
            <Label>{p.reviewCount.toLocaleString('id-ID')} ulasan dianalisis</Label>
          </div>
          <div className="mt-5 text-xl font-semibold tracking-tight text-white">{p.ai.verdict}</div>
          <p className="mt-2 text-[15px] leading-relaxed text-soft">{p.ai.summary}</p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <Label className="!text-accent">Kelebihan</Label>
              <ul className="mt-2 space-y-1.5">
                {p.ai.pros.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-neutral-200">
                    <ThumbsUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label className="!text-amber-300">Kekurangan</Label>
              <ul className="mt-2 space-y-1.5">
                {p.ai.cons.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-neutral-200">
                    <ThumbsDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line text-center">
            <div className="bg-ink px-2 py-3">
              <Label>Saran ukuran</Label>
              <div className="mt-1 text-sm font-medium text-white">{p.ai.fit}</div>
            </div>
            <div className="bg-ink px-2 py-3">
              <Label>Kualitas</Label>
              <div className="mt-1 text-sm font-medium text-white">{qualityScore(p)}/100</div>
            </div>
            <div className="bg-ink px-2 py-3">
              <Label>Keyakinan</Label>
              <div className="mt-1 text-sm font-medium text-white">{p.ai.confidence}%</div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-dim">Dibuat otomatis dari ulasan Shopee, TikTok Shop, dan Tokopedia. Dapat mengandung ketidakakuratan.</p>
        </aside>
      </section>

      {/* Cost breakdown table */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">Rincian total biaya</h2>
            <p className="mt-1 text-sm text-soft">Estimasi biaya checkout untuk 1 pcs, sudah termasuk voucher yang tersedia.</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-panel px-3 py-1.5 text-sm text-neutral-200">
            <MapPin className="h-4 w-4 text-dim" /> Kirim ke Semarang, Jawa Tengah
          </span>
        </div>

        <p className="mt-3 text-sm text-soft lg:hidden">Geser tabel untuk melihat penawaran lainnya.</p>
        <div role="region" aria-label="Tabel rincian total biaya" tabIndex={0} className="mt-3 max-w-full overflow-x-auto overscroll-x-contain rounded-xl border border-line focus-visible:outline-2 focus-visible:outline-accent lg:mt-5">
          <table className="w-full min-w-[820px] border-separate border-spacing-0 text-sm max-lg:[&_tr>td:first-child]:sticky max-lg:[&_tr>td:first-child]:left-0 max-lg:[&_tr>td:first-child]:z-10 max-lg:[&_tr>td:first-child]:border-r max-lg:[&_tr>td:first-child]:bg-panel max-lg:[&_tr>td:first-child]:px-2.5">
            <thead>
              <tr className="bg-panel">
                <th scope="col" className="w-[112px] border-b border-line bg-panel p-2.5 text-left align-bottom max-lg:sticky max-lg:left-0 max-lg:z-10 max-lg:border-r lg:w-[200px] lg:p-4">
                  <Label>Komponen</Label>
                </th>
                {p.offers.map((x, i) => {
                  const m = merchantById(x.merchantId)
                  const isBest = x === best
                  return (
                    <th key={i} className={`relative border-b border-l border-line p-4 text-left align-top font-normal ${isBest ? 'bg-accent/[0.06]' : ''}`}>
                      {isBest && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
                      <div className="flex items-center justify-between gap-2">
                        <MpBadge mp={x.mp} label />
                        {isBest && (
                          <span className="rounded bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink">Termurah</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => a.go({ name: 'merchant', id: m.id })}
                        className="mt-2 inline-flex items-center gap-1 text-[13px] text-soft hover:text-white"
                      >
                        {m.name}
                        {m.verified && <BadgeCheck className="h-3.5 w-3.5 text-sky-400" />}
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <td className="border-b border-line px-4 py-3 text-soft">{r.label}</td>
                  {p.offers.map((x, i) => {
                    const v = r.get(i)
                    return (
                      <td key={i} className={`border-b border-l border-line px-4 py-3 font-mono tabular-nums ${x === best ? 'bg-accent/[0.04]' : ''} ${r.neg && v ? 'text-accent' : v === 0 ? 'text-neutral-600' : 'text-neutral-100'}`}>
                        {v === 0 ? '—' : `${r.neg ? '−' : ''}${rupiah(v)}`}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr className="bg-panel">
                <td className="border-b border-line px-4 py-4 font-medium text-white">Estimasi total</td>
                {p.offers.map((x, i) => {
                  const t = total(x)
                  const over = a.budget !== null && t > a.budget
                  return (
                    <td key={i} className={`border-b border-l border-line px-4 py-4 ${x === best ? 'bg-accent/[0.08]' : ''}`}>
                      <div className={`text-lg font-semibold tabular-nums ${x === best ? 'text-accent' : 'text-white'}`}>{rupiah(t)}</div>
                      <div className="mt-0.5 text-xs text-dim">{x === best ? 'Pilihan paling hemat' : `+${rupiah(t - bestTotal)}`}</div>
                      {a.budget !== null && (
                        <div className={`mt-1.5 inline-flex items-center gap-1 text-xs ${over ? 'text-amber-300' : 'text-accent'}`}>
                          {over ? <TriangleAlert className="h-3 w-3" /> : <Check className="h-3 w-3" />}
                          {over ? 'Melebihi anggaran' : 'Sesuai anggaran'}
                        </div>
                      )}
                    </td>
                  )
                })}
              </tr>
              {[
                ['Rating toko', (i: number) => <Rating value={p.offers[i].rating} />],
                ['Terjual', (i: number) => <span className="text-neutral-200">{p.offers[i].sold}</span>],
                ['Estimasi tiba', (i: number) => <span className="text-neutral-200">{p.offers[i].eta}</span>],
              ].map(([label, render]) => (
                <tr key={label as string}>
                  <td className="border-b border-line px-4 py-3 text-soft">{label as string}</td>
                  {p.offers.map((x, i) => (
                    <td key={i} className={`border-b border-l border-line px-4 py-3 ${x === best ? 'bg-accent/[0.04]' : ''}`}>
                      {(render as (i: number) => ReactNode)(i)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-4 py-4" />
                {p.offers.map((x, i) => (
                  <td key={i} className={`border-l border-line px-4 py-4 ${x === best ? 'bg-accent/[0.04]' : ''}`}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className={`inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md text-[13px] font-medium ${
                        x === best ? 'bg-accent text-accent-ink' : 'border border-line-strong text-neutral-100 hover:border-neutral-500'
                      }`}
                    >
                      Beli di {MARKETPLACES[x.mp].name} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-dim">Ongkir, voucher, dan biaya tambahan merupakan estimasi, bukan nilai checkout aktual. Diperbarui 12 menit lalu.</p>
      </section>

      {/* Quality + reviews */}
      <section className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="rounded-xl border border-line bg-panel p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-white">Skor kualitas</h3>
              <span className="font-mono text-3xl font-medium tabular-nums text-white">{qualityScore(p)}</span>
            </div>
            <p className="mt-1 text-sm text-dim">Diolah dari ulasan terverifikasi & foto pembeli</p>
            <div className="mt-6 space-y-4">
              {p.quality.map((q) => (
                <ScoreBar key={q.label} {...q} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-panel p-6">
            <h3 className="text-lg font-semibold text-white">Dijual oleh</h3>
            <div className="mt-4 space-y-1">
              {merchantIds.map((mid) => {
                const m = merchantById(mid)
                const mps = p.offers.filter((x) => x.merchantId === mid).map((x) => x.mp)
                return (
                  <button
                    key={mid}
                    type="button"
                    onClick={() => a.go({ name: 'merchant', id: mid })}
                    className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-raised"
                  >
                    <Avatar initials={m.initials} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1 text-sm font-medium text-white">
                        {m.name} {m.verified && <BadgeCheck className="h-3.5 w-3.5 text-sky-400" />}
                      </span>
                      <span className="mt-1 flex gap-1">
                        {mps.map((mp) => (
                          <MpBadge key={mp} mp={mp} />
                        ))}
                      </span>
                    </span>
                    <span className="text-xs text-soft">Lihat katalog</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:p-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Ulasan pembeli</h3>
              <p className="mt-1 text-sm text-dim">Digabung dari semua marketplace</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-1 rounded-md border border-line-strong p-1 sm:flex sm:w-auto">
              {(['all', 'shopee', 'tiktok', 'tokopedia'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setReviewMp(k)}
                  aria-pressed={reviewMp === k}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded px-1.5 py-1 text-sm sm:min-h-8 sm:px-2.5 ${reviewMp === k ? 'bg-raised text-white' : 'text-dim hover:text-soft'}`}
                >
                  {k === 'all' ? 'Semua' : <><MpBadge mp={k} /> {MARKETPLACES[k].name}</>}
                </button>
              ))}
            </div>
          </div>
          <ul>
            {reviews.length === 0 && <li className="p-6 text-sm text-dim">Belum ada ulasan dari marketplace ini.</li>}
            {reviews.map((r, i) => (
              <li key={i} className="border-b border-line p-4 last:border-b-0 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <MpBadge mp={r.mp} size="md" />
                    <div>
                      <div className="text-sm font-medium text-white">{r.user}</div>
                      <div className="text-xs text-dim">{r.variant} · {r.date}</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5" aria-label={`${r.rating} dari 5`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className={`h-1.5 w-4 rounded-full ${s <= r.rating ? 'bg-amber-300' : 'bg-line-strong'}`} />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-200">{r.text}</p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-dim">
                  <ThumbsUp className="h-3.5 w-3.5" /> {r.helpful} orang terbantu
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
