"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2, AlertCircle, Phone, Lock, ChevronDown } from "lucide-react";

export default function ContactCta({
  content,
  buttons,
}: {
  content?: any;
  buttons?: any;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    system: "all",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const title = content?.title || "Yolculuğa Başlayın";
  const subtitle = content?.subtitle || "Acentenizin operasyonel ve finansal süreçlerini tek akıllı omurgada birleştirelim.";
  const email = content?.email || "hello@codeicon.co";
  const phone = content?.phone || "+90 (533) 889 99 44";
  const submitText = buttons?.contactSubmitText || content?.submitText || "Mesajı Gönder";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Mesajınız iletilemedi. Lütfen tekrar deneyin.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", system: "all", message: "" });
    } catch (err: any) {
      console.error("Form submit error:", err);
      setErrorMessage(err.message || "Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  };

  const field =
    "w-full px-4 py-3 rounded-xl bg-[#0F1115] border border-white/10 hover:border-white/20 focus:border-[#C8F031] focus:outline-none text-[15px] text-[#F4F3EF] placeholder:text-white/30 transition-colors";
  const label = "block ci-mono text-[11.5px] uppercase tracking-[0.02em] text-white/55 mb-2";
  const req = <span className="text-[#C8F031]">*</span>;

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="grovia-container">
        <div className="relative rounded-[28px] bg-[#16191F] text-[#F4F3EF] overflow-hidden">
          <div className="absolute inset-0 ci-grid-bg--dark pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C8F031]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 p-6 sm:p-10 lg:p-14">
            {/* Sol */}
            <div className="lg:col-span-5 flex flex-col">
              <span className="ci-eyebrow ci-eyebrow--dark">{content?.eyebrow || "İletişim"}</span>

              <h2 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[1.04]">
                {title}
              </h2>

              <p className="mt-5 text-[15px] sm:text-base text-white/65 leading-relaxed max-w-md">{subtitle}</p>

              <div className="mt-10 lg:mt-auto pt-8 border-t border-white/10 space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="block text-2xl sm:text-[28px] font-semibold tracking-[-0.035em] text-[#F4F3EF] hover:text-[#C8F031] transition-colors break-all"
                >
                  {email}
                </a>
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-2 ci-mono text-[13px] text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{phone}</span>
                </a>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-[13px]">
                  <span className="ci-live-dot" />
                  <span className="text-white/85 font-medium whitespace-nowrap">
                    {content?.socialProofRating || "4.9 / 5 Memnuniyet"}
                  </span>
                  <span className="text-white/45 hidden sm:inline">·</span>
                  <span className="text-white/55">{content?.socialProofText || "50+ MICE & Acente Ekibi"}</span>
                </div>
              </div>
            </div>

            {/* Sağ: talep formu */}
            <div className="lg:col-span-7">
              <div className="rounded-[20px] bg-white/[0.03] border border-white/10 p-5 sm:p-8">
                {submitted ? (
                  <div className="py-12 sm:py-16 text-center animate-fadeIn" role="status" aria-live="polite">
                    <div className="w-14 h-14 rounded-2xl bg-[#C8F031] text-[#0F1115] flex items-center justify-center mx-auto">
                      <Check className="w-7 h-7" strokeWidth={2.5} />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">
                      {content?.successTitle || "Mesajınız Başarıyla İletildi!"}
                    </h3>
                    <p className="mt-3 text-sm text-white/65 max-w-md mx-auto leading-relaxed">
                      {content?.successMessage ||
                        "Teşekkür ederiz! MICE ve operasyon uzmanımız en kısa sürede sizinle iletişime geçecektir."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="ci-btn ci-btn--ghost-dark ci-btn--sm mt-7"
                    >
                      <span>{content?.successButton || "Yeni bir mesaj gönder"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {errorMessage && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-[#DC2626]/15 border border-[#DC2626]/40 text-[#FCA5A5] text-sm flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F87171]" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label htmlFor="contact-name" className={label}>
                          {content?.nameLabel || "Ad Soyad"} {req}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder={content?.namePlaceholder || "Adınız Soyadınız"}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={field}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className={label}>
                          {content?.emailLabel || "E-Posta"} {req}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder={content?.emailPlaceholder || "ornek@acente.com"}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={field}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label htmlFor="contact-phone" className={label}>
                          Telefon Numarası
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+90 (5XX) XXX XX XX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={field}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-company" className={label}>
                          Acente / Firma Adı
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Örn: Atlas MICE & Travel"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className={field}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-system" className={label}>
                        İlgilendiğiniz Sistem / Çözüm
                      </label>
                      <div className="relative">
                        <select
                          id="contact-system"
                          value={formData.system}
                          onChange={(e) => setFormData({ ...formData, system: e.target.value })}
                          className={`${field} cursor-pointer appearance-none pr-10`}
                        >
                          <option value="all">Tüm Ekosistem &amp; Kurumsal Danışmanlık</option>
                          <option value="mice">MICE Agency OS (Acente Operasyon &amp; TCMB Kur Motoru)</option>
                          <option value="kongre">KONGRE Cloud (Multi-Tenant Kongre &amp; Bildiri SaaS)</option>
                          <option value="arch">ARCH OS (Mimarlık Stüdyosu &amp; Şantiye İşletim Sistemi)</option>
                          <option value="bordro">BORDRO CY (%100 KKTC Mevzuat Bulut Bordro ERP)</option>
                          <option value="hepp">hepp (Yeni Nesil Akıllı Randevu Pazaryeri)</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={label}>
                        {content?.messageLabel || "Operasyonel İhtiyaçlarınız"} {req}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        placeholder={
                          content?.messagePlaceholder ||
                          "Acentenizin büyüklüğü, yıllık pax hacminiz veya ilgilendiğiniz modüller..."
                        }
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${field} resize-none`}
                      />
                    </div>

                    <div className="pt-1 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
                      <p className="inline-flex items-center gap-2 text-[12px] text-white/45">
                        <Lock className="w-3.5 h-3.5" />
                        Bilgileriniz gizlilik politikamız kapsamında güvendedir.
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="ci-btn ci-btn--accent w-full sm:w-auto disabled:opacity-60 disabled:cursor-wait"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Gönderiliyor...</span>
                          </>
                        ) : (
                          <>
                            <span>{submitText}</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
