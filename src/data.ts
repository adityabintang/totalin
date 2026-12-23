import tee from './assets/tee.jpg'
import denim from './assets/denim.jpg'
import linen from './assets/linen.jpg'
import hoodie from './assets/hoodie.jpg'
import cargo from './assets/cargo.jpg'
import cardigan from './assets/cardigan.jpg'

export type MP = 'shopee' | 'tiktok' | 'tokopedia'

export const MARKETPLACES: Record<MP, { name: string; short: string; color: string; text: string }> = {
  shopee: { name: 'Shopee', short: 'SP', color: '#EE4D2D', text: '#fff' },
  tiktok: { name: 'TikTok Shop', short: 'TT', color: '#f5f5f5', text: '#0a0a0a' },
  tokopedia: { name: 'Tokopedia', short: 'TP', color: '#03AC0E', text: '#fff' },
}

export type Merchant = {
  id: string
  name: string
  initials: string
  city: string
  joined: string
  rating: number
  followers: string
  responseRate: number
  shipOnTime: number
  verified: boolean
  description: string
  presence: { mp: MP; rating: number; followers: string; badge: string }[]
  aiSummary: string
}

export type Offer = {
  mp: MP
  merchantId: string
  price: number
  shipping: number
  serviceFee: number
  handling: number
  insurance: number
  voucher: number
  rating: number
  sold: string
  eta: string
}

export type Review = {
  mp: MP
  user: string
  rating: number
  date: string
  variant: string
  text: string
  helpful: number
}

export type Product = {
  id: string
  name: string
  category: string
  image: string
  material: string
  sizes: string[]
  colors: string[]
  quality: { label: string; score: number }[]
  reviewCount: number
  rating: number
  offers: Offer[]
  ai: { verdict: string; summary: string; pros: string[]; cons: string[]; fit: string; confidence: number }
  reviews: Review[]
}

