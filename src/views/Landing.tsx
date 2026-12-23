import { ArrowRight, BadgeCheck, Heart, Link2, ListChecks, MousePointerClick, ScanSearch, Sparkles, Store, Wallet } from 'lucide-react'
import persona from '../assets/persona.jpg'
import { Label, MpBadge } from '../components/ui'
import { MARKETPLACES, bestOffer, merchantById, products, rupiah, total, type MP } from '../data'
import type { Actions } from '../App'

const hoodie = products.find((p) => p.id === 'hoodie')!
const tee = products.find((p) => p.id === 'oversized-tee')!

const FEATURES = [
  { icon: Wallet, tag: 'Total biaya', title: 'Lihat harga sampai checkout', body: 'Harga produk, ongkir, biaya layanan, asuransi, dan voucher dihitung jadi satu angka estimasi.' },
  { icon: ListChecks, tag: 'Kualitas', title: 'Skor kualitas dari ulasan', body: 'Bahan, jahitan, kesesuaian ukuran, dan warna dirangkum dari ulasan ketiga marketplace.' },
  { icon: Sparkles, tag: 'AI', title: 'Ringkasan & rekomendasi AI', body: 'Baca intisari ribuan ulasan, lalu kirim hasil perbandingan ke Totalin AI untuk saran pilihan.' },
  { icon: Store, tag: 'Merchant', title: 'Katalog merchant lengkap', body: 'Lihat profil toko, rating di tiap marketplace, dan harga seluruh katalognya berdampingan.' },
  { icon: ScanSearch, tag: 'Anggaran', title: 'Filter sesuai anggaran', body: 'Tetapkan batas belanja; produk yang totalnya melebihi anggaran langsung ditandai.' },
  { icon: Heart, tag: 'Wishlist', title: 'Simpan untuk nanti', body: 'Kumpulkan produk incaran dan pantau opsi total termurahnya kapan saja.' },
]

const STEPS = [
  { icon: Link2, title: 'Cari atau tempel tautan', body: 'Ketik nama produk atau tempel link dari Shopee, TikTok Shop, maupun Tokopedia.' },
  { icon: ScanSearch, title: 'Cocokkan produk setara', body: 'Totalin menemukan produk yang sama atau mirip di marketplace lain untuk kamu konfirmasi.' },
  { icon: MousePointerClick, title: 'Pilih total termurah', body: 'Bandingkan rincian biaya, kualitas, dan ulasan, lalu lanjut beli di marketplace pilihan.' },
]

const FAQ = [
  ['Apakah Totalin menjual produk?', 'Tidak. Totalin hanya membandingkan. Pembelian tetap dilakukan di Shopee, TikTok Shop, atau Tokopedia melalui tombol “Beli di marketplace”.'],
  ['Seberapa akurat estimasi total biayanya?', 'Ongkir, voucher, dan biaya tambahan adalah estimasi berdasarkan kota tujuan dan promo yang terpantau. Nilai checkout aktual bisa sedikit berbeda.'],
  ['Kategori apa saja yang didukung?', 'Saat ini Totalin fokus pada produk fashion, khususnya pakaian: kaos, kemeja, hoodie, jaket, celana, dan outer.'],
  ['Apakah rekomendasi AI selalu benar?', 'Ringkasan dan rekomendasi AI dibuat dari data harga dan ulasan. Gunakan sebagai bahan pertimbangan, bukan keputusan akhir.'],
]

