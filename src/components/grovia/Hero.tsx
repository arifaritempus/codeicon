import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MAIN_PRODUCTS, OTHER_PRODUCTS, REGIONS } from "@/lib/products";
import { ProductMark } from "@/components/brand/ProductMarks";

export default function Hero({
  buttons,
  references,
}: {
  content?: any;
  brand?: any;
  assets?: any;
  buttons?: any;
  references?: any;
}) {
  const ctaText = buttons?.heroPrimaryText || "Bize Ulaşın";
  const ctaHref = buttons?.heroPrimaryHref || "#contact";

  const logos: any[] = references?.logos?.length ? references.logos : [];

  return (
    <>
      {/* ===== Giriş ===== */}
      <section className="pt-36 sm:pt-44 pb-20 sm:pb-28">
        <div className="grovia-container">
          <span className="ci-eyebrow">Kurumsal yazılım</span>

          <h1 className="mt-6 max-w-[17ch] text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] leading-[1.06] font-semibold tracking-[-0.04em] text-[#0F1115]">
            Karmaşık operasyonlar için <span className="ci-accent">sakin</span> işletim sistemleri.
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <p className="md:col-span-7 text-[17px] sm:text-lg leading-relaxed text-[#4B4F58] max-w-[58ch]">
              CODEICON; MICE acenteleri, kongre organizatörleri, mimarlık ofisleri ve işletmeler için bulut
              tabanlı yazılımlar geliştirir. Her ürün, tek bir sektörün gündelik işini sadeleştirmek için tasarlanır.
            </p>
            <div className="md:col-span-5 md:justify-self-end flex flex-wrap gap-3">
              <a href={ctaHref} className="ci-btn ci-btn--ink">
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#products" className="ci-btn ci-btn--ghost">
                Ürünler
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Ürünler ===== */}
      <section id="products" className="scroll-mt-20 pb-20 sm:pb-28">
        <div className="grovia-container">
          <div className="flex items-baseline justify-between gap-6 border-t border-[#0F1115] pt-5">
            <h2 className="text-[1.75rem] sm:text-[2.25rem] font-semibold tracking-[-0.035em] leading-tight">
              Ürünler
            </h2>
            <span className="ci-mono text-sm text-[#4B4F58]">0{MAIN_PRODUCTS.length + OTHER_PRODUCTS.length}</span>
          </div>

          <ul>
            {MAIN_PRODUCTS.map((p, i) => (
              <li
                key={p.key}
                id={p.anchor}
                className="scroll-mt-24 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-3 py-10 sm:py-12 border-b border-[#0F1115]/12"
              >
                <span className="md:col-span-1 ci-mono text-sm text-[#4B4F58] pt-2">0{i + 1}</span>
                <div className="md:col-span-4">
                  <h3 className="flex items-center gap-4 text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.04em] leading-none">
                    <ProductMark productKey={p.key} className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" />
                    {p.name}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-[#4B4F58]">{p.category}</p>
                </div>
                <p className="md:col-span-5 text-[16px] leading-relaxed text-[#0F1115]/85">{p.description}</p>
                <div className="md:col-span-2 md:justify-self-end md:pt-1">
                  <a
                    href={p.href}
                    target={p.external ? "_blank" : undefined}
                    rel={p.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1115] border-b border-[#0F1115]/30 hover:border-[#0F1115] pb-0.5 transition-colors whitespace-nowrap"
                  >
                    {p.linkLabel}
                    {p.external ? (
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </a>
                </div>
              </li>
            ))}
          </ul>

          {/* Diğer ürünler */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <span className="ci-eyebrow">Ayrıca</span>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 gap-8 max-w-md">
              {OTHER_PRODUCTS.map((p) => (
                <div key={p.key} id={p.anchor} className="scroll-mt-24">
                  <h3 className="flex items-center gap-3 text-xl font-bold tracking-[-0.03em]">
                    <ProductMark productKey={p.key} className="h-8 w-8 shrink-0" />
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#4B4F58]">{p.category}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#0F1115]/80">{p.description}</p>
                  <a
                    href={p.href}
                    target={p.external ? "_blank" : undefined}
                    rel={p.external ? "noopener noreferrer" : undefined}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold border-b border-[#0F1115]/30 hover:border-[#0F1115] pb-0.5 transition-colors"
                  >
                    {p.linkLabel}
                    {p.external ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Bölgeler ===== */}
      <section className="py-16 sm:py-20 bg-[#0F1115] text-[#F4F3EF]">
        <div className="grovia-container grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-4">
            <span className="ci-eyebrow ci-eyebrow--dark">Hizmet bölgeleri</span>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60 max-w-xs">
              Ekiplerimiz ve müşterilerimizle üç ülkede çalışıyoruz.
            </p>
          </div>
          <ul className="md:col-span-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-3">
            {REGIONS.map((r) => (
              <li key={r} className="flex items-center gap-3 text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.03em]">
                <span className="w-2 h-2 rounded-full bg-[#C8F031]" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Referanslar ===== */}
      {logos.length > 0 && (
        <section className="py-16 sm:py-20 border-b border-[#0F1115]/10">
          <div className="grovia-container grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <span className="ci-eyebrow">Birlikte çalıştıklarımız</span>
            </div>
            <div className="md:col-span-8 flex flex-wrap items-center gap-x-12 gap-y-6">
              {logos.map((logo: any, idx: number) =>
                logo.logoUrl || logo.imageUrl ? (
                  <img
                    key={idx}
                    src={logo.logoUrl || logo.imageUrl}
                    alt={logo.name || "Referans"}
                    className="h-8 w-auto max-w-[140px] object-contain grayscale opacity-70"
                  />
                ) : (
                  <span key={idx} className="text-base font-bold tracking-[-0.02em] text-[#0F1115]/60">
                    {logo.name}
                  </span>
                )
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
