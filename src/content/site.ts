/**
 * Sitenin tek bilgi kaynağı. Müşteriden gerçek bilgiler geldiğinde yalnızca
 * src/content altındaki dosyalar güncellenir.
 *
 * TODO(müşteri): e-posta ve alan adı teyit edilecek.
 */
export const site = {
  name: "Binelli Kartalkaya",
  shortName: "Binelli",
  slogan: "1050 rakımdaki eviniz",
  altitude: 1050,
  description:
    "Binelli Kartalkaya, Bolu'da 1050 metre rakımda, bahçeli, 5 odalı kiralık villa. Kartalkaya, Gölcük, Abant ve Yedigöller'e yakın konaklama.",
  // TODO(müşteri): gerçek alan adı. Vercel'de NEXT_PUBLIC_SITE_URL ile de verilebilir.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.binellikartalkaya.com").replace(/\/$/, ""),
  locale: "tr_TR",
  phone: {
    display: "0532 058 90 00",
    e164: "+905320589000",
    wa: "905320589000",
  },
  // TODO(müşteri): e-posta adresi yoksa boş bırakın, sitede gösterilmez.
  email: "",
  instagram: {
    handle: "binellikartalkaya",
    url: "https://www.instagram.com/binellikartalkaya/",
  },
  address: {
    street: "Arıklar, Küme Evler Yolu No:49, Kındıra",
    postalCode: "14300",
    locality: "Merkez",
    region: "Bolu",
    country: "TR",
    display: "Arıklar, Küme Evler Yolu No:49, Kındıra, 14300 Bolu",
  },
  // Google Haritalar'daki işletme kaydının konumu.
  geo: { lat: 40.7182435, lng: 31.7634779 },
  mapsUrl: "https://www.google.com/maps?cid=16881245632805615758",
  mapQuery: "Binelli Kartalkaya, Arıklar Küme Evler Yolu No:49, Kındıra, Bolu",
  checkIn: "14:00", // TODO(müşteri): teyit
  checkOut: "12:00", // TODO(müşteri): teyit
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Villamız", href: "/villa" },
  { label: "Galeri", href: "/galeri" },
  {
    label: "Bolu'da Gezilecek Yerler",
    href: "/bolu-turistik-yerler",
    children: [
      { label: "Kartalkaya", href: "/bolu-turistik-yerler/kartalkaya" },
      { label: "Gölcük", href: "/bolu-turistik-yerler/golcuk" },
      { label: "Abant", href: "/bolu-turistik-yerler/abant" },
      { label: "Yedigöller", href: "/bolu-turistik-yerler/yedigoller" },
      { label: "Mudurnu", href: "/bolu-turistik-yerler/mudurnu" },
      { label: "Göynük", href: "/bolu-turistik-yerler/goynuk" },
      { label: "Mengen", href: "/bolu-turistik-yerler/mengen" },
      { label: "Sülüklü Göl", href: "/bolu-turistik-yerler/suluklu-gol" },
      { label: "Seben Kaya Evleri", href: "/bolu-turistik-yerler/seben-kaya-evleri" },
      { label: "Bolu Dağı", href: "/bolu-turistik-yerler/bolu-dagi" },
    ],
  },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];
