import { ArrowLeft, ArrowUp, MessageCircle, Shirt, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { MARKETPLACES, bestOffer, products, qualityScore, rupiah, total, type Product } from '../data'

type Msg = { role: 'user' | 'ai'; text: string }

function comparisonAnswer(question: string, items: Product[], budget: number | null) {
  const q = question.toLowerCase()
  const price = (p: Product) => total(bestOffer(p))
  const byPrice = [...items].sort((a, b) => price(a) - price(b))
  const eligible = byPrice.filter((p) => budget === null || price(p) <= budget)
  const byQuality = [...eligible].sort((a, b) => qualityScore(b) - qualityScore(a) || price(a) - price(b))
  if (/ulasan|review|rating/.test(q)) {
    return [...byPrice].sort((a, b) => b.rating - a.rating)
      .map((p) => `${p.name}: ${p.rating.toLocaleString('id-ID')}/5 dari ${p.reviewCount.toLocaleString('id-ID')} ulasan. ${p.ai.summary}`).join('\n\n')
  }
  if (/ukuran|size|fit/.test(q)) return items.map((p) => `${p.name}: ${p.ai.fit}.`).join('\n\n')
  if (/anggaran|budget|bujet/.test(q) && budget === null) return `Belum ada batas anggaran yang aktif. Total estimasi produk terpilih: ${byPrice.map((p) => `${p.name} ${rupiah(price(p))}`).join('; ')}.`
  if (!eligible.length) return `Tidak ada produk terpilih yang sesuai anggaran ${rupiah(budget!)}. Opsi terdekat adalah ${byPrice[0].name} dengan estimasi ${rupiah(price(byPrice[0]))}.`
  if (/kualitas|bagus|bahan|jahitan/.test(q)) {
    const p = byQuality[0]
    return `Di antara produk terpilih${budget === null ? '' : ' yang sesuai anggaran'}, ${p.name} punya skor kualitas tertinggi (${qualityScore(p)}/100) dengan estimasi total ${rupiah(price(p))}. ${p.ai.summary}`
  }
  if (/hemat|murah|harga|biaya|ongkir|anggaran|budget|bujet/.test(q)) {
    const p = eligible[0]
    const offer = bestOffer(p)
    return `Opsi termurah dari produk terpilih adalah ${p.name}: ${rupiah(total(offer))} di ${MARKETPLACES[offer.mp].name}, termasuk ongkir dan potongan voucher. ${budget === null ? '' : `Ada ${eligible.length} dari ${items.length} produk dalam anggaran ${rupiah(budget)}.`}`.trim()
  }
  return 'Untuk produk yang dipilih ini, saya bisa membahas harga, anggaran aktif, kualitas, ulasan, atau ukuran. Coba tanya “Mana yang paling murah?” atau “Bagaimana ulasannya?”'
}

function ContextThumbnail({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span aria-label="Foto tidak tersedia" role="img" className="grid size-10 shrink-0 place-items-center rounded bg-raised text-dim"><Shirt className="size-4" /></span>
    : <img onError={() => setFailed(true)} src={product.image} alt="" className="size-10 shrink-0 rounded object-cover" />
}

function ComparisonConversation({ items, budget, onBack, onGeneralChat }: { items: Product[]; budget: number | null; onBack: () => void; onGeneralChat: () => void }) {
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([])
  const feed = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (msgs.length && feed.current) feed.current.scrollTop = feed.current.scrollHeight
  }, [msgs.length])

  const price = (p: Product) => total(bestOffer(p))
  const sorted = [...items].sort((a, b) => price(a) - price(b))
  const cheapest = sorted[0]
  const eligible = sorted.filter((p) => budget === null || price(p) <= budget)
  const alternative = eligible.filter((p) => p.id !== cheapest.id)
    .sort((a, b) => qualityScore(b) - qualityScore(a) || price(a) - price(b))[0]
  const difference = alternative ? price(alternative) - price(cheapest) : 0
  const send = (question: string) => {
    const text = question.trim()
    if (!text) return
    setMsgs((previous) => [...previous, { role: 'user', text }, { role: 'ai', text: comparisonAnswer(text, items, budget) }])
    setInput('')
  }

  return (
    <>
      <div ref={feed} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        <section aria-label="Produk yang dibandingkan" className="rounded-xl border border-line-strong bg-ink p-3">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">Dari perbandingan · {items.length} produk</p>
          <ul className="grid gap-2 min-[440px]:grid-cols-2">
            {items.map((p) => <li key={p.id} className="flex min-w-0 items-start gap-2 rounded-md border border-line bg-raised p-2">
              <ContextThumbnail product={p} />
              <div className="min-w-0 text-sm leading-snug"><div className="font-medium text-white">{p.name}</div><div className="mt-1 text-soft">{rupiah(price(p))}</div></div>
            </li>)}
          </ul>
          {budget !== null && <p className="mt-2 text-sm text-soft">Batas anggaran: {rupiah(budget)} · {eligible.length} dari {items.length} produk sesuai</p>}
        </section>
        <p className="ml-auto w-fit max-w-[95%] rounded-lg bg-neutral-800 px-3 py-2 text-sm text-white">Mana yang paling layak dibeli dari produk ini?</p>
        <section aria-label="Rekomendasi" className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-soft">Totalin AI · Simulasi rekomendasi</p>
          <div className="rounded-xl border border-accent/40 bg-accent/[0.07] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{eligible.length ? 'Pilihan hemat' : 'Belum ada yang sesuai anggaran'}</p>
            <h3 className="mt-1 text-lg font-semibold leading-snug text-white">{cheapest.name}</h3>
            <p className="mt-1 text-sm font-semibold text-accent">{rupiah(price(cheapest))} · {MARKETPLACES[bestOffer(cheapest).mp].name}</p>
            <p className="mt-2 text-sm leading-relaxed text-soft">{!eligible.length && budget !== null
              ? `Ini opsi terdekat, tetapi totalnya masih ${rupiah(price(cheapest) - budget)} di atas anggaran.`
              : `${difference > 0 ? `Hemat ${rupiah(difference)} dibanding alternatif di bawah. ` : ''}Pilih ini jika total biaya jadi prioritas. Skor kualitasnya ${qualityScore(cheapest)}/100.`}</p>
          </div>
          {alternative && <div className="rounded-xl border border-line-strong bg-ink p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-soft">{qualityScore(alternative) > qualityScore(cheapest) ? 'Alternatif · Skor kualitas lebih tinggi' : 'Alternatif'}</p>
            <h3 className="mt-1 font-semibold text-white">{alternative.name} <span className="whitespace-nowrap">· {rupiah(price(alternative))}</span></h3>
            <p className="mt-1 text-sm leading-relaxed text-soft">Skor kualitas {qualityScore(alternative)}/100. {alternative.ai.pros[0] ? `Kelebihan: ${alternative.ai.pros[0]}.` : alternative.ai.verdict}</p>
          </div>}
          <p className="text-sm leading-relaxed text-soft">Berdasarkan estimasi biaya dan ulasan contoh pada tabel. Harga saat checkout bisa berubah.</p>
        </section>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong px-3 text-sm text-white hover:bg-raised"><ArrowLeft className="size-4" /> Kembali ke tabel</button>
          <button type="button" onClick={onGeneralChat} className="min-h-11 rounded-md px-3 text-sm text-soft hover:bg-raised hover:text-white">Chat umum</button>
        </div>
        <div aria-live="polite" className="space-y-3">
          {msgs.map((m, i) => <p key={i} className={`max-w-[95%] rounded-lg px-3 py-2 text-sm leading-relaxed wrap-anywhere whitespace-pre-line ${m.role === 'user' ? 'ml-auto bg-neutral-800 text-white' : 'border border-line-strong bg-raised text-soft'}`}>{m.text}</p>)}
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex shrink-0 gap-2 border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
        <input aria-label="Pertanyaan lanjutan tentang produk terpilih" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tanya lanjut soal kualitas…" className="min-h-11 min-w-0 flex-1 rounded-md border border-line-strong bg-ink px-3 text-base text-white placeholder:text-dim" />
        <button type="submit" aria-label="Kirim pertanyaan lanjutan" disabled={!input.trim()} className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-ink disabled:opacity-50"><ArrowUp className="h-4 w-4" /></button>
      </form>
    </>
  )
}

