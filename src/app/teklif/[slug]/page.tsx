import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/contentStore";
import ProposalPortalClient from "@/components/ProposalPortalClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ tab?: string }>;
}

function findProposal(proposals: any[] | undefined, slug: string) {
  return proposals?.find(
    (p: any) =>
      p.slug === slug ||
      p.slug?.startsWith(slug + "-") ||
      slug.startsWith(p.slug + "-") ||
      p.id === `prop-${slug}` ||
      p.id === slug
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const proposal = findProposal(content?.proposals, slug);

  if (!proposal) {
    return {
      title: "Teklif Bulunamadı | CODEICON",
      robots: "noindex, nofollow",
    };
  }

  return {
    title: `${proposal.clientCompany} — MICE Agency OS Kurumsal Teklif & Sözleşme | CODEICON`,
    description: `CODEICON MICE Agency OS B2B Kurumsal Teklif ve Online Hizmet Sözleşmesi (${proposal.clientCompany})`,
    robots: "noindex, nofollow",
  };
}

export default async function ProposalPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = searchParams ? await searchParams : {};
  const content = await getSiteContent();
  const proposal = findProposal(content?.proposals, slug);

  if (!proposal) {
    notFound();
  }

  const initialTab =
    sp?.tab === "sozlesme" || sp?.tab === "contract" ? "sozlesme" : "teklif";

  return <ProposalPortalClient initialProposal={proposal} initialTab={initialTab} />;
}
