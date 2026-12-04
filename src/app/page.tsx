import Navbar from "@/components/grovia/Navbar";
import Hero from "@/components/grovia/Hero";
import ProcessSteps from "@/components/grovia/ProcessSteps";
import Integrations from "@/components/grovia/Integrations";
import Pricing from "@/components/grovia/Pricing";
import CaseStudies from "@/components/grovia/CaseStudies";
import Faq from "@/components/grovia/Faq";
import ContactCta from "@/components/grovia/ContactCta";
import Footer from "@/components/grovia/Footer";
import SmoothScroll from "@/components/grovia/SmoothScroll";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/contentStore";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
    types: { "text/plain": "/llms.txt" },
  },
};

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
            .custom-eyebrow { font-family: var(--font-sans) !important; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600; font-size: 0.75rem; color: var(--brand-ink-soft); }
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

