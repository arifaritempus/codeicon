import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import { getSiteContent, saveSiteContent, uploadMediaToSupabase } from "@/lib/contentStore";
import { sendContractSignedEmails } from "@/lib/mail";
import { isSessionValid } from "@/lib/auth";

export const dynamic = "force-dynamic";

function findProposalIndex(proposals: any[], slug?: string, proposalId?: string): number {
  if (!Array.isArray(proposals)) return -1;
  return proposals.findIndex((p: any) => {
    if (proposalId && p.id === proposalId) return true;
    if (!slug) return false;
    return (
      p.slug === slug ||
      p.slug?.startsWith(slug + "-") ||
      slug.startsWith(p.slug + "-") ||
      p.id === `prop-${slug}` ||
      p.id === slug
    );
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      slug,
      proposalId,
      selectedPlan,
      signerName,
      signerTitle,
      signerEmail,
      clientAddress,
      clientTaxInfo,
      signatureDataUrl,
      acceptedTerms,
    } = body;

    if (!slug && !proposalId) {
      return NextResponse.json({ error: "Teklif bilgisi eksik." }, { status: 400 });
    }

    if (!acceptedTerms) {
      return NextResponse.json(
        { error: "Devam etmek için sözleşme şartlarını onaylamanız gerekmektedir." },
        { status: 400 }
      );
    }

    if (!signerName || typeof signerName !== "string" || !signerName.trim()) {
      return NextResponse.json(
        { error: "Lütfen imzalayan yetkili ad ve soyadını girin." },
        { status: 400 }
      );
    }

    if (
      !signatureDataUrl ||
      typeof signatureDataUrl !== "string" ||
      !signatureDataUrl.startsWith("data:image/")
    ) {
      return NextResponse.json(
        { error: "Lütfen imza alanına imzanızı çizin veya oluşturun." },
        { status: 400 }
      );
    }

    const plan: "yearly" | "monthly" = selectedPlan === "monthly" ? "monthly" : "yearly";

    const content = await getSiteContent();
    if (!content || !Array.isArray(content.proposals)) {
      return NextResponse.json({ error: "Teklif listesi yüklenemedi." }, { status: 500 });
    }

    const idx = findProposalIndex(content.proposals, slug, proposalId);
    if (idx === -1) {
      return NextResponse.json({ error: "Teklif bulunamadı." }, { status: 404 });
    }

    const proposal = content.proposals[idx];

    if (proposal.status === "signed" && proposal.signature) {
      return NextResponse.json(
        { error: "Bu sözleşme daha önce imzalanmış ve kilitlenmiştir." },
        { status: 409 }
      );
    }

    // Extract IP & User-Agent for legal audit trail
    const forwardedFor = request.headers.get("x-forwarded-for");
    const cfConnectingIp = request.headers.get("cf-connecting-ip");
    const realIp = request.headers.get("x-real-ip");
    const ipAddress =
      cfConnectingIp ||
      (forwardedFor ? forwardedFor.split(",")[0].trim() : null) ||
      realIp ||
      "Bilinmiyor";
    const userAgent = request.headers.get("user-agent") || "Bilinmiyor";

    // Upload signature PNG to Supabase Storage to keep siteContent.json lightweight
    let finalSignatureUrl = signatureDataUrl;
    try {
      const base64Data = signatureDataUrl.replace(/^data:image\/\w+;base64,/, "");
      const buffer = Buffer.from(base64Data, "base64");
      const safeSlug = String(proposal.slug || "proposal").replace(/[^a-z0-9-]/gi, "").slice(0, 32);
      const fileName = `sig-${safeSlug}-${Date.now()}.png`;
      const uploaded = await uploadMediaToSupabase(buffer, fileName, "image/png");
      if (uploaded?.url) {
        finalSignatureUrl = uploaded.url;
      }
    } catch (uploadErr) {
      console.warn("Signature storage upload fallback to data URL:", uploadErr);
    }

    const now = new Date();
    const signedAt = now.toISOString();
    const signedAtFormatted = now.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/Istanbul",
    });

    const monthlyPrice =
      proposal.monthlyPrice !== undefined && !isNaN(Number(proposal.monthlyPrice))
        ? Math.max(0, parseFloat(proposal.monthlyPrice))
        : 35000;
    const yearlyPrice =
      proposal.yearlyPrice !== undefined && !isNaN(Number(proposal.yearlyPrice))
        ? Math.max(0, parseFloat(proposal.yearlyPrice))
        : 350000;
    const setupFee =
      proposal.setupFee !== undefined && !isNaN(Number(proposal.setupFee))
        ? Math.max(0, parseFloat(proposal.setupFee))
        : 100000;
    const setupDiscount =
      proposal.setupDiscount !== undefined && !isNaN(Number(proposal.setupDiscount))
        ? Math.min(100, Math.max(0, parseFloat(proposal.setupDiscount)))
        : 0;
    const finalSetupFee = Math.round(setupFee * (1 - setupDiscount / 100));

    const selectedPrice = plan === "yearly" ? yearlyPrice : monthlyPrice;
    const selectedPriceFormatted =
      plan === "yearly"
        ? `${yearlyPrice.toLocaleString("tr-TR")} TL / Yıl`
        : `${monthlyPrice.toLocaleString("tr-TR")} TL / Ay`;

    // Cryptographic audit hash
    const hashPayload = [
      proposal.proposalNo || "",
      proposal.slug || "",
      proposal.clientCompany || "",
      plan,
      String(selectedPrice),
      String(finalSetupFee),
      signerName.trim(),
      signedAt,
      ipAddress,
    ].join("|");

    const verificationHash = crypto
      .createHash("sha256")
      .update(hashPayload)
      .digest("hex")
      .toUpperCase()
      .slice(0, 24);

    const updatedProposal = {
      ...proposal,
      status: "signed",
      clientAddress: clientAddress?.trim() || proposal.clientAddress || "",
      clientTaxInfo: clientTaxInfo?.trim() || proposal.clientTaxInfo || "",
      signature: {
        signedAt,
        signedAtFormatted,
        selectedPlan: plan,
        selectedPrice,
        setupFee,
        setupDiscount,
        finalSetupFee,
        selectedPriceFormatted,
        signerName: signerName.trim(),
        signerTitle: (signerTitle || proposal.clientTitle || `${proposal.clientCompany} Adına`).trim(),
        signerEmail: (signerEmail || proposal.clientEmail || "").trim(),
        clientAddress: clientAddress?.trim() || proposal.clientAddress || "",
        clientTaxInfo: clientTaxInfo?.trim() || proposal.clientTaxInfo || "",
        signatureUrl: finalSignatureUrl,
        ipAddress,
        userAgent,
        verificationHash,
      },
    };

    content.proposals[idx] = updatedProposal;
    await saveSiteContent(content);

    // Revalidate pages
    try {
      revalidatePath(`/teklif/${proposal.slug}`);
      if (slug && slug !== proposal.slug) {
        revalidatePath(`/teklif/${slug}`);
      }
      revalidatePath("/admin");
    } catch (revErr) {
      console.warn("Revalidate warning:", revErr);
    }

    // Send confirmation emails (non-blocking fail-safe)
    let emailStatus = { adminSent: false, clientSent: false };
    try {
      emailStatus = await sendContractSignedEmails({
        proposalNo: updatedProposal.proposalNo || "TEK-2026-MICE",
        slug: updatedProposal.slug,
        clientCompany: updatedProposal.clientCompany,
        signerName: updatedProposal.signature.signerName,
        signerTitle: updatedProposal.signature.signerTitle,
        signerEmail: updatedProposal.signature.signerEmail,
        selectedPlan: plan,
        selectedPriceFormatted,
        signedAtFormatted,
        ipAddress,
        verificationHash,
        signatureUrl: finalSignatureUrl,
      });
    } catch (mailErr) {
      console.error("Contract email dispatch error:", mailErr);
    }

    return NextResponse.json({
      success: true,
      message: "Sözleşme başarıyla imzalandı ve kilitlendi.",
      proposal: updatedProposal,
      emailStatus,
    });
  } catch (err: any) {
    console.error("Proposal sign API error:", err);
    return NextResponse.json(
      { error: err?.message || "Sözleşme imzalanırken bir hata oluştu." },
      { status: 500 }
    );
  }
}

// Admin-only endpoint to reset/unlock a signed contract (useful for testing or revisions)
export async function DELETE(request: Request) {
  try {
    const isAdmin = await isSessionValid();
    if (!isAdmin) {
      return NextResponse.json({ error: "Yetkisiz işlem." }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id") || undefined;
    const slug = searchParams.get("slug") || undefined;

    const content = await getSiteContent();
    if (!content || !Array.isArray(content.proposals)) {
      return NextResponse.json({ error: "Teklif listesi bulunamadı." }, { status: 404 });
    }

    const idx = findProposalIndex(content.proposals, slug, id);
    if (idx === -1) {
      return NextResponse.json({ error: "Teklif bulunamadı." }, { status: 404 });
    }

    const target = { ...content.proposals[idx] };
    target.status = "published";
    delete target.signature;

    content.proposals[idx] = target;
    await saveSiteContent(content);

    try {
      revalidatePath(`/teklif/${target.slug}`);
      revalidatePath("/admin");
    } catch {}

    return NextResponse.json({
      success: true,
      message: "Sözleşme imzası sıfırlandı ve tekrar imzaya açıldı.",
      proposal: target,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "İmza sıfırlanırken hata oluştu." },
      { status: 500 }
    );
  }
}
