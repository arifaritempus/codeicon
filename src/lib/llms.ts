/**
 * /llms.txt ve /llms-full.txt için ortak giriş bölümü (llmstxt.org biçimi).
 * Ürün metinleri sitedekiyle aynı kaynaktan gelir; burada uydurma özellik yok.
 */
import { MAIN_PRODUCTS, OTHER_PRODUCTS, PROCESS_STEPS, REGIONS, type Product } from "./products";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_DESCRIPTION, SITE_URL, TAGLINE } from "./seo";

function productBlock(p: Product): string {
  const link = p.external
    ? `- Web sitesi: ${p.href}\n`
    : `- Bilgi ve demo talebi: ${SITE_URL}/#contact\n`;
  return `### ${p.name}\n- Kimin için: ${p.category}\n- ${p.description}\n${link}\n`;
}

export function llmsIntro(): string {
  let md = `# CODEICON\n\n`;
  md += `> ${TAGLINE} ${SITE_DESCRIPTION}\n\n`;

  md += `## Temel bilgiler\n`;
  md += `- Web sitesi: ${SITE_URL}\n`;
  md += `- Blog: ${SITE_URL}/blog\n`;
  md += `- Hizmet bölgeleri: ${REGIONS.join(", ")}\n`;
  md += `- İletişim: ${CONTACT_EMAIL} · ${CONTACT_PHONE}\n`;
  md += `- Demo ve teklif talebi: ${SITE_URL}/#contact\n\n`;

  md += `## Ürünler\n\n`;
  md += MAIN_PRODUCTS.map(productBlock).join("");

  md += `## Diğer ürünler\n\n`;
  md += OTHER_PRODUCTS.map(productBlock).join("");

  md += `## Nasıl çalışıyoruz\n`;
  md += PROCESS_STEPS.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join("\n");
  md += `\n\n`;
  return md;
}

export function textResponse(body: string): Response {
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
