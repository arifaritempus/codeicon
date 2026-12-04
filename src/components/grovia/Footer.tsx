"use client";

import { useState } from "react";
import Link from "next/link";
import CiCursorLogo from "@/components/brand/CiCursorLogo";
import { MAIN_PRODUCTS, OTHER_PRODUCTS, REGIONS, SITE_NAV } from "@/lib/products";
import { ProductMark } from "@/components/brand/ProductMarks";

export default function Footer({ content }: { content?: any }) {
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const email =
    content?.footer?.email ||
    content?.contact?.email ||
    content?.brand?.contactEmail ||
    "hello@codeicon.co";

  const copyright =
    content?.footer?.copyright ||
    `© 2026 CODEICON. Tüm hakları saklıdır.`;

  const newsletterTitle =
    content?.footer?.newsletterTitle ||
    content?.contact?.newsletterTitle ||
    "Bültene kaydolun";

  const newsletterButtonText =
    content?.buttons?.newsletterSubmitText ||
    content?.footer?.newsletterButtonText ||
    "Abone Ol";

  const newsletterSuccess =
    content?.footer?.newsletterSuccess ||
    content?.contact?.newsletterSuccess ||
    "✓ Bülten aboneliğiniz başarıyla kaydedildi!";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setSubscribed(true);
    }
  };

  const socials = content?.footer?.socials || {
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  };

  const legalLinks = Array.isArray(content?.footer?.legalLinks) ? content.footer.legalLinks : [];


  const socialItems = [
    {
      key: "linkedin",
      href: socials.linkedin,
      label: "LinkedIn",
      path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 1 0-.01-3.2 1.6 1.6 0 0 0 .01 3.2m1.4 9.74v-8.37H5.06v8.37z",
    },
    {
      key: "twitter",
      href: socials.twitter,
      label: "X",
      path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
  ].filter(
    (s) => s.href && !["https://x.com", "https://linkedin.com", "https://instagram.com"].includes(s.href.replace(/\/$/, ""))
  );

  const phone = content?.footer?.phone || content?.brand?.contactPhone;

  const linkCls = "text-[14px] text-white/70 hover:text-[#F4F3EF] transition-colors";
  const products = [...MAIN_PRODUCTS, ...OTHER_PRODUCTS];

  return (
    <footer className="bg-[#0F1115] text-[#F4F3EF]">
      <div className="grovia-container pt-16 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <Link href="/" aria-label="CODEICON ana sayfa" className="inline-block text-[19px]">
              <CiCursorLogo tone="paper" markClassName="h-6 w-auto" />
            </Link>
            <p className="mt-5 text-[15px] text-white/60 leading-relaxed max-w-sm">
              Karmaşık operasyonlar için <span className="ci-accent text-white/85">sakin</span> işletim sistemleri.
            </p>

            <div className="mt-10">
              <div className="ci-eyebrow ci-eyebrow--dark mb-3">{newsletterTitle}</div>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-sm text-[#C8F031]" role="status">
                  <span className="w-2 h-2 rounded-full bg-[#C8F031]" />
                  {newsletterSuccess}
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center gap-3 max-w-sm border-b border-white/25 focus-within:border-white transition-colors"
                >
                  <input
                    type="email"
                    required
                    aria-label="E-posta adresiniz"
                    placeholder="ad@sirket.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="bg-transparent py-3 text-[15px] text-[#F4F3EF] placeholder:text-white/30 focus:outline-none flex-1 min-w-0"
                  />
                  <button type="submit" className="text-sm font-semibold text-[#F4F3EF] hover:text-[#C8F031] transition-colors shrink-0">
                    {newsletterButtonText}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <div className="ci-eyebrow ci-eyebrow--dark mb-4">Ürünler</div>
              <ul className="space-y-2.5">
                {products.map((p) => (
                  <li key={p.key}>
                    <a
                      href={p.external ? p.href : `/#${p.anchor}`}
                      target={p.external ? "_blank" : undefined}
                      rel={p.external ? "noopener noreferrer" : undefined}
                      className={`${linkCls} inline-flex items-center gap-2.5`}
                    >
                      <ProductMark productKey={p.key} className="h-4 w-4" color="#F4F3EF" />
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="ci-eyebrow ci-eyebrow--dark mb-4">Şirket</div>
              <ul className="space-y-2.5">
                {SITE_NAV.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/#contact" className={linkCls}>
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="ci-eyebrow ci-eyebrow--dark mb-4">İletişim</div>
              <ul className="space-y-2.5">
                <li>
                  <a href={`mailto:${email}`} className={linkCls}>
                    {email}
                  </a>
                </li>
                {phone && (
                  <li>
                    <a href={`tel:${phone}`} className={linkCls}>
                      {phone}
                    </a>
                  </li>
                )}
                {REGIONS.map((r) => (
                  <li key={r} className="text-[14px] text-white/50">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px] text-white/45">
          <span>{copyright}</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link: any, idx: number) => (
              <a key={idx} href={link.href || "#"} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
            {socialItems.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
