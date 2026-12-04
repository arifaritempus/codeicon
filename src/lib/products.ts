/**
 * CODEICON ürün ekosistemi — tek kaynak.
 * Alt markalar (kimlik v4.1): MICEOS, CONGROS, ARCHOS. Ek ürün: hepp.
 */

export type Product = {
  key: string;
  anchor: string;
  name: string;
  category: string;
  description: string;
  href: string;
  linkLabel: string;
  external?: boolean;
};

export const MAIN_PRODUCTS: Product[] = [
  {
    key: "mice",
    anchor: "miceos",
    name: "MICEOS",
    category: "MICE & seyahat acenteleri",
    description:
      "Kurumsal etkinlik, toplantı ve grup seyahati düzenleyen acenteler için teklif, operasyon ve finans süreçlerini tek yerde toplayan acente yazılımı.",
    href: "/#contact",
    linkLabel: "Demo talep et",
  },
  {
    key: "kongre",
    anchor: "congros",
    name: "CONGROS",
    category: "Kongre & etkinlik organizatörleri",
    description:
      "Dernekler, acenteler ve kongre organizatörleri için kongre web sitesi, katılımcı kaydı ve bilimsel program yönetimini bir araya getiren platform.",
    href: "https://congros.codeicon.co",
    linkLabel: "congros.codeicon.co",
    external: true,
  },
  {
    key: "arch",
    anchor: "archos",
    name: "ARCHOS",
    category: "Mimarlık & iç mimarlık ofisleri",
    description:
      "Mimarlık ofisleri için proje aşamalarını, müşteri onaylarını ve şantiye sürecini düzenli tutan ofis yazılımı.",
    href: "/#contact",
    linkLabel: "Demo talep et",
  },
];

export const OTHER_PRODUCTS: Product[] = [
  {
    key: "hepp",
    anchor: "hepp",
    name: "hepp",
    category: "Online randevu",
    description: "İşletmeler ve müşterileri için mobil ve web üzerinden randevu platformu.",
    href: "https://hepp.app",
    linkLabel: "hepp.app",
    external: true,
  },
];

export const REGIONS = ["Türkiye", "K.K.T.C.", "Birleşik Arap Emirlikleri"];

/** "Nasıl çalışıyoruz" adımları — sitede ve llms.txt'de aynı metin. */
export const PROCESS_STEPS = [
  {
    title: "Tanışma",
    text: "İşinizi ve mevcut süreçlerinizi dinliyor, hangi ürünün ve hangi modüllerin size uygun olduğunu birlikte belirliyoruz.",
  },
  {
    title: "Kurulum",
    text: "Hesabınızı açıyor, verilerinizi aktarıyor ve sistemi ekibinizin çalışma düzenine göre ayarlıyoruz.",
  },
  {
    title: "Kullanım",
    text: "Ekibinizi eğitiyor, canlıya geçişte yanınızda oluyor ve sonrasında doğrudan destek veriyoruz.",
  },
];

export const SITE_NAV = [
  { label: "Ürünler", href: "/#products" },
  { label: "Yaklaşım", href: "/#process" },
  { label: "Blog", href: "/blog" },
];