export const merchants: Merchant[] = [
  {
    id: 'kaosan',
    name: 'Kaosan Studio',
    initials: 'KS',
    city: 'Bandung',
    joined: '2019',
    rating: 4.9,
    followers: '182rb',
    responseRate: 98,
    shipOnTime: 97,
    verified: true,
    description: 'Brand basic tee lokal dengan cotton combed 24s–16s. Produksi sendiri di Bandung.',
    presence: [
      { mp: 'shopee', rating: 4.9, followers: '96rb', badge: 'Star+' },
      { mp: 'tiktok', rating: 4.8, followers: '61rb', badge: 'Official' },
      { mp: 'tokopedia', rating: 4.9, followers: '25rb', badge: 'Power Merchant' },
    ],
    aiSummary:
      'Konsisten di ketiga marketplace. Pembeli memuji bahan tebal dan jahitan rapi; keluhan utama adalah pengiriman lambat saat flash sale. Harga paling kompetitif biasanya di TikTok Shop karena voucher live.',
  },
  {
    id: 'denimlokal',
    name: 'Denim Lokal Co.',
    initials: 'DL',
    city: 'Jakarta Barat',
    joined: '2018',
    rating: 4.8,
    followers: '94rb',
    responseRate: 95,
    shipOnTime: 94,
    verified: true,
    description: 'Spesialis denim 12–14oz, washing manual. Melayani custom panjang lengan.',
    presence: [
      { mp: 'shopee', rating: 4.8, followers: '52rb', badge: 'Star' },
      { mp: 'tokopedia', rating: 4.8, followers: '42rb', badge: 'Official Store' },
    ],
    aiSummary:
      'Kualitas denim dinilai sepadan dengan harganya. Ukuran cenderung kecil, banyak pembeli menyarankan naik satu ukuran. Respons chat cepat di Tokopedia.',
  },
  {
    id: 'linenia',
    name: 'Linenia',
    initials: 'LN',
    city: 'Yogyakarta',
    joined: '2021',
    rating: 4.7,
    followers: '48rb',
    responseRate: 92,
    shipOnTime: 91,
    verified: false,
    description: 'Kemeja linen dan rayon untuk iklim tropis. Pewarna ramah lingkungan.',
    presence: [
      { mp: 'shopee', rating: 4.7, followers: '30rb', badge: 'Star' },
      { mp: 'tiktok', rating: 4.6, followers: '18rb', badge: 'Seller' },
    ],
    aiSummary:
      'Bahan adem dan nyaman, namun mudah kusut sesuai karakter linen. Beberapa ulasan menyebut warna sedikit berbeda dari foto.',
  },
  {
    id: 'rumahhoodie',
    name: 'Rumah Hoodie',
    initials: 'RH',
    city: 'Bandung',
    joined: '2017',
    rating: 4.8,
    followers: '210rb',
    responseRate: 97,
    shipOnTime: 96,
    verified: true,
    description: 'Hoodie dan crewneck fleece 280–330gsm. Sablon dan bordir custom.',
    presence: [
      { mp: 'shopee', rating: 4.8, followers: '120rb', badge: 'Star+' },
      { mp: 'tiktok', rating: 4.8, followers: '70rb', badge: 'Official' },
      { mp: 'tokopedia', rating: 4.7, followers: '20rb', badge: 'Power Merchant' },
    ],
    aiSummary:
      'Merchant dengan volume tertinggi di kategori hoodie. Fleece tebal dan tidak berbulu setelah dicuci. Pengemasan dinilai rapi dengan plastik zip.',
  },
  {
    id: 'urbanpeak',
    name: 'UrbanPeak Official',
    initials: 'UP',
    city: 'Surabaya',
    joined: '2020',
    rating: 4.6,
    followers: '76rb',
    responseRate: 90,
    shipOnTime: 89,
    verified: true,
    description: 'Celana cargo, chino, dan outerwear utilitarian untuk aktivitas harian.',
    presence: [
      { mp: 'tiktok', rating: 4.6, followers: '50rb', badge: 'Official' },
      { mp: 'tokopedia', rating: 4.6, followers: '26rb', badge: 'Official Store' },
    ],
    aiSummary:
      'Desain disukai dan banyak kantong fungsional. Beberapa pembeli melaporkan benang sisa pada jahitan. Pengembalian barang diproses cukup cepat.',
  },
  {
    id: 'rajutsenja',
    name: 'Rajut Senja',
    initials: 'RS',
    city: 'Solo',
    joined: '2022',
    rating: 4.9,
    followers: '33rb',
    responseRate: 99,
    shipOnTime: 95,
    verified: false,
    description: 'Knitwear rajut mesin dan tangan. Produksi batch kecil.',
    presence: [
      { mp: 'shopee', rating: 4.9, followers: '21rb', badge: 'Star' },
      { mp: 'tiktok', rating: 4.9, followers: '12rb', badge: 'Seller' },
    ],
    aiSummary:
      'Rating sangat tinggi dengan ulasan detail. Rajutan lembut dan tidak gatal. Stok sering habis cepat karena produksi terbatas.',
  },
  {
    id: 'grosirfashion',
    name: 'Grosir Fashion ID',
    initials: 'GF',
    city: 'Jakarta Pusat',
    joined: '2016',
    rating: 4.5,
    followers: '340rb',
    responseRate: 88,
    shipOnTime: 86,
    verified: false,
    description: 'Reseller dan grosir pakaian dari Tanah Abang. Harga murah untuk pembelian satuan maupun lusinan.',
    presence: [
      { mp: 'shopee', rating: 4.5, followers: '180rb', badge: 'Star' },
      { mp: 'tiktok', rating: 4.4, followers: '110rb', badge: 'Seller' },
      { mp: 'tokopedia', rating: 4.5, followers: '50rb', badge: 'Power Merchant' },
    ],
    aiSummary:
      'Harga dasar paling rendah, tetapi kualitas bervariasi antar batch. Cocok untuk pembeli yang mengutamakan harga; perhatikan tabel ukuran sebelum membeli.',
  },
]

