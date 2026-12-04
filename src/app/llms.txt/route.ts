import { getSiteContent } from "@/lib/contentStore";
import { llmsIntro, textResponse } from "@/lib/llms";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  const posts: any[] = (content?.blog?.posts || []).filter((p: any) => p.published !== false && p.slug);

  let md = llmsIntro();

  md += `## Blog\n`;
  if (posts.length > 0) {
    for (const post of posts) {
      const cat = post.category ? ` [${post.category}]` : "";
      const desc = post.excerpt ? `: ${post.excerpt}` : "";
      md += `- [${post.title}](${SITE_URL}/blog/${post.slug})${cat}${desc}\n`;
    }
  } else {
    md += `- ${SITE_URL}/blog\n`;
  }

  md += `\n## Optional\n`;
  md += `- [Tam içerik](${SITE_URL}/llms-full.txt): bu dosya ve tüm blog yazılarının tam metni\n`;

  return textResponse(md);
}
