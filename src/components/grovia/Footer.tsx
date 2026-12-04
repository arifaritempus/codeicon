"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CiCursorLogo from "@/components/brand/CiCursorLogo";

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
    "MICE & Acente Bültenine Kaydolun";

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

  const col1Title = content?.footer?.col1Title || "Sayfalar";
  const defaultNavLinks = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hakkımızda", href: "/#process" },
    { label: "Özellikler", href: "/#features" },
    { label: "Fiyatlandırma", href: "/#pricing" },
    { label: "Blog", href: "/blog" },
  ];

  let rawCol1Links =
    Array.isArray(content?.footer?.col1Links) && content.footer.col1Links.length > 0
      ? content.footer.col1Links
      : Array.isArray(content?.navigation?.footerLinks) && content.navigation.footerLinks.length > 0
      ? content.navigation.footerLinks
      : defaultNavLinks;

  if (
    content?.blog?.enabled !== false &&
    !rawCol1Links.some(
      (l: any) =>
        l.href === "/blog" ||
        l.href === "#blog" ||
        l.label?.trim().toLowerCase() === "blog"
    )
  ) {
    rawCol1Links = [...rawCol1Links, { label: "Blog", href: "/blog" }];
  }

  const col1Links = rawCol1Links.map((l: any) => ({
    ...l,
    href: l.href && l.href.startsWith("#") ? `/${l.href}` : l.href,
  }));

  const col2Title = content?.footer?.col2Title;
  const col2Links =
    Array.isArray(content?.footer?.col2Links) && content.footer.col2Links.length > 0
      ? content.footer.col2Links.map((l: any) => ({
          ...l,
          href: l.href && l.href.startsWith("#") ? `/${l.href}` : l.href,
        }))
      : null;

  const socials = content?.footer?.socials || {
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  };

  const legalLinks = Array.isArray(content?.footer?.legalLinks) ? content.footer.legalLinks : [];


  const description =
    content?.footer?.description ||
    "Karmaşık operasyonlar için sakin işletim sistemleri.";
  const phone = content?.footer?.phone || content?.brand?.contactPhone;
  const location = content?.footer?.location;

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

  const linkCls = "text-[14px] text-white/70 hover:text-[#F4F3EF] transition-colors";

  return (
    <footer className="bg-[#0F1115] text-[#F4F3EF] relative overflow-hidden">
      <div className="absolute inset-0 ci-grid-bg--dark opacity-50 pointer-events-none" />
      <div className="grovia-container relative pt-16 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <Link href="/" aria-label="CODEICON ana sayfa" className="inline-block text-[19px]">
              <CiCursorLogo tone="paper" markClassName="h-6 w-auto" />
            </Link>
            <p className="mt-5 text-[14.5px] text-white/60 leading-relaxed max-w-sm">{description}</p>

            <div className="mt-8">
              <div className="ci-mono text-[11.5px] uppercase text-white/50 mb-3">{newsletterTitle}</div>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-sm text-[#C8F031]" role="status">
                  <span className="ci-live-dot" />
                  {newsletterSuccess}
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center gap-1.5 max-w-sm rounded-xl border border-white/15 p-1.5 focus-within:border-[#C8F031] transition-colors"
                >
                  <input
                    type="email"
                    required
                    aria-label="E-posta adresiniz"
                    placeholder="ad@sirket.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="bg-transparent px-3 py-2 text-sm text-[#F4F3EF] placeholder:text-white/30 focus:outline-none flex-1 min-w-0"
                  />
                  <button type="submit" className="ci-btn ci-btn--accent ci-btn--sm shrink-0">
                    {newsletterButtonText}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <div className="ci-mono text-[11.5px] uppercase text-white/45 mb-4">{col1Title}</div>
              <ul className="space-y-2.5">
                {col1Links.map((link: any, idx: number) => (
                  <li key={idx}>
                    <Link href={link.href || "/"} className={linkCls}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="ci-mono text-[11.5px] uppercase text-white/45 mb-4">{col2Title || "Ekosistem"}</div>
              <ul className="space-y-2.5">
                {(col2Links || [
                  { label: "MICE Agency OS", href: "/#mice-os" },
                  { label: "KONGRE Cloud", href: "/#kongre-os" },
                  { label: "ARCH OS", href: "/#arch-os" },
                  { label: "BORDRO CY", href: "/#bordro-cy" },
                  { label: "hepp", href: "/#hepp-app" },
                ]).map((link: any, idx: number) => (
                  <li key={idx}>
                    <Link href={link.href || "/"} className={linkCls}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="ci-mono text-[11.5px] uppercase text-white/45 mb-4">İletişim</div>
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
                {location && <li className="text-[14px] text-white/50">{location}</li>}
                <li className="pt-1">
                  <a href="/#contact" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C8F031] hover:underline underline-offset-4">
                    Talep gönder <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col-reverse md:flex-row md:items-center justify-between gap-5 text-[12.5px] text-white/45">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{copyright}</span>
            {legalLinks.map((link: any, idx: number) => (
              <a key={idx} href={link.href || "#"} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {content?.footer?.showSystemStatus !== false && (
              <span className="inline-flex items-center gap-2 ci-mono text-[11.5px] text-white/60">
                <span className="ci-live-dot" />
                {content?.footer?.systemStatus || "Tüm Sistemler Operasyonel"}
              </span>
            )}
            {socialItems.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg border border-white/15 inline-flex items-center justify-center text-white/70 hover:text-[#0F1115] hover:bg-[#F4F3EF] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
