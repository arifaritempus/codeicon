"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Laptop,
  Calendar,
  Building2,
  Calculator,
  Smartphone,
} from "lucide-react";

type SystemId = "mice" | "kongre" | "arch" | "bordro" | "hepp";

export default function Hero({
  content,
  assets,
  buttons,
  references,
}: {
  content?: any;
  brand?: any;
  assets?: any;
  buttons?: any;
  references?: any;
}) {
  const [activeSystem, setActiveSystem] = useState<SystemId>("mice");

  const title = content?.title || "MICE Acente Sistemi, Kongre";
  const titleAccent = content?.titleAccent || "& Kurumsal İşletim Sistemleri";
  const subtitle =
    content?.subtitle ||
    "B2B MICE acentelerinden kongre yönetimine, mimarlık stüdyolarından KKTC bordro ERP'sine ve akıllı randevu pazaryerine; operasyonları sıfır hataya indiren entegre teknoloji ekosistemi.";

  const ctaPrimaryText = buttons?.heroPrimaryText || content?.ctaPrimary || "Demoyu Keşfedin";
  const ctaPrimaryHref = buttons?.heroPrimaryHref || "#contact";
  const ctaSecondaryText = "Ürünleri İncele";
  const ctaSecondaryHref = "#products";

  const heroMockupImage = assets?.heroMockupImage || "/images/mockups/dashboard.png";

  const systems: Record<
    SystemId,
    {
      id: string;
      tag: string;
      title: string;
      subtitle: string;
      description: string;
      domain: string;
      badge: string;
      image: string;
      icon: any;
      highlights: { label: string; val: string }[];
      ctaText: string;
      ctaHref: string;
      isExternal?: boolean;
    }
  > = {
    mice: {
      id: "mice-os",
      tag: "MICE AGENCY OS",
      title: "MICE Agency OS",
      subtitle: "B2B MICE Acente İşletim Sistemi & Kur Motoru",
      description:
        "TCMB saat 15:30 kur sabitleme, Sejour & Uçuş API entegrasyonu, WhatsApp şoför görev emri ve tek tıkla Excel rooming listesi eşleme ile kurumsal acentelerin hata payını sıfırlayan bulut altyapısı.",
      domain: "app.codeicon.co",
      badge: "Canlı & Satışta",
      image: heroMockupImage,
      icon: Laptop,
      highlights: [
        { label: "TCMB Canlı Kur", val: "15:30 Çek-in Kuru Sabitleme" },
        { label: "Uçuş & Transfer", val: "Rötar Korumalı WhatsApp Görev Emri" },
        { label: "Rooming List", val: "Excel'den Tek Tıkla Sıfır Hata Eşleme" },
        { label: "ERP Entegrasyon", val: "Sejour, Logo & Netsis Çift Yönlü" },
      ],
      ctaText: "MICE OS Demosu Al",
      ctaHref: "#contact",
    },
    kongre: {
      id: "kongre-os",
      tag: "KONGRE CLOUD SAAS",
      title: "KONGRE Cloud",
      subtitle: "Bağımsız Domainli Çok Kiracılı Kongre & Bildiri Platformu",
      description:
        "Dernekler ve acenteler için tek tıkla bağımsız web sitesi açan; bildiri (abstract) toplama, çift kör hakemlik puanlama motoru, 3 saniyede QR akredite ve sponsor portalını yöneten SaaS.",
      domain: "portal.kongre.cloud",
      badge: "Multi-Tenant Bulut",
      image: "/images/kongre/kongre-portal.webp",
      icon: Calendar,
      highlights: [
        { label: "Özel Domain", val: "kongre2026.org (Otomatik SSL)" },
        { label: "Bildiri / Abstract", val: "Çift Kör Hakem Puanlama Motoru" },
        { label: "Hızlı Akredite", val: "3 Saniyede QR Kodlu Yaka Kartı" },
        { label: "Sponsor Portalı", val: "Stant Yerleşimi & Kota Yönetimi" },
      ],
      ctaText: "KONGRE Demosu Al",
      ctaHref: "#contact",
    },
    arch: {
      id: "arch-os",
      tag: "ARCH OS MİMARLIK",
      title: "ARCH OS",
      subtitle: "Mimarlık Stüdyosu & Anahtar Teslim Şantiye İşletim Sistemi",
      description:
        "Röleve'den ruhsata Design Freeze (/approve/[token]), fotoğraflı ve canvas çizimli şantiye kusur (snag) listesi, birim fiyatlı BOQ metrajı ve Çift Cüzdan (Ofis Turnkey vs İşveren Escrow) yönetimi.",
      domain: "app.archos.live",
      badge: "TR & KKTC Standartları",
      image: "/images/arch/arch-dashboard.jpg",
      icon: Building2,
      highlights: [
        { label: "Design Freeze", val: "/approve/[token] Dijital Müşteri Onayı" },
        { label: "Şantiye Snag", val: "Fotoğraflı & Canvas Çizimli Kusur Kaydı" },
        { label: "BOQ & Metraj", val: "Kümülatif Taşeron Hakediş Motoru" },
        { label: "Çift Cüzdan", val: "Ofis Turnkey & İşveren Emanet Kasası" },
      ],
      ctaText: "ARCH OS Demosu Al",
      ctaHref: "#contact",
    },
    bordro: {
      id: "bordro-cy",
      tag: "BORDRO CY ERP",
      title: "BORDRO CY",
      subtitle: "%100 KKTC Mevzuat Uyumlu Bulut Bordro & İK ERP'si",
      description:
        "Net'ten Brüt'e hatasız hesaplama, 70.893 ₺ brüt asgari ücret vergi koruması, Form VD 17a Stopaj Beyannamesi, Sosyal Sigortalar Form SS14 (D1/D2) ve İhtiyat Sandığı İ.S. 22A resmi matbu formları.",
      domain: "app.bordro.cy",
      badge: "%100 KKTC Mevzuat",
      image: "/images/bordro/bordro-matbu-bos.svg",
      icon: Calculator,
      highlights: [
        { label: "Asgari Ücret", val: "70.893 ₺ Tam Vergi Koruması" },
        { label: "Resmi Belgeler", val: "Form VD 17a, SS14 & İ.S. 22A" },
        { label: "Bordro Düzeni", val: "D1, D2 Gruplama & Sicil Sıralaması" },
        { label: "Matbu Pusula", val: "KVKK Korumalı 4 Kutulu Hesap Pusulası" },
      ],
      ctaText: "BORDRO CY Demosu Al",
      ctaHref: "#contact",
    },
    hepp: {
      id: "hepp-app",
      tag: "HEPP MOBİL & WEB",
      title: "hepp",
      subtitle: "Yeni Nesil Akıllı Randevu, Hizmet & Rezervasyon Pazaryeri",
      description:
        "Kuaför, güzellik merkezi, klinik, veteriner ve bağımsız uzmanlar için saniyeler içinde randevu oluşturan, WhatsApp/SMS hatırlatmalı ve doğrudan komisyonsuz tahsilat sunan randevu ekosistemi.",
      domain: "hepp.app",
      badge: "Mobil & Web Platform",
      image: "/images/hepp/hepp-home.png",
      icon: Smartphone,
      highlights: [
        { label: "Hızlı Randevu", val: "15 Saniyede Anında Onay & Rezervasyon" },
        { label: "WhatsApp & SMS", val: "Otomatik Hatırlatma & No-Show Koruması" },
        { label: "İşletme Yönetimi", val: "Takvim, Personel & Müşteri Geçmişi" },
        { label: "Komisyonsuz", val: "İşletmeye Doğrudan ve Şeffaf Ödeme" },
      ],
      ctaText: "hepp.app'i Ziyaret Et",
      ctaHref: "https://hepp.app",
      isExternal: true,
    },
  };

  const tabs: { id: SystemId; label: string }[] = [
    { id: "mice", label: "MICE OS" },
    { id: "kongre", label: "KONGRE" },
    { id: "arch", label: "ARCH OS" },
    { id: "bordro", label: "BORDRO CY" },
    { id: "hepp", label: "hepp" },
  ];

  const current = systems[activeSystem];

  const pillars = [
    {
      id: "mice-os",
      icon: Laptop,
      tag: "B2B Turizm",
      title: "MICE Agency OS",
      lead: "Acente Operasyon, Kur & Saha Omurgası",
      description:
        "Kongre, bayi toplantısı ve kurumsal etkinliklerde TCMB canlı kur sabitleme, uçuş API entegreli şoför WhatsApp görev emri ve matbu Excel rooming listelerini tek tıkla sisteme aktarma.",
      bullets: [
        ["TCMB 15:30 Kuru", "Çek-in günü döviz kurunu kilitleyerek kur farkı zararını sıfırlar."],
        ["Uçuş & WhatsApp", "THY/Pegasus rötarlarını takip edip şoföre anında görev emri iletir."],
        ["Tek Tıkla Rooming", "Dağınık Excel oda listelerini tek saniyede hatasız eşler."],
        ["Sejour & Muhasebe", "Sejour, Logo ve Netsis ile çift yönlü cari mutabakat."],
      ],
      cta: "MICE OS Demosu",
      domain: "app.codeicon.co",
    },
    {
      id: "kongre-os",
      icon: Calendar,
      tag: "Multi-Tenant SaaS",
      title: "KONGRE Cloud",
      lead: "Bağımsız Domainli Kongre, Sempozyum & Etkinlik",
      description:
        "Dernek ve acentelerin tek tıkla kendi domaininde kongre sitesi açtığı; bildiri (abstract) toplama, çift kör hakemlik, QR kodlu hızlı akredite ve sponsor portallarını yönettiği çok kiracılı SaaS.",
      bullets: [
        ["Özel Alan Adı", "Her kongre kendi domaininde (kongre2026.org) ve SSL ile açılır."],
        ["Bildiri & Hakem", "Sözel/Poster bildiri toplama ve çift kör bağımsız hakem puanlaması."],
        ["3 Saniye QR Akredite", "Kayıt masasında sıra beklemeden anında termal yaka kartı baskısı."],
        ["Sponsor Portalı", "Platin/altın sponsorlar için bağımsız stant ve kota giriş ekranı."],
      ],
      cta: "KONGRE Demosu",
      domain: "portal.kongre.cloud",
    },
    {
      id: "arch-os",
      icon: Building2,
      tag: "Mimarlık & Şantiye",
      title: "ARCH OS",
      lead: "Stüdyo, Hakediş & Şantiye İşletim Sistemi",
      description:
        "Röleve'den anahtar teslime mimarlık stüdyolarının bulut işletim sistemi. Tasarım dondurma, fotoğraflı şantiye kusur takibi, kümülatif taşeron hakedişi ve çift cüzdan mimarisi.",
      bullets: [
        ["Design Freeze", "/approve/[token] ile işverenden dijital revizyon onayı alınır ve proje dondurulur."],
        ["Şantiye Snag", "Sahadan fotoğraflı ve canvas çizimli kusurlar anında taşerona atanır."],
        ["BOQ & Hakediş", "Metrajlı birim fiyat listeleri ve kümülatif taşeron hakediş motoru."],
        ["Çift Cüzdan", "Ofis anahtar teslim geliri ile işveren emanet (escrow) kasası tam izole."],
      ],
      cta: "ARCH OS Demosu",
      domain: "app.archos.live",
    },
    {
      id: "bordro-cy",
      icon: Calculator,
      tag: "KKTC Mevzuat %100",
      title: "BORDRO CY",
      lead: "KKTC Standartlarında Bulut Bordro & İK",
      description:
        "Kuzey Kıbrıs mevzuatına tam uyumlu bulut bordro ERP'si. Net'ten Brüt'e hatasız hesaplama, asgari ücret vergi muafiyeti, Form VD 17a Stopaj Beyannamesi ve Form SS14 sigorta bildirgeleri.",
      bullets: [
        ["70.893 ₺ Vergi Koruması", "24/1982 sayılı yasa gereğince asgari ücrete kadar sıfır vergi."],
        ["Form VD 17a & SS14", "Gelir ve Vergi Dairesi ile Sosyal Sigortalar Dairesi bildirgeleri hazır."],
        ["D1/D2 Gruplama & Sicil", "Sigorta numarasına göre küçükten büyüğe yasal sıralama."],
        ["4 Kutulu Matbu Pusula", "Kazançlar, kesintiler, işveren maliyeti ve net tutar şablonu."],
      ],
      cta: "BORDRO CY Demosu",
      domain: "app.bordro.cy",
    },
  ];

  const defaultLogos = [
    { name: "TEMPUS TRAVEL" },
    { name: "LA TOUR EVENT" },
    { name: "RAVENTO TRAVEL" },
    { name: "NOVA TRAVEL" },
    { name: "PLUTO MICE" },
  ];
  const logos =
    references?.logos && references.logos.length > 0 ? references.logos : defaultLogos;

  const metrics = [
    { value: "5", unit: "dikey SaaS", label: "Entegre kurumsal altyapı" },
    { value: "15:30", unit: "TCMB", label: "Canlı kur kilitleme garantisi" },
    { value: "3 sn", unit: "QR", label: "Akredite & termal yaka kartı" },
    { value: "%100", unit: "KKTC", label: "Gelir & sigortalar mevzuatı" },
  ];

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[640px] ci-grid-bg [mask-image:linear-gradient(to_bottom,black,transparent)] pointer-events-none" />

      <div className="grovia-container relative">
        {/* ===== Başlık ===== */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0F1115]/10 bg-white/70 pl-2.5 pr-3.5 py-1.5 mb-7">
            <span className="ci-live-dot" />
            <span className="ci-mono text-[11.5px] text-[#4B4F58] uppercase tracking-[0.02em]">
              CODEICON Teknoloji Ekosistemi
            </span>
          </div>

          <h1 className="text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.045em] text-[#0F1115] break-words">
            {title}{" "}
            <span className="ci-accent font-normal text-[#0F1115]">{titleAccent}</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#4B4F58] leading-relaxed max-w-2xl">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={ctaPrimaryHref} className="ci-btn ci-btn--ink">
              <span>{ctaPrimaryText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href={ctaSecondaryHref} className="ci-btn ci-btn--ghost">
              <span>{ctaSecondaryText}</span>
            </a>
          </div>

          <p className="mt-10 ci-mono text-[13px] text-[#4B4F58]">
            <span className="text-[#0F1115] font-semibold">&gt;:</span> Karmaşık operasyonlar için sakin işletim sistemleri.
            <span className="ci-caret" />
          </p>
        </div>

        {/* ===== Ekosistem konsolu ===== */}
        <div className="mt-14 sm:mt-20 rounded-[24px] bg-[#16191F] text-[#F4F3EF] overflow-hidden shadow-[0_40px_80px_-40px_rgba(15,17,21,0.45)]">
          {/* Sekme çubuğu */}
          <div className="flex items-center gap-3 border-b border-white/10 px-3 sm:px-4">
            <div className="hidden sm:flex items-center gap-1.5 pr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <div
              role="tablist"
              aria-label="CODEICON ürünleri"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2.5"
            >
              {tabs.map((tab) => {
                const selected = activeSystem === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSystem(tab.id)}
                    className={`ci-mono shrink-0 inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-[12px] sm:text-[13px] transition-colors cursor-pointer ${
                      selected
                        ? "bg-white/10 text-[#F4F3EF]"
                        : "text-white/50 hover:text-white/85"
                    }`}
                  >
                    {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#C8F031]" />}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={current.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-5 sm:p-8 lg:p-10 animate-grovia-fade"
          >
            {/* Sol: bilgi */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="ci-eyebrow ci-eyebrow--dark">{current.tag}</span>
                <span className="inline-flex items-center gap-2 text-[11.5px] text-white/70 ci-mono">
                  <span className="ci-live-dot" />
                  {current.badge}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em]">{current.title}</h2>
              <p className="mt-2 text-sm font-medium text-white/85">{current.subtitle}</p>
              <p className="mt-4 text-sm text-white/60 leading-relaxed">{current.description}</p>

              <dl className="mt-6 border-t border-white/10">
                {current.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="grid grid-cols-[minmax(0,9.5rem)_1fr] gap-3 py-2.5 border-b border-white/10 text-[13px]"
                  >
                    <dt className="ci-mono text-white/45 text-[12px] pt-px">{h.label}</dt>
                    <dd className="text-white/90">{h.val}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a
                  href={current.ctaHref}
                  target={current.isExternal ? "_blank" : undefined}
                  rel={current.isExternal ? "noopener noreferrer" : undefined}
                  className="ci-btn ci-btn--accent ci-btn--sm"
                >
                  <span>{current.ctaText}</span>
                  {current.isExternal ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </a>
                <a href={`#${current.id}`} className="ci-btn ci-btn--ghost-dark ci-btn--sm">
                  Detayları Gör
                </a>
              </div>
            </div>

            {/* Sağ: ekran görüntüsü */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F4F3EF] p-1.5 sm:p-2">
                <div className="flex items-center justify-between px-2.5 pt-1 pb-2">
                  <span className="ci-mono text-[11px] text-[#4B4F58]">https://{current.domain}</span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 ci-mono text-[11px] text-[#3D5200]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8F031]" />
                    çevrimiçi
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-[#0F1115]/10 overflow-hidden flex items-center justify-center min-h-[240px] sm:min-h-[340px]">
                  <img
                    src={current.image}
                    alt={`${current.title} ekran görüntüsü`}
                    className="w-full h-[240px] sm:h-[340px] object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Metrikler ===== */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 rounded-[20px] border border-[#0F1115]/10 bg-white overflow-hidden">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`p-5 sm:p-6 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              } border-[#0F1115]/10`}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[#0F1115]">
                  {m.value}
                </span>
                <span className="ci-mono text-[11px] uppercase text-[#4B4F58]">{m.unit}</span>
              </div>
              <div className="mt-1.5 text-[13px] text-[#4B4F58]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* ===== 5 amiral sistem ===== */}
        <div id="products" className="scroll-mt-24 pt-24 sm:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
            <div className="lg:col-span-7">
              <span className="ci-eyebrow">Uzmanlaşmış yazılımlar</span>
              <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[1.05]">
                5 amiral sistem. Sıfır <span className="ci-accent">hata</span> payı.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] sm:text-base text-[#4B4F58] leading-relaxed">
              Her sektöre jenerik çözümler değil; işin mutfağında geliştirilmiş tam teşekküllü işletim sistemleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.id}
                  id={p.id}
                  className="scroll-mt-24 ci-card p-6 sm:p-8 flex flex-col transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(15,17,21,0.25)]"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-10 h-10 rounded-xl bg-[#0F1115] text-[#F4F3EF] inline-flex items-center justify-center">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
                    </span>
                    <span className="ci-mono text-[11px] text-[#4B4F58]">
                      0{idx + 1} · {p.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.04em]">{p.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-[#0F1115]">{p.lead}</p>
                  <p className="mt-3 text-sm text-[#4B4F58] leading-relaxed">{p.description}</p>

                  <ul className="mt-6 space-y-3 flex-1">
                    {p.bullets.map(([k, v]) => (
                      <li key={k} className="flex gap-3 text-[13.5px] leading-relaxed">
                        <span className="mt-[7px] w-3 h-[3px] rounded-full bg-[#0F1115] shrink-0" />
                        <span className="text-[#4B4F58]">
                          <strong className="font-semibold text-[#0F1115]">{k}:</strong> {v}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-5 border-t border-[#0F1115]/10 flex items-center justify-between gap-3">
                    <a href="#contact" className="ci-btn ci-btn--ink ci-btn--sm">
                      <span>{p.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="ci-mono text-[11px] text-[#4B4F58] truncate">{p.domain}</span>
                  </div>
                </article>
              );
            })}

            {/* hepp — geniş koyu kart */}
            <article
              id="hepp-app"
              className="scroll-mt-24 md:col-span-2 rounded-[20px] bg-[#0F1115] text-[#F4F3EF] p-6 sm:p-10 overflow-hidden relative"
            >
              <div className="absolute inset-0 ci-grid-bg--dark opacity-60 pointer-events-none" />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="ci-eyebrow ci-eyebrow--dark">05 · hepp mobil & web</span>
                    <span className="ci-mono text-[11px] text-white/50">Randevu pazaryeri</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em]">
                    Her anında <span className="ci-accent">Hepp</span> yanında.
                  </h3>
                  <p className="mt-4 text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-xl">
                    Kuaför, güzellik salonu, klinik, veteriner ve bağımsız uzmanlar için yeni nesil online randevu
                    platformu. Müşteriler saniyeler içinde randevu alır; işletme onaylar, hepp WhatsApp ve SMS ile
                    anında hatırlatır.
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 rounded-xl overflow-hidden">
                    {[
                      ["15 Saniyede Rezervasyon", "Mobil ve webden anında uygun saat dilimini seçip onaylama."],
                      ["WhatsApp Hatırlatma", "Unutulan randevuları ve no-show oranını sıfıra indiren otomasyon."],
                      ["İşletme Takvim Portalı", "Personel vardiyası, hizmet süreleri ve ciro istatistikleri."],
                      ["%0 Komisyonlu Ödeme", "İşletmenin kendi pos veya nakit kasasına doğrudan akış."],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-[#0F1115] p-4">
                        <div className="text-[13px] font-semibold text-white">{k}</div>
                        <p className="mt-1 text-[12.5px] text-white/50 leading-relaxed">{v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="https://hepp.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ci-btn ci-btn--accent ci-btn--sm"
                    >
                      <span>hepp.app&apos;e Git</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[12.5px] text-white/50">
                      KKTC ve Türkiye genelinde aktif randevu pazaryeri
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-5 flex justify-center">
                  <div className="rounded-[22px] p-2 bg-white/5 border border-white/10 max-w-[280px]">
                    <img
                      src="/images/hepp/hepp-home.png"
                      alt="hepp randevu uygulaması"
                      className="w-full h-auto rounded-2xl object-contain"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* ===== Referans logoları ===== */}
        <div className="mt-20 pt-10 border-t border-[#0F1115]/10">
          <p className="ci-mono text-[11.5px] uppercase text-[#4B4F58] text-center mb-7">
            Öncü turizm acenteleri, kongre organizasyonları &amp; kurumsal ekipler tarafından tercih ediliyor
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {logos.map((logo: any, idx: number) =>
              logo.imageUrl || logo.logoUrl ? (
                <img
                  key={idx}
                  src={logo.imageUrl || logo.logoUrl}
                  alt={logo.name || "Referans"}
                  className="h-7 w-auto object-contain grayscale opacity-70"
                />
              ) : (
                <span
                  key={idx}
                  className="text-[15px] font-bold tracking-[-0.02em] text-[#0F1115]/60"
                >
                  {logo.name}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