function answer(q: string, budget: number | null): string {
  const s = q.toLowerCase()
  const pool = products.filter((p) => budget === null || total(bestOffer(p)) <= budget)
  if (s.includes('murah') || s.includes('hemat')) {
    const p = [...pool].sort((a, b) => total(bestOffer(a)) - total(bestOffer(b)))[0]
    if (!p) return 'Belum ada produk yang sesuai anggaranmu. Coba naikkan batas anggaran.'
    const b = bestOffer(p)
    return `Pilihan termurah ${budget ? 'dalam anggaranmu ' : ''}adalah ${p.name} di ${MARKETPLACES[b.mp].name} dengan estimasi total ${rupiah(total(b))}, sudah termasuk ongkir dan voucher.`
  }
  if (s.includes('kualitas') || s.includes('bagus')) {
    const p = [...pool].sort((a, b) => qualityScore(b) - qualityScore(a))[0]
    return p ? `Skor kualitas tertinggi: ${p.name} (${qualityScore(p)}/100). ${p.ai.summary}` : 'Tidak ada produk dalam anggaran.'
  }
  return 'Saya bisa membantu mencari opsi termurah, kualitas terbaik, atau merangkum ulasan dari Shopee, TikTok Shop, dan Tokopedia. Coba tanyakan "mana yang paling murah?"'
}

