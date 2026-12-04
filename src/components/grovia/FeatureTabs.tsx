"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const SPEC_ROWS: Record<string, { k: string; v: string; done?: boolean }[]> = {
  "mice-os-tab": [
    { k: "TCMB çek-in kuru", v: "€38.45 · giriş günü sabitlendi" },
    { k: "Rooming & uçuş", v: "180 pax aktarıldı · 0 hata" },
    { k: "Saha iletişimi", v: "WhatsApp şoför görev emri iletildi", done: true },
  ],
  "kongre-os-tab": [
    { k: "Etkinlik domaini", v: "kongre2026.org · özel domain & SSL" },
    { k: "Bildiri & hakem", v: "420 sözel/poster · çift kör hakem" },
    { k: "Saha akredite", v: "QR ile 3 saniyede yaka kartı", done: true },
  ],
  "arch-os-tab": [
    { k: "Tasarım aşaması", v: "Uygulama projesi · design freeze" },
    { k: "Şantiye snag", v: "14 imalat hatası taşerona atandı" },
    { k: "Hakediş & kasa", v: "%5 teminat & avans mahsubu yapıldı", done: true },
  ],
  "bordro-cy-tab": [
    { k: "Mevzuat dönemi", v: "2026/Eylül · 70.893 ₺ vergi koruması" },
    { k: "Resmi bildirgeler", v: "Form VD 17a, SS14 & İ.S. 22A" },
    { k: "Hesap pusulası", v: "4 kutulu resmi pusula hazır", done: true },
  ],
  "hepp-tab": [
    { k: "Hizmet & zaman", v: "Saç & sakal · bugün 15:30" },
    { k: "Uzman takvimi", v: "4 randevu dolu · 3 dilim boş" },
    { k: "Hatırlatma", v: "WhatsApp & SMS otomatik iletildi", done: true },
  ],
};

export default function FeatureTabs({ content }: { content?: any }) {
  const [activeTab, setActiveTab] = useState(0);

  const eyebrow = content?.eyebrow || "Kurumsal Platform Modülleri";
  const title = content?.title || "Sektörlere Özel Entegre Bulut Çözümleri";
  const subtitle =
    content?.subtitle ||
    "Operasyonel yükü azaltan, ekiplerinizi senkronize eden ve tüm süreçleri merkezileştiren akıllı altyapı.";

  const fallbackIds = ["mice-os-tab", "kongre-os-tab", "arch-os-tab", "bordro-cy-tab", "hepp-tab"];
  const rawTabs: any[] =
    content?.tabs && content.tabs.length > 0
      ? content.tabs
      : [
          {
            id: "mice-os-tab",
            label: "MICE Agency OS",
            title: "MICE acenteleri için uçtan uca operasyon & finans",
            description:
              "Müşterilerinizin teklifleri online inceleyip tek tıkla onayladığı, onaylanan teklifin otomatik projeye dönüştüğü altyapı.",
          },
        ];

  const tabs = rawTabs.map((t: any, i: number) => ({
    id: t.id || fallbackIds[i % fallbackIds.length],
    label: t.label || `Modül ${i + 1}`,
    badge: t.mockupBadge || (t.label || "").toUpperCase(),
    title: t.title || "",
    description: t.description || "",
    bullets: (t.bullets || []) as string[],
    ctaText: t.ctaText as string | undefined,
    ctaHref: (t.ctaHref as string) || "#contact",
    mockupUrl: t.mockupUrl as string | undefined,
  }));

  const current = tabs[activeTab] || tabs[0];
  const specs = SPEC_ROWS[current.id] || SPEC_ROWS[fallbackIds[activeTab % fallbackIds.length]];

  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28 bg-[#EAE8E1]/60 border-y border-[#0F1115]/10">
      <div className="grovia-container">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="ci-eyebrow">{eyebrow}</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[1.05]">{title}</h2>
          <p className="mt-5 text-[15px] sm:text-base text-[#4B4F58] leading-relaxed">{subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label="Platform modülleri"
          className="flex gap-1 overflow-x-auto no-scrollbar border-b border-[#0F1115]/10 mb-8 sm:mb-10"
        >
          {tabs.map((tab, idx) => {
            const active = activeTab === idx;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(idx)}
                className={`relative shrink-0 px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                  active ? "text-[#0F1115]" : "text-[#4B4F58] hover:text-[#0F1115]"
                }`}
              >
                {tab.label}
                <span
                  className={`absolute left-3 right-3 -bottom-px h-[2px] rounded-full transition-colors ${
                    active ? "bg-[#0F1115]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          key={current.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start animate-grovia-fade"
        >
          <div className="lg:col-span-6">
            <span className="ci-mono text-[11.5px] uppercase text-[#4B4F58]">{current.badge}</span>
            <h3 className="mt-3 text-3xl sm:text-[40px] font-semibold tracking-[-0.045em] leading-[1.08]">
              {current.title}
            </h3>
            <p className="mt-4 text-[15px] text-[#4B4F58] leading-relaxed max-w-xl">{current.description}</p>

            {current.bullets.length > 0 && (
              <ul className="mt-7 border-t border-[#0F1115]/10">
                {current.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex gap-4 py-3.5 border-b border-[#0F1115]/10 text-[14.5px] text-[#0F1115]"
                  >
                    <span className="ci-mono text-[12px] text-[#4B4F58] pt-0.5 w-6 shrink-0">0{i + 1}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {current.ctaText && (
              <a href={current.ctaHref} className="ci-btn ci-btn--ink mt-8">
                <span>{current.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Sakin işletim sistemi paneli */}
          <div className="lg:col-span-6">
            <div className="rounded-[20px] bg-[#16191F] text-[#F4F3EF] p-5 sm:p-7 relative overflow-hidden">
              <div className="absolute inset-0 ci-grid-bg--dark pointer-events-none" />
              <div className="relative">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="ci-mono text-[12px] text-white/60">
                    <span className="text-[#C8F031]">&gt;:</span> {current.label.toLowerCase()}
                  </span>
                  <span className="inline-flex items-center gap-2 ci-mono text-[11px] text-white/60">
                    <span className="ci-live-dot" />
                    canlı
                  </span>
                </div>

                {current.mockupUrl ? (
                  <div className="mt-5 rounded-xl overflow-hidden bg-[#F4F3EF]">
                    <img src={current.mockupUrl} alt={current.label} className="w-full h-auto object-contain" />
                  </div>
                ) : (
                  <dl className="mt-2">
                    {specs.map((s) => (
                      <div key={s.k} className="py-4 border-b border-white/10 last:border-b-0">
                        <dt className="ci-mono text-[11px] uppercase text-white/45">{s.k}</dt>
                        <dd
                          className={`mt-1.5 text-[15px] ${
                            s.done ? "text-[#C8F031] font-medium" : "text-white/90"
                          }`}
                        >
                          {s.done && "✓ "}
                          {s.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
