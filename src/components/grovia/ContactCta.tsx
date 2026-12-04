"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2, AlertCircle, ChevronDown } from "lucide-react";
import { REGIONS } from "@/lib/products";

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
    "w-full px-0 py-3 bg-transparent border-0 border-b border-[#0F1115]/20 hover:border-[#0F1115]/40 focus:border-[#0F1115] focus:outline-none focus:ring-0 text-[16px] text-[#0F1115] placeholder:text-[#0F1115]/35 transition-colors rounded-none";
  const label = "block text-[13px] font-semibold text-[#0F1115]";
  const req = <span className="text-[#4B4F58] font-normal"> *</span>;

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="grovia-container">
        <div className="flex items-baseline justify-between gap-6 border-t border-[#0F1115] pt-5">
          <h2 className="text-[1.75rem] sm:text-[2.25rem] font-semibold tracking-[-0.035em] leading-tight">
            İletişim
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sol */}
          <div className="lg:col-span-5">
            <p className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.03em] leading-snug max-w-[22ch]">
              {title}
            </p>
            <p className="mt-4 text-[16px] text-[#4B4F58] leading-relaxed max-w-md">{subtitle}</p>

            <dl className="mt-10 space-y-5 text-[15px]">
              <div>
                <dt className="ci-eyebrow">E-posta</dt>
                <dd className="mt-1.5">
                  <a href={`mailto:${email}`} className="font-semibold border-b border-[#0F1115]/30 hover:border-[#0F1115] transition-colors">
                    {email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="ci-eyebrow">Telefon</dt>
                <dd className="mt-1.5">
                  <a href={`tel:${phone}`} className="font-semibold ci-mono hover:opacity-60 transition-opacity">
                    {phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="ci-eyebrow">Bölgeler</dt>
                <dd className="mt-1.5 font-semibold">{REGIONS.join(" · ")}</dd>
              </div>
            </dl>
          </div>

          {/* Sağ: talep formu */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="py-12 animate-fadeIn" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-[#C8F031] text-[#0F1115] flex items-center justify-center">
                  <Check className="w-6 h-6" strokeWidth={2.5} />
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
                  {content?.successTitle || "Mesajınız Başarıyla İletildi!"}
                </h3>
                <p className="mt-3 text-[15px] text-[#4B4F58] max-w-md leading-relaxed">
                  {content?.successMessage || "Teşekkür ederiz! Ekibimiz en kısa sürede sizinle iletişime geçecektir."}
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="ci-btn ci-btn--ghost ci-btn--sm mt-7">
                  <span>{content?.successButton || "Yeni bir mesaj gönder"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#DC2626]/[0.06] border border-[#DC2626]/30 text-[#B91C1C] text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="contact-name" className={label}>
                      {content?.nameLabel || "Ad Soyad"}
                      {req}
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
                      {content?.emailLabel || "E-Posta"}
                      {req}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={content?.emailPlaceholder || "ornek@sirket.com"}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={field}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="contact-phone" className={label}>
                      Telefon Numarası
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+90 5XX XXX XX XX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className={label}>
                      Firma Adı
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Firmanızın adı"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={field}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-system" className={label}>
                    İlgilendiğiniz Ürün
                  </label>
                  <div className="relative">
                    <select
                      id="contact-system"
                      value={formData.system}
                      onChange={(e) => setFormData({ ...formData, system: e.target.value })}
                      className={`${field} cursor-pointer appearance-none pr-8`}
                    >
                      <option value="all">Genel / Birden fazla ürün</option>
                      <option value="mice">MICEOS</option>
                      <option value="kongre">CONGROS</option>
                      <option value="arch">ARCHOS</option>
                      <option value="hepp">hepp</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B4F58]" />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={label}>
                    {content?.messageLabel || "Mesajınız"}
                    {req}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder={content?.messagePlaceholder || "İhtiyacınızı kısaca anlatın..."}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${field} resize-none`}
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[13px] text-[#4B4F58]">
                    Bilgileriniz yalnızca talebinize dönüş yapmak için kullanılır.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="ci-btn ci-btn--ink w-full sm:w-auto disabled:opacity-60 disabled:cursor-wait"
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
    </section>
  );
}
