"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import CiCursorLogo from "@/components/brand/CiCursorLogo";
import { MAIN_PRODUCTS, SITE_NAV } from "@/lib/products";

export default function Navbar({ content }: { content?: any }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const ctaText = content?.buttons?.navbarCtaText || "Bize Ulaşın";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "bg-[#F4F3EF]/95 backdrop-blur-md border-[#0F1115]/10" : "bg-[#F4F3EF] border-transparent"
      }`}
    >
      <nav className="grovia-container h-16 flex items-center justify-between gap-6">
        <Link href="/" onClick={close} aria-label="CODEICON ana sayfa" className="shrink-0 text-[17px]">
          <CiCursorLogo />
        </Link>

        <div className="hidden md:flex items-center gap-7 text-[14px] font-medium">
          {MAIN_PRODUCTS.map((p) => (
            <a
              key={p.key}
              href={p.external ? p.href : `/#${p.anchor}`}
              target={p.external ? "_blank" : undefined}
              rel={p.external ? "noopener noreferrer" : undefined}
              className="text-[#0F1115] hover:opacity-60 transition-opacity"
            >
              {p.name}
            </a>
          ))}
          <span className="w-px h-4 bg-[#0F1115]/15" />
          {SITE_NAV.map((l) => (
            <a key={l.href} href={l.href} className="text-[#4B4F58] hover:text-[#0F1115] transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href="/#contact" className="ci-btn ci-btn--ink ci-btn--sm hidden sm:inline-flex">
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-[#0F1115]/5 transition"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[#0F1115]/10 bg-[#F4F3EF]">
          <div className="grovia-container py-4 flex flex-col">
            {MAIN_PRODUCTS.map((p) => (
              <a
                key={p.key}
                href={p.external ? p.href : `/#${p.anchor}`}
                target={p.external ? "_blank" : undefined}
                rel={p.external ? "noopener noreferrer" : undefined}
                onClick={close}
                className="py-3 text-lg font-bold tracking-[-0.02em] border-b border-[#0F1115]/10"
              >
                {p.name}
              </a>
            ))}
            {SITE_NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-3 text-[15px] font-medium text-[#4B4F58] border-b border-[#0F1115]/10"
              >
                {l.label}
              </a>
            ))}
            <a href="/#contact" onClick={close} className="ci-btn ci-btn--ink w-full mt-4">
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
