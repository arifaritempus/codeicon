import nodemailer from "nodemailer";
import { getSiteContent } from "./contentStore";

export interface ContactMailPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export async function sendContactEmail(payload: ContactMailPayload) {
  const content = await getSiteContent();

  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587");
  const smtpUser = process.env.SMTP_USER || "hello@codeicon.co";
  const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "..Q1w2E3r4..";
  const fromName = process.env.SMTP_FROM_NAME || content?.brand?.name || "CODEICON";
  const fromEmail = process.env.SMTP_FROM_EMAIL || smtpUser;

  // The email that should receive contact submissions
  const recipientEmail =
    content?.brand?.contactEmail ||
    content?.contact?.email ||
    process.env.SMTP_TO_EMAIL ||
    "hello@codeicon.co";

  const isSecure = smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: isSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  const now = new Date();
  const dateFormatted = now.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Istanbul",
  });

  const html = buildContactEmailHtml(payload, dateFormatted);

  const text = `Yeni İletişim Formu Mesajı (${dateFormatted})
--------------------------------------------------
Gönderen: ${payload.name}
E-Posta: ${payload.email}
${payload.phone ? `Telefon: ${payload.phone}\n` : ""}${payload.company ? `Firma: ${payload.company}\n` : ""}
Mesaj:
${payload.message}
--------------------------------------------------
Bu mesaj codeicon.co iletişim formundan gönderildi.`;

  const info = await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: recipientEmail,
    replyTo: payload.email,
    subject: `[Yeni Mesaj] ${payload.name} — Web İletişim Formu`,
    text,
    html,
  });

  return info;
}

export interface ContractSignedMailPayload {
  proposalNo: string;
  slug: string;
  clientCompany: string;
  signerName: string;
  signerTitle: string;
  signerEmail: string;
  selectedPlan: "yearly" | "monthly";
  selectedPriceFormatted: string;
  signedAtFormatted: string;
  ipAddress: string;
  verificationHash: string;
  signatureUrl?: string;
}