type AssistantProps = {
  budget: number | null
  open: boolean
  onOpenChange: (open: boolean) => void
  items: Product[] | null
  onBack: () => void
  onGeneralChat: () => void
}

export default function AiAssistant({ budget, open, onOpenChange, items, onBack, onGeneralChat }: AssistantProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'ai', text: 'Hai! Saya Totalin AI. Tanyakan apa saja soal harga, kualitas, atau ulasan produk.' }])

  useEffect(() => {
    if (open) heading.current?.focus()
    else if (restoreFocus.current) {
      restoreFocus.current = false
      launcher.current?.focus()
    }
  }, [open, items])

  function dismiss() {
    restoreFocus.current = true
    onOpenChange(false)
  }

  const send = (text: string) => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { role: 'user', text }, { role: 'ai', text: answer(text, budget) }])
    setInput('')
  }

  return (
    <>
      {!open && (
      <button
        ref={launcher}
        type="button"
        onClick={() => onOpenChange(true)}
        aria-label="Tanya Totalin AI"
        aria-controls="totalin-assistant"
        aria-expanded={open}
        className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-100 px-3 text-left text-ink hover:bg-white md:fixed md:bottom-5 md:right-5 md:z-40 md:gap-3 md:rounded-xl md:py-2.5 md:pl-2.5 md:pr-5 md:shadow-xl"
      >
        <span className="grid place-items-center rounded-full md:size-9 md:bg-neutral-300/70">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span>
          <span className="text-sm font-semibold md:hidden">Tanya AI</span>
          <span className="hidden text-sm font-semibold md:block">Tanya Totalin AI</span>
          <span className="hidden font-mono text-xs text-neutral-600 md:block">Jawaban berbasis data harga</span>
        </span>
      </button>
      )}

    <section
      id="totalin-assistant"
      aria-labelledby="totalin-assistant-title"
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); dismiss() } }}
      className={`${open ? 'flex' : 'hidden'} fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[45] flex-col overflow-hidden rounded-xl border border-line-strong bg-panel shadow-2xl md:inset-x-auto md:right-5 md:bottom-5 ${items ? 'h-[min(740px,calc(100dvh-3rem-env(safe-area-inset-bottom)))] md:w-[min(34rem,calc(100vw-2.5rem))]' : 'h-[min(480px,calc(100dvh-1.5rem-env(safe-area-inset-bottom)))] md:w-[380px]'}`}
    >
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-ink">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="totalin-assistant-title" tabIndex={-1} ref={heading} className="text-sm font-semibold text-white">Tanya Totalin AI</h2>
            <p className="text-sm text-soft">{items ? 'Rekomendasi dari perbandinganmu' : 'Bantuan · Jawaban berbasis data harga'}</p>
          </div>
        <button type="button" onClick={dismiss} aria-label="Tutup asisten AI" className="grid size-11 shrink-0 place-items-center rounded text-dim hover:bg-raised hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>
      {items ? <ComparisonConversation key={items.map((p) => p.id).join(':')} items={items} budget={budget} onBack={onBack} onGeneralChat={onGeneralChat} /> : <>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[88%] rounded-lg px-3 py-2 text-sm leading-relaxed wrap-anywhere ${m.role === 'user' ? 'ml-auto bg-neutral-100 text-ink' : 'bg-raised text-neutral-200'}`}>
            {m.text}
          </div>
        ))}
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {['Mana yang paling murah?', 'Kualitas paling bagus?'].map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="min-h-11 rounded-md border border-line-strong px-2.5 py-1 text-sm text-soft hover:text-white">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex shrink-0 items-center gap-2 border-t border-line p-3"
      >
        <input aria-label="Pertanyaan untuk Totalin AI" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tulis pertanyaan…" className="h-11 min-w-0 flex-1 rounded-md bg-ink px-3 text-base text-white placeholder:text-dim" />
        <button type="submit" aria-label="Kirim" className="grid size-11 shrink-0 place-items-center rounded-md bg-accent text-accent-ink">
          <ArrowUp className="h-4 w-4" />
        </button>
      </form>
      </>}
    </section>
    </>
  )
}
