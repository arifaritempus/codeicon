import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * Arama motorları ve yapay zeka ajanları siteyi okuyabilir; yalnızca yönetim
 * paneli ve oturum uçları kapalı. Botlar en özel eşleşen kurala uyduğu için
 * AI botları ayrıca adıyla listelenir.
 */
const AI_AGENTS = [
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google / Apple / Microsoft / Amazon / Meta
  "Google-Extended",
  "GoogleOther",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  // Diğer
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
];

// /teklif/* müşteriye özel teklif portalları: dizine girmemeli.
const DISALLOW = ["/admin", "/api/", "/teklif/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_AGENTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