export async function sendContractSignedEmails(payload: ContractSignedMailPayload) {
  const content = await getSiteContent();

  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587");
  const smtpUser = process.env.SMTP_USER || "hello@codeicon.co";
  const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "..Q1w2E3r4..";
  const fromName = process.env.SMTP_FROM_NAME || "CODEICON | MICE Agency OS";
  const fromEmail = process.env.SMTP_FROM_EMAIL || smtpUser;

  const adminEmail =
    content?.brand?.contactEmail ||
    content?.contact?.email ||
    process.env.SMTP_TO_EMAIL ||
    "hello@codeicon.co";

  const isSecure = smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: isSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  const planLabel =
    payload.selectedPlan === "yearly"
      ? "Yıllık Peşin Plan (2 Ay Hediye)"
      : "Aylık Esnek Plan";

  const contractUrl = `https://www.codeicon.co/teklif/${encodeURIComponent(payload.slug)}?tab=sozlesme`;

  const buildEmailHtml = (isForAdmin: boolean) => `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sözleşme Online İmzalandı</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F2EE; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1A1A1A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F4F2EE; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; background-color: #FFFFFF; border-radius: 24px; border: 1px solid #E6E1DC; overflow: hidden; box-shadow: 0 10px 28px rgba(0,0,0,0.06);">
          <tr>
            <td style="background: linear-gradient(90deg, #10B981 0%, #059669 50%, #1A1A1A 100%); height: 6px;"></td>
          </tr>
          <tr>
            <td style="padding: 32px 34px 22px 34px; border-bottom: 1px solid #F0ECE6;">
              <span style="display: inline-block; padding: 5px 12px; background-color: #ECFDF5; color: #047857; font-size: 11px; font-weight: 700; border-radius: 999px; letter-spacing: 0.04em;">
                ✓ ELEKTRONİK SÖZLEŞME ONAYLANDI
              </span>
              <h1 style="margin: 14px 0 6px 0; font-size: 22px; font-weight: 800; color: #1A1A1A; letter-spacing: -0.02em;">
                ${isForAdmin ? `Yeni İmzalanan Sözleşme: ${escapeHtml(payload.clientCompany)}` : `MICE Agency OS Sözleşmeniz Onaylandı`}
              </h1>
              <p style="margin: 0; font-size: 13px; color: #6B7280; line-height: 1.5;">
                ${isForAdmin
                  ? `${escapeHtml(payload.signerName)} (${escapeHtml(payload.clientCompany)}) tarafından online lisans sözleşmesi imzalanarak kilitlendi.`
                  : `Sayın ${escapeHtml(payload.signerName)}, CODEICON MICE Agency OS kurumsal lisans ve hizmet sözleşmeniz başarıyla imzalanmıştır. Kurulum ekibimiz en kısa sürede sizinle iletişime geçecektir.`
                }
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 34px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #FAF9F6; border: 1px solid #EAE6E1; border-radius: 16px; padding: 18px;">
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280; width: 42%;">Sözleşme / Teklif No:</td>
                  <td style="padding: 6px 8px; font-size: 13px; font-weight: 700; color: #1A1A1A;">${escapeHtml(payload.proposalNo)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">Hizmet Alıcısı (Acente):</td>
                  <td style="padding: 6px 8px; font-size: 13px; font-weight: 700; color: #1A1A1A;">${escapeHtml(payload.clientCompany)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">İmzalayan Yetkili:</td>
                  <td style="padding: 6px 8px; font-size: 13px; font-weight: 600; color: #1A1A1A;">${escapeHtml(payload.signerName)} (${escapeHtml(payload.signerTitle)})</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">Seçilen Lisans Planı:</td>
                  <td style="padding: 6px 8px; font-size: 13px; font-weight: 700; color: #FF4D2D;">${escapeHtml(planLabel)} — ${escapeHtml(payload.selectedPriceFormatted)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">Zaman Damgası:</td>
                  <td style="padding: 6px 8px; font-size: 12px; font-weight: 600; color: #1A1A1A;">${escapeHtml(payload.signedAtFormatted)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">IP Adresi:</td>
                  <td style="padding: 6px 8px; font-size: 12px; font-family: monospace; color: #374151;">${escapeHtml(payload.ipAddress)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 8px; font-size: 12px; color: #6B7280;">Doğrulama Kodu (SHA-256):</td>
                  <td style="padding: 6px 8px; font-size: 11px; font-family: monospace; color: #047857; word-break: break-all;">${escapeHtml(payload.verificationHash)}</td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 24px;">
                <tr>
                  <td align="center" style="background-color: #1A1A1A; border-radius: 999px;">
                    <a href="${contractUrl}" style="display: block; padding: 14px 24px; color: #FFFFFF; font-size: 13px; font-weight: 700; text-decoration: none; text-align: center;">
                      İmzalı Sözleşmeyi Görüntüle / PDF İndir &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #FAF9F6; padding: 18px 34px; border-top: 1px solid #F0ECE6; text-align: center;">
              <p style="margin: 0 0 4px 0; font-size: 12px; font-weight: 700; color: #1A1A1A;">
                V3CODERS SOFTWARE SOLUTIONS - FZCO (CODEICON)
              </p>
              <p style="margin: 0; font-size: 11px; color: #8C8C8C;">
                67321-001, IFZA Business Park. DDP, Dubai – Birleşik Arap Emirlikleri • hello@codeicon.co
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const results = { adminSent: false, clientSent: false };

  // 1. Send to CODEICON admin
  try {
    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: adminEmail,
      replyTo: payload.signerEmail || undefined,
      subject: `✅ [SÖZLEŞME İMZALANDI] ${payload.clientCompany} — ${payload.selectedPriceFormatted}`,
      html: buildEmailHtml(true),
    });
    results.adminSent = true;
  } catch (err) {
    console.error("Failed to send admin contract email:", err);
  }

  // 2. Send confirmation copy to client if email exists
  if (payload.signerEmail && payload.signerEmail.includes("@")) {
    try {
      await transporter.sendMail({
        from: `"${fromName}" <${fromEmail}>`,
        to: payload.signerEmail,
        replyTo: adminEmail,
        subject: `CODEICON MICE Agency OS — İmzalı Sözleşme Nüshanız (${payload.proposalNo})`,
        html: buildEmailHtml(false),
      });
      results.clientSent = true;
    } catch (err) {
      console.error("Failed to send client contract email:", err);
    }
  }

  return results;
}

/* ==========================================================================
   CODEICON kurumsal kimlik v4.1 — e-posta şablonları
   Sıcak Kâğıt #F4F3EF · Mürekkep #0F1115 · Canlı Lime #C8F031
   ========================================================================== */

const EMAIL_BRAND = {
  paper: "#F4F3EF",
  paperMuted: "#EAE8E1",
  surface: "#FFFFFF",
  ink: "#0F1115",
  inkSoft: "#4B4F58",
  line: "#E2E0D9",
  accent: "#C8F031",
  font: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  siteUrl: "https://www.codeicon.co",
};

/**
 * ci-cursor logosu saf HTML ile: görsel engellense de her e-posta programında görünür.
 * ">" komut imleci + nokta + lime çizgi + CODEICON yazısı.
 */
function emailLogoHtml(): string {
  const b = EMAIL_BRAND;
  return `<a href="${b.siteUrl}" style="text-decoration: none; color: ${b.ink};">
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td valign="middle" style="font-family: 'Arial Black', Arial, Helvetica, sans-serif; font-size: 28px; line-height: 28px; font-weight: 900; color: ${b.ink}; padding: 0 2px 0 0;">&gt;</td>
                          <td valign="middle" style="padding: 0;">
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                              <tr>
                                <td align="right" style="padding: 0 0 6px 0; font-size: 0; line-height: 0;">
                                  <span style="display: inline-block; width: 8px; height: 8px; background-color: ${b.ink}; border-radius: 6px;"></span>
                                </td>
                              </tr>
                              <tr>
                                <td style="padding: 0; font-size: 0; line-height: 0;">
                                  <span style="display: inline-block; width: 15px; height: 8px; background-color: ${b.accent}; border-radius: 8px;"></span>
                                </td>
                              </tr>
                            </table>
                          </td>
                          <td valign="middle" style="padding: 0 0 0 12px; font-family: ${b.font}; font-size: 20px; line-height: 20px; font-weight: 700; letter-spacing: -0.03em; color: ${b.ink};">CODEICON</td>
                        </tr>
                      </table>
                    </a>`;
}

/** Route, mesajın başına "[İlgilenilen Sistem: X]" ekliyor; e-postada ayrı alan olarak gösterilir. */
function splitSystemFromMessage(message: string): { system: string | null; body: string } {
  const match = message.match(/^\[İlgilenilen Sistem: ([^\]]+)\]\s*\n*/);
  if (!match) return { system: null, body: message };
  return { system: match[1].trim(), body: message.slice(match[0].length) };
}

export function buildContactEmailHtml(payload: ContactMailPayload, dateFormatted: string): string {
  const b = EMAIL_BRAND;
  const { system, body } = splitSystemFromMessage(payload.message || "");

  const row = (label: string, valueHtml: string) => `
                <tr>
                  <td style="padding: 14px 0; border-bottom: 1px solid ${b.line}; width: 34%; vertical-align: top; font-size: 13px; color: ${b.inkSoft};">${label}</td>
                  <td style="padding: 14px 0; border-bottom: 1px solid ${b.line}; vertical-align: top; font-size: 15px; font-weight: 600; color: ${b.ink};">${valueHtml}</td>
                </tr>`;

  const rows = [
    row("Ad Soyad", escapeHtml(payload.name || "Belirtilmedi")),
    row(
      "E-posta",
      `<a href="mailto:${escapeHtml(payload.email)}" style="color: ${b.ink}; text-decoration: underline;">${escapeHtml(payload.email)}</a>`
    ),
    payload.phone
      ? row(
          "Telefon",
          `<a href="tel:${escapeHtml(payload.phone)}" style="color: ${b.ink}; text-decoration: none;">${escapeHtml(payload.phone)}</a>`
        )
      : "",
    payload.company ? row("Firma", escapeHtml(payload.company)) : "",
  ].join("");

  const replySubject = encodeURIComponent("Re: CODEICON talebiniz");

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>Yeni talep — CODEICON</title>
</head>
<body style="margin: 0; padding: 0; background-color: ${b.paper}; font-family: ${b.font}; color: ${b.ink}; -webkit-font-smoothing: antialiased;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">${escapeHtml(payload.name || "")}${system ? ` · ${escapeHtml(system)}` : ""} — web sitesinden yeni talep</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: ${b.paper};">
    <tr>
      <td align="center" style="padding: 40px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px;">

          <!-- Kart -->
          <tr>
            <td style="background-color: ${b.surface}; border: 1px solid ${b.line}; border-radius: 16px; overflow: hidden;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">

                <!-- Logo -->
                <tr>
                  <td style="padding: 28px 32px 24px 32px; border-bottom: 1px solid ${b.line};">
${emailLogoHtml()}
                  </td>
                </tr>

                <!-- Başlık -->
                <tr>
                  <td style="padding: 28px 32px 8px 32px;">
                    <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${b.inkSoft};">
                      <span style="display: inline-block; width: 8px; height: 8px; background-color: ${b.accent}; border-radius: 8px; margin-right: 8px; vertical-align: 1px;"></span>Yeni talep
                    </div>
                    <h1 style="margin: 16px 0 6px 0; font-size: 24px; line-height: 1.25; font-weight: 700; letter-spacing: -0.02em; color: ${b.ink};">
                      Web sitesinden yeni bir talep geldi
                    </h1>
                    <p style="margin: 0; font-size: 13px; color: ${b.inkSoft};">${dateFormatted}</p>
                  </td>
                </tr>

                ${
                  system
                    ? `<!-- İlgilenilen ürün -->
                <tr>
                  <td style="padding: 20px 32px 0 32px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="background-color: ${b.ink}; border-radius: 8px;">
                      <tr>
                        <td style="padding: 9px 0 9px 14px; font-size: 0; line-height: 0;">
                          <span style="display: inline-block; width: 7px; height: 7px; background-color: ${b.accent}; border-radius: 7px;">&nbsp;</span>
                        </td>
                        <td style="padding: 9px 14px 9px 8px; font-size: 13px; font-weight: 600; color: ${b.paper};">${escapeHtml(system)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>`
                    : ""
                }

                <!-- Bilgiler -->
                <tr>
                  <td style="padding: 16px 32px 0 32px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${rows}
                    </table>
                  </td>
                </tr>

                <!-- Mesaj -->
                <tr>
                  <td style="padding: 24px 32px 0 32px;">
                    <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${b.inkSoft}; margin-bottom: 10px;">Mesaj</div>
                    <div style="background-color: ${b.paper}; border-radius: 12px; padding: 18px 20px; font-size: 15px; line-height: 1.65; color: ${b.ink}; white-space: pre-wrap; word-break: break-word;">${escapeHtml(body)}</div>
                  </td>
                </tr>

                <!-- Yanıtla -->
                <tr>
                  <td style="padding: 28px 32px 32px 32px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="background-color: ${b.ink}; border-radius: 10px;">
                          <a href="mailto:${escapeHtml(payload.email)}?subject=${replySubject}" style="display: inline-block; padding: 13px 22px; font-size: 14px; font-weight: 600; color: ${b.paper}; text-decoration: none;">
                            Yanıtla &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Lime çizgi -->
                <tr>
                  <td style="height: 4px; background-color: ${b.accent}; font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Alt bilgi -->
          <tr>
            <td style="padding: 24px 4px 0 4px;">
              <p style="margin: 0 0 4px 0; font-size: 13px; font-weight: 600; color: ${b.ink};">
                Karmaşık operasyonlar için sakin işletim sistemleri.
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 1.6; color: ${b.inkSoft};">
                Bu bildirim <a href="${b.siteUrl}" style="color: ${b.inkSoft};">codeicon.co</a> iletişim formundan otomatik olarak gönderildi.
                Doğrudan yanıtladığınızda yanıt gönderene ulaşır.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