function HeroPreview() {
  const offers = hoodie.offers.slice(0, 3)
  const min = Math.min(...offers.map(total))
  const max = Math.max(...offers.map(total))
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-accent/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line p-4">
          <img src={hoodie.image} alt="" className="size-14 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <Label>Hoodie · Rumah Hoodie</Label>
            <div className="mt-0.5 truncate font-semibold text-white">{hoodie.name}</div>
          </div>
        </div>
        <ul>
          {offers.map((o) => {
            const isBest = total(o) === min
            return (
              <li key={o.mp} className={`flex items-center gap-3 border-b border-line px-4 py-3 ${isBest ? 'bg-accent/[0.07]' : ''}`}>
                <MpBadge mp={o.mp} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-white">{MARKETPLACES[o.mp].name}</div>
                  <div className="truncate text-xs text-dim">harga {rupiah(o.price)} · ongkir {rupiah(o.shipping)} · voucher −{rupiah(o.voucher)}</div>
                </div>
                <div className="text-right">
                  <div className={`font-mono text-sm font-semibold tabular-nums ${isBest ? 'text-accent' : 'text-white'}`}>{rupiah(total(o))}</div>
                  {isBest && <div className="font-mono text-[10px] uppercase tracking-wider text-accent">Termurah</div>}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="flex items-start gap-3 p-4">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-ink"><Sparkles className="size-4" /></span>
          <p className="text-sm leading-relaxed text-soft"><span className="font-medium text-white">Ringkasan AI:</span> fleece tebal dan tidak berbulu setelah dicuci. Total termurah dari merchant resmi ada di TikTok Shop.</p>
        </div>
      </div>
      <div className="absolute -right-3 -top-7 hidden rounded-xl border border-line-strong bg-ink px-4 py-3 shadow-xl sm:block">
        <Label>Potensi hemat</Label>
        <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-white">{rupiah(max - min)}</div>
      </div>
    </div>
  )
}

export default function Landing({ a }: { a: Actions }) {
  const start = () => a.go({ name: 'home' })
  const cheapestTee = bestOffer(tee)
  const shopeeTee = tee.offers[0]
  const breakdown: [string, number][] = [
    ['Harga di etalase', shopeeTee.price],
    ['Ongkos kirim', shopeeTee.shipping],
    ['Biaya layanan & penanganan', shopeeTee.serviceFee + shopeeTee.handling],
    ['Asuransi pengiriman', shopeeTee.insurance],
    ['Voucher toko', -shopeeTee.voucher],
  ]

  return (
    <div className="overflow-x-clip">
      <section className="mx-auto grid max-w-[1320px] items-center gap-12 px-4 pb-16 pt-10 sm:px-5 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pb-24 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-3 py-1 text-sm text-soft">
            <span className="size-1.5 rounded-full bg-accent" /> Pembanding total biaya belanja pakaian
          </span>
          <h1 className="mt-6 text-[clamp(2.4rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            Satu layar.
            <br />
            Tiga marketplace.
            <br />
            <span className="text-dim">Total yang jujur.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-soft sm:text-lg">
            Totalin membandingkan harga, ongkir, voucher, kualitas, dan ulasan dari Shopee, TikTok Shop, dan Tokopedia, dibantu AI, supaya kamu tahu total biayanya sebelum checkout.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={start} className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-6 text-[15px] font-semibold text-accent-ink hover:brightness-105">
              Mulai bandingkan <ArrowRight className="size-4" />
            </button>
            <a href="#cara-kerja" className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line-strong px-6 text-[15px] font-medium text-white hover:bg-raised">
              Lihat cara kerja
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-sm text-dim">Data dari</span>
            {(Object.keys(MARKETPLACES) as MP[]).map((mp) => (
              <MpBadge key={mp} mp={mp} size="md" label />
            ))}
          </div>
        </div>
        <HeroPreview />
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
          {[
            ['12.480', 'Produk fashion terindeks'],
            ['2.316', 'Merchant terverifikasi'],
            ['Rp38rb', 'Rata-rata hemat per transaksi'],
            ['3', 'Marketplace dalam satu tampilan'],
          ].map(([n, l], i) => (
            <div key={l} className={`px-4 py-8 sm:px-8 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} lg:[&:nth-child(3)]:border-l`}>
              <div className="font-mono text-2xl font-medium tabular-nums tracking-tight text-white sm:text-4xl">{n}</div>
              <div className="mt-1 text-sm text-soft">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-20 sm:px-5 lg:grid-cols-2 lg:py-28">
        <div>
          <Label className="!text-accent">Masalahnya</Label>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Harga di etalase bukan harga yang kamu bayar.</h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-soft sm:text-lg">
            Ongkir, biaya layanan, dan asuransi baru muncul di halaman checkout. Membandingkannya berarti bolak-balik tiga aplikasi dan mencatat manual. Totalin merangkumnya untukmu.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <MpBadge mp={shopeeTee.mp} size="md" />
              <span className="truncate text-sm text-white">{tee.name}</span>
            </div>
            <Label>1 pcs</Label>
          </div>
          <ul className="mt-5 divide-y divide-line">
            {breakdown.map(([l, v]) => (
              <li key={l} className="flex items-center justify-between py-3 text-sm">
                <span className="text-soft">{l}</span>
                <span className={`font-mono tabular-nums ${v < 0 ? 'text-accent' : 'text-white'}`}>{v < 0 ? '−' : '+'}{rupiah(Math.abs(v))}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-line-strong pt-4">
            <span className="font-medium text-white">Total di Shopee</span>
            <span className="font-mono text-xl font-semibold tabular-nums text-white">{rupiah(total(shopeeTee))}</span>
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-accent/40 bg-accent/[0.07] p-3 text-sm">
            <BadgeCheck className="mt-0.5 size-4 shrink-0 text-accent" />
            <span className="text-soft">
              Opsi termurah: <span className="font-medium text-white">{MARKETPLACES[cheapestTee.mp].name} · {merchantById(cheapestTee.merchantId).name}</span>, total{' '}
              <span className="font-mono font-semibold text-accent">{rupiah(total(cheapestTee))}</span>, hemat {rupiah(total(shopeeTee) - total(cheapestTee))}.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 pb-20 sm:px-5 lg:pb-28">
        <div className="max-w-2xl">
          <Label className="!text-accent">Fitur</Label>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Semua yang kamu butuhkan sebelum checkout.</h2>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, tag, title, body }) => (
            <article key={title} className="bg-ink p-6 transition-colors hover:bg-panel sm:p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg border border-line-strong bg-raised text-white"><Icon className="size-5" /></span>
                <Label>{tag}</Label>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-20 border-y border-line bg-panel">
        <div className="mx-auto max-w-[1320px] px-4 py-20 sm:px-5 lg:py-28">
          <Label className="!text-accent">Cara kerja</Label>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Tiga langkah, tanpa pindah aplikasi.</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-dim">0{i + 1}</span>
                  <span className="h-px flex-1 bg-line-strong" />
                  <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-ink"><Icon className="size-5" /></span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] items-stretch gap-6 px-4 py-20 sm:px-5 lg:grid-cols-2 lg:py-28">
        <div className="flex flex-col justify-between rounded-2xl border border-line bg-panel p-6 sm:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-ink"><Sparkles className="size-4" /> Totalin AI</span>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Bingung memilih? Lempar perbandinganmu ke AI.</h2>
            <p className="mt-4 text-base leading-relaxed text-soft">Pilih beberapa produk, buka tabel Bandingkan, lalu tekan Tanya AI. Totalin AI menimbang total biaya, skor kualitas, dan ulasan untuk memberi rekomendasi.</p>
          </div>
          <div className="mt-8 space-y-3">
            <p className="ml-auto w-fit max-w-[90%] rounded-lg bg-neutral-800 px-3 py-2 text-sm text-white">Mana yang paling layak dibeli dari dua produk ini?</p>
            <div className="max-w-[92%] rounded-lg border border-accent/40 bg-accent/[0.07] p-4 text-sm">
              <Label className="!text-accent">Pilihan hemat</Label>
              <p className="mt-1 font-semibold text-white">{tee.name} · {rupiah(total(cheapestTee))}</p>
              <p className="mt-1 leading-relaxed text-soft">Hemat {rupiah(total(bestOffer(hoodie)) - total(cheapestTee))} dibanding hoodie. Pilih hoodie jika butuh kehangatan, karena skor kualitasnya lebih tinggi.</p>
            </div>
          </div>
        </div>
        <figure className="relative min-h-[440px] overflow-hidden rounded-2xl border border-line">
          <img src={persona} alt="Mahasiswi membandingkan harga belanja online di ponselnya" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <blockquote className="text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">“Dulu aku catat ongkir tiap aplikasi di notes. Sekarang cukup sekali cari, langsung kelihatan mana yang paling murah.”</blockquote>
            <div className="mt-4 text-sm text-soft">Fani · Mahasiswa & pekerja paruh waktu, Semarang</div>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-20 sm:px-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:pb-28">
        <div>
          <Label className="!text-accent">FAQ</Label>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Pertanyaan umum</h2>
        </div>
        <div className="divide-y divide-line rounded-xl border border-line">
          {FAQ.map(([q, ans], i) => (
            <details key={q} open={i === 0} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-white">
                {q}
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md border border-line-strong text-soft transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-soft">{ans}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 pb-20 sm:px-5 lg:pb-28">
        <div className="relative overflow-hidden rounded-2xl bg-accent px-6 py-14 text-accent-ink sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border-[40px] border-accent-ink/10" />
          <h2 className="relative max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">Belanja lebih tenang. Tahu totalnya dulu.</h2>
          <p className="relative mt-4 max-w-xl text-base sm:text-lg">Gratis digunakan. Bandingkan produk pertamamu dalam kurang dari satu menit.</p>
          <button type="button" onClick={start} className="relative mt-8 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-ink px-6 text-[15px] font-semibold text-white hover:bg-neutral-900">
            Mulai bandingkan <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </div>
  )
}
