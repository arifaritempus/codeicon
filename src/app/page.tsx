import Navbar from "@/components/grovia/Navbar";
import Hero from "@/components/grovia/Hero";
import ProcessSteps from "@/components/grovia/ProcessSteps";
import FeatureTabs from "@/components/grovia/FeatureTabs";
import Integrations from "@/components/grovia/Integrations";
import Pricing from "@/components/grovia/Pricing";
import CaseStudies from "@/components/grovia/CaseStudies";
import Faq from "@/components/grovia/Faq";
import ContactCta from "@/components/grovia/ContactCta";
import Footer from "@/components/grovia/Footer";
import SmoothScroll from "@/components/grovia/SmoothScroll";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/contentStore";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.codeicon.co";
  const title =
    content?.brand?.siteTitle ||
    "CODEICON — MICE Acente Sistemi, Kongre SaaS, ARCH OS & KKTC Bordro ERP";
  const description =
    content?.hero?.subtitle ||
    "CODEICON; kurumsal MICE acente sistemi, kongre ve etkinlik SaaS platformu KONGRE, mimarlık ve şantiye platformu ARCH OS, KKTC Bordro CY ve hepp randevu ekosistemini sunan yeni nesil bulut yazılımlarıdır.";

  return {
    title,
    description,
    keywords: [
      "MICE acente sistemi",
      "MICE yönetim sistemi",
      "online MICE sistemi",
      "MICE programı",
      "MICE acente yazılımı",
      "turizm acente otomasyonu",
      "kongre yönetim sistemi",
      "kongre yazılımı",
      "abstract bildiri yönetim sistemi",
      "etkinlik yönetim platformu",
      "TCMB kur sabitleme acente",
      "acente rooming list",
      "transfer görev emri otomasyonu",
      "ARCH OS",
      "mimarlık ofis yazılımı",
      "mimarlık proje yönetim sistemi",
      "şantiye takip programı",
      "taşeron hakediş programı",
      "tasarım dondurma design freeze",
      "KKTC bordro programı",
      "BORDRO CY",
      "KKTC stopaj beyannamesi VD 17a",
      "KKTC sigorta prim bordrosu SS14",
      "CODEICON",
    ],
    alternates: {
      canonical: baseUrl,
      types: {
        "text/plain": "/llms.txt",
      },
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: baseUrl,
      title,
      description,
      siteName: "CODEICON",
      images: [
        {
          url: `${baseUrl}/images/mockups/dashboard.png`,
          width: 1200,
          height: 630,
          alt: "CODEICON Teknoloji Ekosistemi",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/images/mockups/dashboard.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: "/brand/ci-cursor-mark.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    },
  };
}

export default async function Home() {
  const content = await getSiteContent();

  const visibility = content?.visibility || {
    hero: true,
    process: true,
    features: true,
    integrations: false,
    pricing: false,
    caseStudies: false,
    faq: false,
    contact: true,
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden w-full max-w-full bg-[#F4F3EF] text-[#0F1115]">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* Gizli/eski bölümlerdeki CMS tipografi sınıfları → kurumsal kimlik */
            .custom-hero-title, .custom-section-title, .custom-card-title {
              font-family: var(--font-sans) !important;
              letter-spacing: -0.035em !important;
              line-height: 1.08 !important;
            }
            .custom-hero-accent { font-family: var(--font-serif-accent) !important; font-style: italic !important; font-weight: 400 !important; }
            .custom-hero-sub, .custom-section-sub { font-family: var(--font-sans) !important; color: var(--brand-ink-soft); line-height: 1.55 !important; }
            .custom-eyebrow { font-family: var(--font-mono) !important; text-transform: uppercase; letter-spacing: 0.02em; font-size: 0.75rem; color: var(--brand-ink-soft); }
          `,
        }}
      />
      <SmoothScroll />
      <Navbar content={content} />
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {visibility.hero && (
          <Hero
            content={{
              ...(content?.hero || {}),
              kongre: content?.kongre,
              arch: content?.arch,
              bordro: content?.bordro,
              hepp: content?.hepp,
            }}
            brand={content?.brand}
            assets={content?.assets}
            buttons={content?.buttons}
            references={content?.references}
          />
        )}
        {visibility.process && <ProcessSteps content={content?.process} />}
        {visibility.features && <FeatureTabs content={content?.features} />}
        {visibility.integrations && <Integrations content={content?.integrations} />}
        {visibility.pricing && <Pricing content={content?.pricing} />}
        {visibility.caseStudies && (
          <CaseStudies content={{ ...(content?.caseStudies || {}), ...(content?.references || {}) }} />
        )}
        {visibility.faq && <Faq content={content?.faq} />}
        {visibility.contact && (
          <ContactCta content={content?.contact} buttons={content?.buttons} />
        )}
      </main>
      <Footer content={content} />
    </div>
  );
}

