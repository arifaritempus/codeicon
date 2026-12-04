"use client";

export default function ProcessSteps({ content }: { content?: any }) {
  const eyebrow = content?.eyebrow || "Hızlı Entegrasyon & Devreye Alma";
  const title = content?.title || "Üç Adımda Kurumsal Yazılım Altyapınızı Dönüştürün";
  const subtitle = content?.subtitle;

  const steps: any[] = content?.steps || [
    {
      number: "01",
      title: "Anında Bulut Kurulumu",
      description: "Sisteminizi dakikalar içinde açalım.",
      preview: { items: [{ label: "Domain & SSL", status: "Tamamlandı" }] },
    },
    {
      number: "02",
      title: "Parametrik Veri & API Bağlantısı",
      description: "Tanımlamalarınızı ve yetkilendirmelerinizi tamamlayın.",
      preview: { items: [{ label: "TCMB Kur Beslemesi", status: "Bağlandı" }] },
    },
    {
      number: "03",
      title: "Operasyonlarınızı Yönetmeye Başlayın",
      description: "Artık her şey sizin için daha kolay, daha efektif, daha ulaşılabilir.",
      preview: { items: [{ label: "Saha Operasyonu", status: "Canlı" }] },
    },
  ];

  return (
    <section id="process" className="scroll-mt-20 py-20 sm:py-28 border-t border-[#0F1115]/10">
      <div className="grovia-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 sm:mb-16 items-end">
          <div className="lg:col-span-7">
            <span className="ci-eyebrow">{eyebrow}</span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[1.05]">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="lg:col-span-5 text-[15px] sm:text-base text-[#4B4F58] leading-relaxed">{subtitle}</p>
          )}
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((step: any, idx: number) => {
            const num = step.number || `0${idx + 1}`;
            const items: any[] = step.preview?.items || [];
            return (
              <li key={idx} className="ci-card p-6 sm:p-7 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="ci-mono text-[13px] font-semibold text-[#0F1115]">{num}</span>
                  {step.preview?.badge && (
                    <span className="ci-mono text-[10.5px] uppercase text-[#4B4F58] border border-[#0F1115]/10 rounded-md px-2 py-0.5">
                      {step.preview.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-10 text-xl sm:text-[22px] font-semibold tracking-[-0.035em] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B4F58] leading-relaxed flex-1">{step.description}</p>

                {items.length > 0 && (
                  <div className="mt-6 rounded-xl bg-[#F4F3EF] border border-[#0F1115]/[0.07] p-1.5">
                    {step.preview?.title && (
                      <div className="ci-mono text-[11px] text-[#4B4F58] px-2.5 pt-1.5 pb-2">
                        {step.preview.title}
                      </div>
                    )}
                    <ul className="space-y-1">
                      {items.map((it: any, i: number) => (
                        <li
                          key={i}
                          className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-[12.5px]"
                        >
                          <span className="font-medium text-[#0F1115] truncate">{it.label}</span>
                          <span className="inline-flex items-center gap-1.5 ci-mono text-[10.5px] text-[#3D5200] shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C8F031] ring-1 ring-[#3D5200]/20" />
                            {it.status || it.value || "Aktif"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