const o = (
  mp: MP,
  merchantId: string,
  price: number,
  shipping: number,
  serviceFee: number,
  handling: number,
  insurance: number,
  voucher: number,
  rating: number,
  sold: string,
  eta: string,
): Offer => ({ mp, merchantId, price, shipping, serviceFee, handling, insurance, voucher, rating, sold, eta })

export const products: Product[] = [
  {
    id: 'oversized-tee',
    name: 'Oversized Heavyweight Tee 16s',
    category: 'Kaos',
    image: tee,
    material: 'Cotton combed 16s, 240gsm',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Hitam', 'Putih', 'Abu misty', 'Navy'],
    quality: [
      { label: 'Bahan', score: 92 },
      { label: 'Jahitan', score: 88 },
      { label: 'Kesesuaian ukuran', score: 81 },
      { label: 'Warna sesuai foto', score: 94 },
    ],
    reviewCount: 12840,
    rating: 4.8,
    offers: [
      o('shopee', 'kaosan', 89000, 12000, 2500, 1000, 600, 10000, 4.9, '18rb+', '2–3 hari'),
      o('tiktok', 'kaosan', 85000, 14000, 1900, 0, 500, 15000, 4.8, '9rb+', '2–4 hari'),
      o('tokopedia', 'kaosan', 92000, 10000, 1000, 0, 600, 5000, 4.9, '4rb+', '2–3 hari'),
      o('shopee', 'grosirfashion', 69000, 12000, 2500, 1000, 500, 0, 4.4, '31rb+', '3–5 hari'),
    ],
    ai: {
      verdict: 'Layak dibeli',
      summary:
        'Kaos tebal dengan jatuhan oversized yang rapi. Mayoritas pembeli dari ketiga marketplace puas dengan ketebalan bahan dan warna yang tidak cepat pudar. Ukuran cenderung besar — pilih satu ukuran di bawah biasanya.',
      pros: ['Bahan tebal, tidak menerawang', 'Warna awet setelah 10+ kali cuci', 'Kerah rib tidak melar'],
      cons: ['Ukuran lebih besar dari tabel', 'Sedikit menyusut di cucian pertama'],
      fit: 'Turun 1 ukuran',
      confidence: 91,
    },
    reviews: [
      { mp: 'shopee', user: 'r***a', rating: 5, date: '3 hari lalu', variant: 'Hitam, L', text: 'Bahannya beneran tebal, jatuhnya bagus. Sudah dicuci 3x masih hitam pekat.', helpful: 128 },
      { mp: 'tiktok', user: 'fani.s', rating: 5, date: '1 minggu lalu', variant: 'Abu misty, M', text: 'Beli pas live dapet voucher 15rb. Total jadi paling murah dibanding Shopee. Kualitas sama persis.', helpful: 86 },
      { mp: 'tokopedia', user: 'b***o', rating: 4, date: '2 minggu lalu', variant: 'Putih, XL', text: 'Bagus tapi kebesaran, harusnya ambil L. Pengiriman cepat sampai Semarang 2 hari.', helpful: 41 },
      { mp: 'shopee', user: 'd***i', rating: 3, date: '3 minggu lalu', variant: 'Navy, M (Grosir Fashion ID)', text: 'Dari toko grosir lebih murah tapi bahannya terasa lebih tipis dari ekspektasi.', helpful: 63 },
    ],
  },
  {
    id: 'denim-jacket',
    name: 'Trucker Denim Jacket 14oz Washed',
    category: 'Jaket',
    image: denim,
    material: 'Denim 14oz, 100% cotton',
    sizes: ['M', 'L', 'XL'],
    colors: ['Light wash', 'Mid wash'],
    quality: [
      { label: 'Bahan', score: 90 },
      { label: 'Jahitan', score: 93 },
      { label: 'Kesesuaian ukuran', score: 72 },
      { label: 'Warna sesuai foto', score: 86 },
    ],
    reviewCount: 4210,
    rating: 4.7,
    offers: [
      o('shopee', 'denimlokal', 289000, 18000, 3000, 1000, 1500, 25000, 4.8, '3rb+', '2–4 hari'),
      o('tokopedia', 'denimlokal', 279000, 16000, 1000, 0, 1500, 10000, 4.8, '2rb+', '2–3 hari'),
      o('tiktok', 'grosirfashion', 219000, 20000, 2200, 0, 1200, 20000, 4.3, '6rb+', '3–5 hari'),
    ],
    ai: {
      verdict: 'Layak, perhatikan ukuran',
      summary:
        'Denim kaku di awal namun melunak setelah beberapa kali pakai. Jahitan dobel dan kancing logam dinilai kokoh. Banyak pembeli menyarankan naik satu ukuran karena potongan pas badan.',
      pros: ['Jahitan dobel kokoh', 'Washing natural', 'Kancing logam tidak berkarat'],
      cons: ['Potongan kecil', 'Kaku di minggu pertama'],
      fit: 'Naik 1 ukuran',
      confidence: 87,
    },
    reviews: [
      { mp: 'tokopedia', user: 'a***n', rating: 5, date: '5 hari lalu', variant: 'Mid wash, XL', text: 'Denimnya tebal, washing-nya cakep. Seller fast response soal ukuran.', helpful: 54 },
      { mp: 'shopee', user: 'k***y', rating: 4, date: '2 minggu lalu', variant: 'Light wash, L', text: 'Bagus tapi sempit di lengan. Untung bisa tukar ukuran.', helpful: 37 },
      { mp: 'tiktok', user: 'jojo.fit', rating: 3, date: '1 bulan lalu', variant: 'Light wash, L', text: 'Murah di TikTok tapi warnanya beda sedikit dari foto, lebih pucat.', helpful: 22 },
    ],
  },
  {
    id: 'linen-shirt',
    name: 'Kemeja Linen Lengan Pendek Relaxed',
    category: 'Kemeja',
    image: linen,
    material: 'Linen blend 55% / Rayon 45%',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Sage', 'Putih', 'Terracotta'],
    quality: [
      { label: 'Bahan', score: 85 },
      { label: 'Jahitan', score: 84 },
      { label: 'Kesesuaian ukuran', score: 89 },
      { label: 'Warna sesuai foto', score: 76 },
    ],
    reviewCount: 2980,
    rating: 4.6,
    offers: [
      o('shopee', 'linenia', 139000, 14000, 2500, 1000, 800, 15000, 4.7, '5rb+', '3–4 hari'),
      o('tiktok', 'linenia', 129000, 16000, 1900, 0, 700, 10000, 4.6, '3rb+', '3–5 hari'),
      o('tokopedia', 'grosirfashion', 109000, 12000, 1000, 0, 600, 0, 4.4, '7rb+', '2–4 hari'),
    ],
    ai: {
      verdict: 'Pilihan adem untuk harian',
      summary:
        'Kemeja ringan yang nyaman untuk cuaca panas. Ukuran sesuai tabel. Keluhan berulang adalah bahan mudah kusut dan warna cream yang sedikit lebih kuning dari foto.',
      pros: ['Sangat adem', 'Ukuran akurat', 'Kancing batok kelapa'],
      cons: ['Mudah kusut', 'Warna sedikit berbeda dari foto'],
      fit: 'Sesuai ukuran',
      confidence: 84,
    },
    reviews: [
      { mp: 'shopee', user: 'm***a', rating: 5, date: '1 minggu lalu', variant: 'Sage, M', text: 'Adem banget dipakai kuliah seharian. Ukurannya pas sesuai chart.', helpful: 45 },
      { mp: 'tiktok', user: 'nadya.k', rating: 4, date: '2 minggu lalu', variant: 'Cream, S', text: 'Warnanya agak kekuningan, tapi tetap cakep. Wajib disetrika.', helpful: 30 },
    ],
  },
  {
    id: 'hoodie',
    name: 'Basic Pullover Hoodie Fleece 330gsm',
    category: 'Hoodie',
    image: hoodie,
    material: 'Cotton fleece 330gsm',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Misty grey', 'Hitam', 'Cream', 'Maroon'],
    quality: [
      { label: 'Bahan', score: 95 },
      { label: 'Jahitan', score: 90 },
      { label: 'Kesesuaian ukuran', score: 87 },
      { label: 'Warna sesuai foto', score: 91 },
    ],
    reviewCount: 21500,
    rating: 4.8,
    offers: [
      o('shopee', 'rumahhoodie', 189000, 15000, 3000, 1000, 1000, 20000, 4.8, '40rb+', '2–3 hari'),
      o('tiktok', 'rumahhoodie', 179000, 17000, 2200, 0, 900, 25000, 4.8, '22rb+', '2–4 hari'),
      o('tokopedia', 'rumahhoodie', 195000, 12000, 1000, 0, 1000, 10000, 4.7, '8rb+', '2–3 hari'),
      o('tiktok', 'grosirfashion', 139000, 17000, 2200, 0, 800, 10000, 4.3, '15rb+', '3–5 hari'),
    ],
    ai: {
      verdict: 'Sangat direkomendasikan',
      summary:
        'Hoodie dengan skor kualitas tertinggi di kategorinya. Fleece tebal, hangat, dan tidak berbulu setelah dicuci. Harga total terendah dari merchant resmi ada di TikTok Shop berkat voucher toko.',
      pros: ['Fleece tebal 330gsm', 'Tidak berbulu', 'Tali hoodie tebal dan rapi'],
      cons: ['Terlalu hangat untuk siang hari', 'Restock warna cream lama'],
      fit: 'Sesuai ukuran',
      confidence: 94,
    },
    reviews: [
      { mp: 'tiktok', user: 'arka.d', rating: 5, date: '2 hari lalu', variant: 'Misty grey, L', text: 'Tebal parah, enak buat motoran malam. Checkout pas live lebih murah.', helpful: 210 },
      { mp: 'shopee', user: 's***h', rating: 5, date: '1 minggu lalu', variant: 'Hitam, XL', text: 'Sudah order ketiga kalinya. Kualitas konsisten.', helpful: 98 },
      { mp: 'tokopedia', user: 'w***u', rating: 4, date: '3 minggu lalu', variant: 'Maroon, M', text: 'Bagus, cuma ongkir dari Bandung ke Medan agak mahal.', helpful: 17 },
    ],
  },
  {
    id: 'cargo-pants',
    name: 'Cargo Pants Ripstop Relaxed Fit',
    category: 'Celana',
    image: cargo,
    material: 'Cotton ripstop 10oz',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Olive', 'Hitam', 'Khaki'],
    quality: [
      { label: 'Bahan', score: 86 },
      { label: 'Jahitan', score: 74 },
      { label: 'Kesesuaian ukuran', score: 83 },
      { label: 'Warna sesuai foto', score: 88 },
    ],
    reviewCount: 6370,
    rating: 4.5,
    offers: [
      o('tiktok', 'urbanpeak', 199000, 19000, 2200, 0, 1100, 30000, 4.6, '10rb+', '3–5 hari'),
      o('tokopedia', 'urbanpeak', 209000, 15000, 1000, 0, 1100, 15000, 4.6, '4rb+', '2–4 hari'),
      o('shopee', 'grosirfashion', 159000, 15000, 2500, 1000, 900, 5000, 4.3, '12rb+', '3–5 hari'),
    ],
    ai: {
      verdict: 'Bagus, cek jahitan saat tiba',
      summary:
        'Desain dan bahan ripstop disukai, kantong samping fungsional. Sekitar 8% ulasan menyebut benang sisa atau jahitan kurang rapi. Ukuran pinggang sesuai, panjang cocok untuk tinggi 165–180cm.',
      pros: ['Bahan ripstop kuat', 'Banyak kantong', 'Pinggang karet + kancing'],
      cons: ['Jahitan kurang rapi di beberapa batch', 'Kurang cocok untuk tinggi < 160cm'],
      fit: 'Sesuai ukuran',
      confidence: 79,
    },
    reviews: [
      { mp: 'tiktok', user: 'gilang.p', rating: 5, date: '4 hari lalu', variant: 'Olive, 32', text: 'Voucher 30rb pas live, totalnya jadi lebih murah dari Tokopedia. Bahan kuat.', helpful: 72 },
      { mp: 'tokopedia', user: 'h***i', rating: 3, date: '2 minggu lalu', variant: 'Hitam, 30', text: 'Ada benang sisa di kantong, tapi celananya nyaman.', helpful: 28 },
    ],
  },
  {
    id: 'cardigan',
    name: 'Knit Cardigan Ribbed V-Neck',
    category: 'Outer',
    image: cardigan,
    material: 'Acrylic-cotton knit 7gg',
    sizes: ['All size fit L'],
    colors: ['Sage', 'Cream', 'Mocca', 'Hitam'],
    quality: [
      { label: 'Bahan', score: 93 },
      { label: 'Jahitan', score: 91 },
      { label: 'Kesesuaian ukuran', score: 85 },
      { label: 'Warna sesuai foto', score: 90 },
    ],
    reviewCount: 1890,
    rating: 4.9,
    offers: [
      o('shopee', 'rajutsenja', 159000, 13000, 2500, 1000, 800, 10000, 4.9, '2rb+', '3–4 hari'),
      o('tiktok', 'rajutsenja', 155000, 15000, 1900, 0, 800, 12000, 4.9, '1rb+', '3–5 hari'),
      o('tokopedia', 'grosirfashion', 119000, 12000, 1000, 0, 600, 0, 4.4, '5rb+', '2–4 hari'),
    ],
    ai: {
      verdict: 'Kualitas premium',
      summary:
        'Rajutan lembut, tidak gatal, dan tidak melar. Rating tertinggi di daftar ini. Versi grosir jauh lebih murah namun ulasannya menyebut rajutan lebih renggang.',
      pros: ['Lembut, tidak gatal', 'Kancing kayu rapi', 'Tidak melar'],
      cons: ['All size, kurang untuk tubuh besar', 'Stok cepat habis'],
      fit: 'All size (setara L)',
      confidence: 88,
    },
    reviews: [
      { mp: 'shopee', user: 'l***a', rating: 5, date: '6 hari lalu', variant: 'Sage', text: 'Lembut banget dan warnanya persis di foto. Packing pakai kertas, cantik.', helpful: 61 },
      { mp: 'tiktok', user: 'rossi.h', rating: 5, date: '3 minggu lalu', variant: 'Cream', text: 'Worth it! Rajutannya rapat, nggak gatal sama sekali.', helpful: 33 },
    ],
  },
]

export const total = (x: Offer) => x.price + x.shipping + x.serviceFee + x.handling + x.insurance - x.voucher

export const bestOffer = (p: Product) => p.offers.reduce((a, b) => (total(b) < total(a) ? b : a))

export const qualityScore = (p: Product) => Math.round(p.quality.reduce((s, q) => s + q.score, 0) / p.quality.length)

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')

export const rupiahShort = (n: number) => (n >= 1000 ? `Rp${Math.round(n / 1000)}rb` : rupiah(n))

export const merchantById = (id: string) => merchants.find((m) => m.id === id)!

export const productsByMerchant = (id: string) => products.filter((p) => p.offers.some((x) => x.merchantId === id))
