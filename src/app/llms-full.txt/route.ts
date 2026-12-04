import { getSiteContent } from "@/lib/contentStore";
import { llmsIntro, textResponse } from "@/lib/llms";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  const posts: any[] = (content?.blog?.posts || []).filter((p: any) => p.published !== false && p.slug);

  let md = llmsIntro();
  md += `---\n\n## Blog yazıları\n\n`;

  for (const post of posts) {
    md += `### ${post.title}\n`;
    md += `- URL: ${SITE_URL}/blog/${post.slug}\n`;
    if (post.category) md += `- Kategori: ${post.category}\n`;
    if (post.publishedAt) md += `- Yayın tarihi: ${post.publishedAt}\n`;
    if (Array.isArray(post.tags) && post.tags.length) md += `- Etiketler: ${post.tags.join(", ")}\n`;
    if (post.excerpt) md += `\n${post.excerpt}\n`;
    md += `\n${post.content || ""}\n\n---\n\n`;
  }

  return textResponse(md);
}
