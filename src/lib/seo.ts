/**
 * Arama motorları ve yapay zeka ajanları için site kimliği — tek kaynak.
 * Başlık, açıklama, JSON-LD ve llms.txt buradan beslenir; CMS'teki eski
 * siteTitle / hero.subtitle değerleri artık kullanılmaz.
 */
import { MAIN_PRODUCTS, OTHER_PRODUCTS } from "./products";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.codeicon.co";
export const CONTACT_EMAIL = "hello@codeicon.co";
export const CONTACT_PHONE = "+90 (533) 889 99 44";
export const TAGLINE = "Karmaşık operasyonlar için sakin işletim sistemleri.";

export const SITE_TITLE = "CODEICON — Karmaşık operasyonlar için sakin işletim sistemleri";

export const SITE_DESCRIPTION =
  "CODEICON; MICE ve seyahat acenteleri için MICEOS, kongre organizatörleri için CONGROS ve mimarlık ofisleri için ARCHOS kurumsal yazılımlarını geliştirir. Türkiye, K.K.T.C. ve Birleşik Arap Emirlikleri'nde hizmet verir.";

export const OG_IMAGE = { url: "/brand/og-codeicon.png", width: 1200, height: 630, alt: "CODEICON" };

export const SITE_KEYWORDS = [
  "CODEICON",
  "MICEOS",
  "CONGROS",
  "ARCHOS",
  "MICE acente yazılımı",
  "seyahat acentesi yazılımı",
  "kongre yönetim sistemi",
  "kongre web sitesi",
  "etkinlik kayıt sistemi",
  "bildiri ve hakem yönetimi",
  "mimarlık ofis yazılımı",
  "mimarlık proje yönetimi",
  "kurumsal yazılım",
  "KKTC yazılım şirketi",
];

const ALL_PRODUCTS = [...MAIN_PRODUCTS, ...OTHER_PRODUCTS];

const productUrl = (href: string) => (href.startsWith("http") ? href : `${SITE_URL}${href}`);

/** schema.org JSON-LD: kurum, web sitesi ve sitede gösterilen ürünler. */
export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "CODEICON",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/codeicon-ci-cursor-vertical-dark@2x.png`,
        slogan: TAGLINE,
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        areaServed: [
          { "@type": "Country", name: "Türkiye" },
          { "@type": "Country", name: "Kuzey Kıbrıs Türk Cumhuriyeti" },
          { "@type": "Country", name: "Birleşik Arap Emirlikleri" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: CONTACT_EMAIL,
          telephone: "+90-533-889-99-44",
          contactType: "sales",
          areaServed: ["TR", "CY", "AE"],
          availableLanguage: ["Turkish", "English"],
        },
        makesOffer: ALL_PRODUCTS.map((p) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${SITE_URL}/#${p.anchor}` },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "CODEICON",
        description: TAGLINE,
        inLanguage: "tr-TR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...ALL_PRODUCTS.map((p) => ({
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#${p.anchor}`,
        name: p.name,
        url: productUrl(p.external ? p.href : `/#${p.anchor}`),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        audience: { "@type": "BusinessAudience", name: p.category },
        description: p.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
      })),
    ],
  };
}
