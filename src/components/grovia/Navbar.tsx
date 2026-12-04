"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import CiCursorLogo from "@/components/brand/CiCursorLogo";

const PRODUCTS = [
  { label: "MICE OS", href: "/#mice-os" },
  { label: "KONGRE", href: "/#kongre-os" },
  { label: "ARCH OS", href: "/#arch-os" },
  { label: "BORDRO CY", href: "/#bordro-cy" },
  { label: "hepp", href: "/#hepp-app" },
];

export default function Navbar({ content }: { content?: any }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const ctaText = content?.buttons?.navbarCtaText || "Bize Ulaşın";
  const rawCtaHref = content?.buttons?.navbarCtaHref || "#contact";
  const ctaHref = rawCtaHref.startsWith("#") ? `/${rawCtaHref}` : rawCtaHref;

  const defaultNavLinks = [
    { label: "Özellikler", href: "/#features" },
    { label: "Süreç", href: "/#process" },
    { label: "Blog", href: "/blog" },
  ];

  let rawNavLinks =
    content?.navigation?.headerLinks && content.navigation.headerLinks.length > 0
      ? content.navigation.headerLinks
      : defaultNavLinks;

  if (
    content?.blog?.enabled !== false &&
    !rawNavLinks.some(
      (l: any) =>
        l.href === "/blog" || l.href === "#blog" || l.label?.trim().toLowerCase() === "blog"
    )
  ) {
    rawNavLinks = [...rawNavLinks, { id: "blog-nav-link", label: "Blog", href: "/blog" }];
  }

  const navLinks = rawNavLinks.map((l: any) => ({
    ...l,
    href: l.href && l.href.startsWith("#") ? `/${l.href}` : l.href,
  }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled || mobileMenuOpen
          ? "bg-[#F4F3EF]/90 backdrop-blur-md border-[#0F1115]/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="grovia-container h-16 flex items-center justify-between gap-4">
        <Link href="/" onClick={close} aria-label="CODEICON ana sayfa" className="shrink-0 text-[17px]">
          <CiCursorLogo />
        </Link>

        {/* Ürün ekosistemi */}
        <div className="hidden lg:flex items-center gap-1 ci-mono text-[12px]">
          {PRODUCTS.map((p) => (
            <a
              key={p.href}
              href={p.href}
              className="px-2.5 py-1.5 rounded-lg text-[#4B4F58] hover:text-[#0F1115] hover:bg-[#0F1115]/5 transition-colors"
            >
              {p.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden md:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link: any, idx: number) => (
              <a
                key={link.id ? `nav-link-${link.id}` : `nav-link-${idx}`}
                href={link.href}
                className="px-3 py-2 rounded-lg text-[#4B4F58] hover:text-[#0F1115] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a href={ctaHref} className="ci-btn ci-btn--ink ci-btn--sm hidden sm:inline-flex ml-1">
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#0F1115] hover:bg-[#0F1115]/5 transition"
            aria-label={mobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#0F1115]/10 bg-[#F4F3EF]">
          <div className="grovia-container py-4 flex flex-col gap-1">
            <div className="ci-eyebrow mb-2">Ekosistem</div>
            <div className="grid grid-cols-2 gap-1.5 mb-3">
              {PRODUCTS.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  onClick={close}
                  className="ci-mono text-xs px-3 py-2.5 rounded-lg bg-white border border-[#0F1115]/10 text-[#0F1115]"
                >
                  {p.label}
                </a>
              ))}
            </div>
            {navLinks.map((link: any, idx: number) => (
              <a
                key={link.id ? `mob-link-${link.id}` : `mob-link-${idx}`}
                href={link.href}
                onClick={close}
                className="text-[15px] font-medium text-[#0F1115] py-2.5 px-1 border-b border-[#0F1115]/5"
              >
                {link.label}
              </a>
            ))}
            <a href={ctaHref} onClick={close} className="ci-btn ci-btn--ink w-full mt-3">
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
