"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

interface ProposalSignature {
  signedAt: string;
  signedAtFormatted: string;
  selectedPlan: "yearly" | "monthly";
  selectedPrice: number;
  selectedPriceFormatted: string;
  signerName: string;
  signerTitle: string;
  signerEmail: string;
  clientAddress?: string;
  clientTaxInfo?: string;
  signatureUrl: string;
  ipAddress: string;
  userAgent: string;
  verificationHash: string;
}

interface ProposalData {
  id: string;
  slug: string;
  proposalNo?: string;
  date?: string;
  validDays?: number | string;
  clientCompany: string;
  clientContact?: string;
  clientTitle?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientWebsite?: string;
  clientAddress?: string;
  clientTaxInfo?: string;
  setupFee?: number | string;
  setupDiscount?: number | string;
  monthlyPrice?: number | string;
  yearlyPrice?: number | string;
  escalationClause?: string;
  status?: string;
  signature?: ProposalSignature;
}

interface ProposalPortalClientProps {
  initialProposal: ProposalData;
  initialTab?: "teklif" | "sozlesme";
}

const REFERENCES = [
  { name: "Tempus Travel", url: "https://tempustravel.co" },
  { name: "La Tour Event", url: "https://latour.com.tr" },
  { name: "Cyprus Royal Tourism", url: "https://cyprusroyalturizm.com/" },
  { name: "Ravento Travel", url: "https://raventotravel.com/" },
  { name: "Eventalist Dmc", url: "https://eventalist-dmc.com" },
  { name: "Royal Tur", url: "https://royaltur.com/" },
  { name: "Atlantis Tur", url: "https://atlantistur.com/" },
  { name: "Duca Tour", url: "https://ducatour.com/" },
];

export default function ProposalPortalClient({
  initialProposal,
  initialTab = "teklif",
}: ProposalPortalClientProps) {
  const [proposal, setProposal] = useState<ProposalData>(initialProposal);
  const isSigned = proposal.status === "signed" && !!proposal.signature;

  const [activeTab, setActiveTab] = useState<"teklif" | "sozlesme">(initialTab);
  const [selectedPlan, setSelectedPlan] = useState<"yearly" | "monthly">(
    proposal.signature?.selectedPlan || "yearly"
  );

  // Signer form fields
  const [signerName, setSignerName] = useState(
    proposal.signature?.signerName || proposal.clientContact || ""
  );
  const [signerTitle, setSignerTitle] = useState(
    proposal.signature?.signerTitle ||
      proposal.clientTitle ||
      `${proposal.clientCompany} Adına`
  );
  const [signerEmail, setSignerEmail] = useState(
    proposal.signature?.signerEmail || proposal.clientEmail || ""
  );
  const [clientAddress, setClientAddress] = useState(
    proposal.signature?.clientAddress || proposal.clientAddress || ""
  );
  const [clientTaxInfo, setClientTaxInfo] = useState(
    proposal.signature?.clientTaxInfo || proposal.clientTaxInfo || ""
  );
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Signature pad state
  const [signMode, setSignMode] = useState<"draw" | "type">("draw");
  const [hasDrawn, setHasDrawn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [justSigned, setJustSigned] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    adminSent: boolean;
    clientSent: boolean;
  } | null>(null);

  // Currency formatting helpers
  const formatTL = (val: number | string | undefined, fallback = 0) => {
    const num = typeof val === "string" ? parseFloat(val) : val ?? fallback;
    if (isNaN(num)) return "0 TL";
    return num.toLocaleString("tr-TR") + " TL";
  };

  const monthlyNum =
    proposal.monthlyPrice !== undefined && !isNaN(Number(proposal.monthlyPrice))
      ? Math.max(0, parseFloat(String(proposal.monthlyPrice)))
      : 35000;
  const yearlyNum =
    proposal.yearlyPrice !== undefined && !isNaN(Number(proposal.yearlyPrice))
      ? Math.max(0, parseFloat(String(proposal.yearlyPrice)))
      : 350000;
  const setupNum =
    proposal.setupFee !== undefined && !isNaN(Number(proposal.setupFee))
      ? Math.max(0, parseFloat(String(proposal.setupFee)))
      : 100000;
  const setupDiscountPct =
    proposal.setupDiscount !== undefined && !isNaN(Number(proposal.setupDiscount))
      ? Math.min(100, Math.max(0, parseFloat(String(proposal.setupDiscount))))
      : 0;
  const finalSetupNum = Math.round(setupNum * (1 - setupDiscountPct / 100));

  const monthlyPriceStr = formatTL(monthlyNum);
  const yearlyPriceStr = formatTL(yearlyNum);
  const setupFeeStr = formatTL(setupNum);
  const finalSetupFeeStr = formatTL(finalSetupNum);
  const yearlyTotalFromMonthly = formatTL(monthlyNum * 12);
  const yearlySavings = formatTL(Math.max(0, monthlyNum * 12 - yearlyNum));

  const renderSetupFeeCell = () => {
    if (setupNum === 0) {
      return <strong className="text-emerald-600">0 TL (Ücretsiz)</strong>;
    }
    if (setupDiscountPct >= 100) {
      return (
        <>
          <span className="line-through text-neutral-400">{setupFeeStr}</span>{" "}
          <strong className="text-emerald-600">0 TL (%100 Hediye)</strong>
        </>
      );
    }
    if (setupDiscountPct > 0) {
      return (
        <>
          <span className="line-through text-neutral-400">{setupFeeStr}</span>{" "}
          <strong className="text-emerald-700">
            {finalSetupFeeStr} (%{setupDiscountPct} İndirim)
          </strong>
        </>
      );
    }
    return <strong className="text-neutral-900">{setupFeeStr} (Tek Seferlik)</strong>;
  };

  const escalationText =
    proposal.escalationClause ||
    "Müteakip hizmet yıllarındaki lisans bedeli artış oranı, Türkiye İstatistik Kurumu (TÜİK) tarafından açıklanan bir önceki yılın TÜFE 12 aylık ortalamasını geçmeyecek şekilde belirlenir ve acenteye yenileme tarihinden en az 30 gün önce bildirilir.";

  const activePlan = isSigned
    ? proposal.signature?.selectedPlan || "yearly"
    : selectedPlan;

  const contractDateDisplay =
    proposal.signature?.signedAtFormatted?.split(" ").slice(0, 3).join(" ") ||
    proposal.date ||
    new Date().toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  // Initialize / resize canvas properly
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2.4;
  }, []);

  useEffect(() => {
    if (activeTab === "sozlesme" && !isSigned) {
      const timer = setTimeout(() => {
        initCanvas();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [activeTab, isSigned, signMode, initCanvas]);

  // Render typed calligraphic signature onto canvas when in "type" mode
  useEffect(() => {
    if (activeTab !== "sozlesme" || isSigned || signMode !== "type") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const timer = setTimeout(() => {
      initCanvas();
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const textToRender = signerName.trim() || proposal.clientContact || "";
      if (textToRender) {
        ctx.fillStyle = "#0F172A";
        ctx.font = `600 42px 'Dancing Script', 'Brush Script MT', 'Segoe Script', cursive`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(textToRender, rect.width / 2, rect.height / 2 + 2);
        setHasDrawn(true);
      } else {
        setHasDrawn(false);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [signMode, signerName, activeTab, isSigned, initCanvas, proposal.clientContact]);

  const getPointerPos = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    const me = e as React.MouseEvent<HTMLCanvasElement>;
    return {
      x: me.clientX - rect.left,
      y: me.clientY - rect.top,
    };
  };

  const handleStartDraw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (signMode !== "draw" || isSigned) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width === 0) initCanvas();
    isDrawingRef.current = true;
    lastPointRef.current = getPointerPos(e);
  };

  const handleMoveDraw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawingRef.current || signMode !== "draw" || isSigned) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || !lastPointRef.current) return;

    const current = getPointerPos(e);
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(current.x, current.y);
    ctx.stroke();

    lastPointRef.current = current;
    if (!hasDrawn) setHasDrawn(true);
  };

  const handleEndDraw = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    setHasDrawn(false);
  };

  const handleGoToContract = () => {
    setActiveTab("sozlesme");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!signerName.trim()) {
      setErrorMsg("Lütfen imzalayan yetkili ad ve soyadını girin.");
      return;
    }
    if (!hasDrawn || !canvasRef.current) {
      setErrorMsg("Lütfen imza kutusuna imzanızı çizin veya kaligrafi imza oluşturun.");
      return;
    }
    if (!acceptedTerms) {
      setErrorMsg("Lütfen sözleşme şartlarını okuduğunuzu ve onayladığınızı işaretleyin.");
      return;
    }

    setSubmitting(true);
    try {
      const signatureDataUrl = canvasRef.current.toDataURL("image/png");
      const res = await fetch("/api/proposals/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: proposal.slug,
          proposalId: proposal.id,
          selectedPlan,
          signerName: signerName.trim(),
          signerTitle: signerTitle.trim(),
          signerEmail: signerEmail.trim(),
          clientAddress: clientAddress.trim(),
          clientTaxInfo: clientTaxInfo.trim(),
          signatureDataUrl,
          acceptedTerms,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Sözleşme imzalanırken bir hata oluştu.");
      }

      setProposal(data.proposal);
      setEmailStatus(data.emailStatus || null);
      setJustSigned(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setErrorMsg(err?.message || "Beklenmeyen bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="proposal-root min-h-screen bg-[#F4F2EE] text-[#1A1A1A] py-6 px-3 sm:px-4 font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .proposal-root {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.55;
        }

        .proposal-container {
          max-width: 960px;
          margin: 0 auto;
          background: #FFFFFF;
          border-radius: 16px;
          padding: 36px 40px;
          box-shadow: 0 4px 25px rgba(0, 0, 0, 0.06);
          border: 1px solid #E5E7EB;
        }

        @media (max-width: 640px) {
          .proposal-container {
            padding: 22px 18px;
          }
        }

        .proposal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-wrap: wrap;
          border-bottom: 2px solid #E5E7EB;
          padding-bottom: 20px;
          margin-bottom: 26px;
        }

        .proposal-h2 {
          font-size: 16px;
          font-weight: 800;
          color: #111;
          margin-top: 30px;
          margin-bottom: 14px;
          border-left: 4px solid #FF4D2D;
          padding-left: 10px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .contract-article-h2 {
          font-size: 14.5px;
          font-weight: 800;
          color: #111;
          margin-top: 24px;
          margin-bottom: 10px;
          border-left: 3.5px solid #1A1A1A;
          padding-left: 10px;
          text-transform: uppercase;
          letter-spacing: 0.25px;
        }

        .proposal-table {
          width: 100%;
          border-collapse: collapse;
          margin: 14px 0 20px;
          font-size: 13px;
        }

        .proposal-table th, .proposal-table td {
          padding: 10px 14px;
          text-align: left;
          border-bottom: 1px solid #E5E7EB;
        }

        .proposal-table th {
          background-color: #FAFAFA;
          font-weight: 700;
          color: #111;
          font-size: 12.5px;
        }

        .highlight-col {
          background: rgba(255, 77, 45, 0.04);
          font-weight: 600;
          border-left: 2px solid #FF4D2D;
          border-right: 2px solid #FF4D2D;
        }

        .highlight-header {
          background: rgba(255, 77, 45, 0.12) !important;
          color: #FF4D2D !important;
        }

        .modules-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 14px;
          margin-bottom: 22px;
        }

        @media (max-width: 720px) {
          .modules-grid {
            grid-template-columns: 1fr;
          }
          .modules-grid .span-2-card {
            grid-column: span 1 !important;
          }
        }

        .module-card {
          background: #FAFAFA;
          border: 1px solid #E5E7EB;
          border-radius: 10px;
          padding: 16px 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        .module-card:hover {
          border-color: rgba(255, 77, 45, 0.25);
          background: #FFFFFF;
        }

        .module-route-tag {
          display: inline-block;
          font-size: 10.5px;
          font-weight: 700;
          color: #FF4D2D;
          background: rgba(255, 77, 45, 0.08);
          padding: 2px 7px;
          border-radius: 5px;
          margin-bottom: 6px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        .module-card ul {
          list-style-type: none;
          padding-left: 0;
          font-size: 12.5px;
          color: #374151;
        }

        .module-card ul li {
          position: relative;
          padding-left: 16px;
          margin-bottom: 5px;
          line-height: 1.4;
        }

        .module-card ul li::before {
          content: "•";
          color: #FF4D2D;
          position: absolute;
          left: 3px;
          font-size: 15px;
          line-height: 1;
        }

        .submodule-highlight {
          background: #FFFFFF;
          border-left: 3px solid #FF4D2D;
          padding: 8px 12px;
          margin-top: 8px;
          border-radius: 0 6px 6px 0;
          font-size: 12px;
          color: #1F2937;
        }

        .pricing-section {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          margin-top: 24px;
        }

        .references-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin: 16px 0 24px;
        }

        @media (max-width: 768px) {
          .references-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .reference-card {
          background: #FAFAFA;
          border: 1px solid #E5E7EB;
          border-radius: 8px;
          padding: 12px 14px;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: all 0.15s ease-in-out;
        }

        .reference-card:hover {
          border-color: #FF4D2D;
          background: #FFFFFF;
          box-shadow: 0 2px 8px rgba(255, 77, 45, 0.08);
        }

        .reference-name {
          font-size: 13px;
          font-weight: 700;
          color: #111;
          margin-bottom: 2px;
        }

        .reference-url {
          font-size: 11px;
          color: #6B7280;
          word-break: break-all;
        }

        .sign-box {
          margin-top: 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          padding-top: 24px;
          border-top: 2px dashed #E5E7EB;
          page-break-inside: avoid;
          break-inside: avoid;
        }

        @media (max-width: 640px) {
          .sign-box {
            grid-template-columns: 1fr;
          }
        }

        .sign-block {
          background: #F9FAFB;
          border: 1px solid #E5E7EB;
          border-radius: 10px;
          padding: 18px;
          font-size: 12.5px;
        }

        .sign-line {
          margin-top: 12px;
          border-bottom: 1px solid #9CA3AF;
          width: 90%;
        }

        .cursive-sig {
          font-family: 'Dancing Script', 'Brush Script MT', cursive;
        }

        @media print {
          body, .proposal-root {
            background: #fff !important;
            padding: 0 !important;
          }
          .proposal-container {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            max-width: 100% !important;
          }
          .no-print {
            display: none !important;
          }
          .module-card {
            border: 1px solid #E5E7EB !important;
            background: #FFFFFF !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .pricing-section, .audit-trail-card, .sign-box {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .references-grid {
            grid-template-columns: repeat(4, 1fr) !important;
            gap: 8px !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .reference-card {
            background: #FAFAFA !important;
            border: 1px solid #E5E7EB !important;
            padding: 8px 10px !important;
          }
          table, tr, td, th {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          @page {
            margin: 1.2cm;
          }
        }
      `}</style>

      {/* STICKY TOP NAVIGATION & TAB SWITCHER */}
      <div className="no-print max-w-[960px] mx-auto mb-4 sticky top-3 z-30">
        <div className="bg-white/95 backdrop-blur-md border border-[#E5E7EB] shadow-md rounded-2xl px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href="https://www.codeicon.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-neutral-500 hover:text-neutral-900 transition flex items-center gap-1"
            >
              ← CODEICON
            </a>
            <span className="text-neutral-300">|</span>
            <span className="text-xs font-extrabold text-neutral-900 truncate max-w-[200px]">
              {proposal.clientCompany}
            </span>
          </div>

          {/* 2-Tab Switcher */}
          <div className="inline-flex bg-[#F4F2EE] p-1 rounded-xl border border-[#E5E7EB] self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("teklif")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "teklif"
                  ? "bg-white text-[#1A1A1A] shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <span>📄</span>
              <span>Kurumsal Teklif</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("sozlesme")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "sozlesme"
                  ? "bg-[#1A1A1A] text-white shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <span>⚖️</span>
              <span>Resmi Sözleşme</span>
              {isSigned ? (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white">
                  ✓ İmzalandı
                </span>
              ) : (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF4D2D] text-white">
                  Online İmza
                </span>
              )}
            </button>
          </div>

          {/* Print / PDF Button */}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 bg-[#1A1A1A] hover:bg-[#FF4D2D] text-white text-xs font-bold py-2 px-3.5 rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <span>🖨️</span>
            <span>{activeTab === "sozlesme" ? "Sözleşmeyi PDF İndir" : "Teklifi PDF İndir"}</span>
          </button>
        </div>
      </div>

      {/* SIGNED SUCCESS / VERIFIED BANNER */}
      {isSigned && proposal.signature && (
        <div className="no-print max-w-[960px] mx-auto mb-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
                ✓
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-extrabold text-emerald-950">
                    {justSigned
                      ? "Tebrikler! Sözleşmeniz Elektronik Olarak İmzalandı ve Kilitlendi"
                      : "Bu Sözleşme Online İmzalanmış ve Kilitlenmiştir"}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono">
                    #{proposal.signature.verificationHash}
                  </span>
                </div>
                <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                  <strong>{proposal.signature.signerName}</strong> ({proposal.signature.signerTitle}) tarafından{" "}
                  <strong>{proposal.signature.signedAtFormatted}</strong> tarihinde onaylandı •{" "}
                  <strong>
                    {proposal.signature.selectedPlan === "yearly" ? "Yıllık Plan" : "Aylık Plan"} (
                    {proposal.signature.selectedPriceFormatted})
                  </strong>
                  {justSigned && emailStatus?.clientSent && (
                    <span className="block mt-0.5 text-emerald-700 font-semibold">
                      ✉️ İmzalı sözleşme özetiniz {proposal.signature.signerEmail} adresine otomatik gönderildi.
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {activeTab !== "sozlesme" && (
                <button
                  type="button"
                  onClick={() => setActiveTab("sozlesme")}
                  className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  İmzalı Sözleşmeyi Gör →
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold transition cursor-pointer"
              >
                🖨️ PDF Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN DOCUMENT SHEET */}
      <div className="proposal-container">
        {activeTab === "teklif" ? (
          /* ================================================================
             TAB 1: KURUMSAL TEKLİF & KAPSAM
          ================================================================ */
          <div>
            {/* Header */}
            <div className="proposal-header">
              <div>
                <span className="inline-block bg-[rgba(255,77,45,0.08)] text-[#FF4D2D] py-1 px-2.5 rounded-full text-[11px] font-bold mb-1.5 tracking-wide">
                  B2B KURUMSAL TEKLİF & HİZMET ŞABLONU
                </span>
                <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                  CODEICON <span className="text-[#FF4D2D]">MICE AGENCY OS</span>
                </h1>
                <p className="text-[12.5px] text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">
                  MICE Acente İşletim Sistemi & Finans
                </p>
              </div>
              <div className="text-right text-[12.5px] text-neutral-500">
                <p>
                  <strong>Doküman No:</strong> {proposal.proposalNo || "TEK-2026-MICE-009"}
                </p>
                <p>
                  <strong>Tarih:</strong> {proposal.date || "24 Kasım 2026"}
                </p>
                <p>
                  <strong>Geçerlilik:</strong> {proposal.validDays || 30} Gün
                </p>
                <p>
                  <strong>Hazırlayan:</strong> CODEICON Teknoloji Ekibi
                </p>
              </div>
            </div>

            {/* 1. Taraflar */}
            <h2 className="proposal-h2">1. Taraflar ve Hizmet Alıcısı</h2>
            <table className="proposal-table">
              <thead>
                <tr>
                  <th style={{ width: "25%" }}>Bilgi Alanı</th>
                  <th style={{ width: "37.5%" }}>Hizmet Sağlayıcı</th>
                  <th style={{ width: "37.5%" }}>Hizmet Alıcısı (Müşteri Acente)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Firma Unvanı</strong>
                  </td>
                  <td>V3CODERS SOFTWARE SOLUTIONS - FZCO</td>
                  <td>
                    <strong>{proposal.clientCompany}</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Yetkili Kişi</strong>
                  </td>
                  <td>Arif Arı</td>
                  <td>{proposal.clientContact || "—"}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Unvan / Pozisyon</strong>
                  </td>
                  <td>Ekosistem Yöneticisi</td>
                  <td>{proposal.clientTitle || `${proposal.clientCompany} Adına`}</td>
                </tr>
                <tr>
                  <td>
                    <strong>İletişim</strong>
                  </td>
                  <td>hello@codeicon.co | +90 533 889 99 44</td>
                  <td>
                    {proposal.clientEmail}
                    {proposal.clientPhone ? ` | ${proposal.clientPhone}` : ""}
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Web / Adres</strong>
                  </td>
                  <td>
                    https://www.codeicon.co
                    <br />
                    <span className="text-[11px] text-neutral-500">
                      67321-001, IFZA Business Park. DDP, Dubai – BAE
                    </span>
                  </td>
                  <td>
                    {proposal.clientWebsite || "—"}
                    {proposal.clientAddress && (
                      <>
                        <br />
                        <span className="text-[11px] text-neutral-500">
                          {proposal.clientAddress}
                        </span>
                      </>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* 2. Yönetici Özeti */}
            <h2 className="proposal-h2">2. Yönetici Özeti (Executive Summary)</h2>
            <p className="text-[14px] text-neutral-700 mb-3">
              İşbu teklif; <strong>{proposal.clientCompany}</strong> bünyesinde yürütülen MICE
              (Toplantı, Kongre, Teşvik Gezisi ve Lansman) operasyonlarının, transfer ve filo
              lojistiğinin, otel rooming listesi eşlemelerinin ve döviz kurlu finansal
              mutabakatlarının tek bir bulut işletim sistemi üzerinden otonomlaştırılması amacıyla
              hazırlanmıştır.
            </p>
            <p className="text-[14px] text-neutral-700 mb-3">
              <strong>MICE Agency OS</strong>; acentelerin teklif tarihi ile giriş günü arasındaki
              döviz kur dalgalanmalarından doğan kur farkı zararını sıfırlayan{" "}
              <strong>TCMB 15:30 kur sabitleme motoru</strong>, karmaşık Excel listelerini tek
              tıkla otel formatına dönüştüren <strong>akıllı rooming motoru</strong>, transfer
              listelerini tedarikçiler bazında filtreleyip özet çıkaran, mutabakat sağlayan yapısı
              ve voucher/proforma takibi sağlayan <strong>Sejour modülü</strong> ile operasyonel
              hata payını en aza indirmeyi taahhüt eder.
            </p>

            {/* 3. Proje Kapsamı ve Sayfa Bazlı Modüler Mimari */}
            <h2 className="proposal-h2">3. Proje Kapsamı ve Sayfa Bazlı Modüler Mimari</h2>
            <p className="text-[13px] text-neutral-500 mb-3.5">
              MICE Agency OS, acentenin günlük operasyon akışını birebir yansıtan 7 amiral sayfadan
              oluşur:
            </p>

            <div className="modules-grid">
              {/* Sayfa 1 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/requests</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      1. Talepler Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Gelen kurumsal etkinlik taleplerinin toplandığı ve durumlarının izlendiği
                    başlangıç ekranıdır.
                  </p>
                  <ul>
                    <li>
                      <strong>Talep Havuzu:</strong> Tarih aralığı, pax sayısı, bütçe ve sorumlu
                      personel atama.
                    </li>
                    <li>
                      <strong>Statü & Aktarım:</strong> Yeni, Teklif, Revize ve Onay statüleri; tek
                      tıkla teklife aktarım.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sayfa 2 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/quotes</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      2. Teklifler Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Tüm MICE gider kalemlerinin kâr marjlarıyla bütçelendiği ve interaktif
                    sunulduğu ekrandır.
                  </p>
                  <ul>
                    <li>
                      <strong>Çoklu Hizmet Bütçeleme:</strong> Konaklama, transfer, gala ve teknik
                      kalemlerin tek ekranda toplanması.
                    </li>
                    <li>
                      <strong>TCMB Kur & Simülasyon:</strong> EUR/USD/TL kurlarıyla anlık maliyet
                      ve kâr marjı hesabı.
                    </li>
                    <li>
                      <strong>İnteraktif Web Portalı:</strong> Müşteriye özel link ile online
                      interaktif teklif ve onay.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sayfa 3 */}
              <div className="module-card span-2-card" style={{ gridColumn: "span 2" }}>
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/projects</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      3. Projeler Sayfası (Operasyon & Finans Kartı + Sejour Modülü)
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Onaylanan etkinliklerin canlı finans tablosu, operasyonel kumanda merkezi ve
                    Sejour satış/voucher yönetim ekranıdır.
                  </p>
                  <ul>
                    <li>
                      <strong>Canlı Proje P&L:</strong> Bütçe ve gerçekleşen harcamaların anlık
                      kâr/zarar takibi.
                    </li>
                    <li>
                      <strong>Kur Kilitleme & Servis Bedeli:</strong> Check-in günü kur sabitleme
                      ve acente hizmet bedeli hesaplama.
                    </li>
                  </ul>
                  <div className="submodule-highlight">
                    <strong>Sejour Modülü:</strong> Voucher numarası bazında acente ve otel
                    rezervasyon kaydı, oda/transfer maliyet takibi ve tek tıkla proforma fatura
                    dökümü.
                  </div>
                </div>
              </div>

              {/* Sayfa 4 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/operations</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      4. Operasyonlar & Transfer Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Havalimanı karşılama, transfer operasyonu ve araç filo lojistiğinin yönetim
                    merkezidir.
                  </p>
                  <ul>
                    <li>
                      <strong>Tedarikçi Gruplama:</strong> Araç firması bazında ayrı listeler,
                      özetler ve operasyon mutabakatı.
                    </li>
                    <li>
                      <strong>Araç & Pax Dağıtımı:</strong> Yolcuların araç tiplerine ve
                      güzergahlara göre otonom eşlenmesi.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sayfa 5 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/hotels</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      5. Oteller & Rooming Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Otel blokajları ve karmaşık misafir konaklama listelerinin otonom eşlendiği
                    modüldür.
                  </p>
                  <ul>
                    <li>
                      <strong>Akıllı Excel Rooming Eşleme:</strong> Dağınık kurumsal Excel
                      listelerini sürükle-bırak ile sisteme alma.
                    </li>
                    <li>
                      <strong>Oda Tipi Dağıtımı & Çıktı:</strong> SGL/DBL/TWN eşlemesi ve tek tıkla
                      otele hazır şablon çıktısı.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sayfa 6 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/accounting & /suppliers</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      6. Muhasebe & Tedarikçi Carileri Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Tedarikçi carileri, dövizli mutabakatlar ve kur farkı denetiminin yapıldığı
                    finans ekranıdır.
                  </p>
                  <ul>
                    <li>
                      <strong>TCMB 15:30 Kur Kalkanı:</strong> Günlük gösterge kurlarıyla döviz
                      cari ve fatura mutabakatı.
                    </li>
                    <li>
                      <strong>ERP Köprüsü (Logo/Netsis/Dia):</strong> Kurumsal muhasebe
                      programlarıyla opsiyonel entegrasyon.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sayfa 7 */}
              <div className="module-card">
                <div>
                  <div className="mb-1.5">
                    <span className="module-route-tag">/dashboard & /reports</span>
                    <h3 className="text-[14px] font-extrabold text-neutral-900">
                      7. Yönetim Paneli & Raporlar Sayfası
                    </h3>
                  </div>
                  <p className="text-[12px] text-neutral-600 mb-2 leading-relaxed">
                    Acente yöneticileri için şirket cirosu, operasyon kârlılığı ve genel performans
                    özetidir.
                  </p>
                  <ul>
                    <li>
                      <strong>Kârlılık Analizi:</strong> Tamamlanan projelerin net kâr marjları ve
                      bütçe gerçekleşme oranları.
                    </li>
                    <li>
                      <strong>Yönetici Çıktıları:</strong> Tek tıkla yönetim kuruluna sunulabilir
                      anlık PDF ve Excel raporları.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. Kurulum Takvimi */}
            <h2 className="proposal-h2">4. Kurulum ve Canlıya Geçiş Takvimi (Hızlı Entegrasyon)</h2>
            <table className="proposal-table">
              <thead>
                <tr>
                  <th style={{ width: "15%" }}>Aşama</th>
                  <th style={{ width: "15%" }}>Süre</th>
                  <th style={{ width: "45%" }}>Yapılacak İşlemler</th>
                  <th style={{ width: "25%" }}>Milestone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>1. Aşama</strong>
                  </td>
                  <td>1 İş Günü</td>
                  <td>
                    Bulut ortamının açılması, acente kullanıcı hesaplarının ve rol yetkilerinin
                    tanımlanması.
                  </td>
                  <td>Canlı Sistem Erişimi</td>
                </tr>
                <tr>
                  <td>
                    <strong>2. Aşama</strong>
                  </td>
                  <td>1 İş Günü</td>
                  <td>
                    Operasyon, satış ve muhasebe ekiplerine uygulamalı canlı sistem eğitimi
                    verilmesi.
                  </td>
                  <td>Personel Sertifikasyonu</td>
                </tr>
                <tr>
                  <td>
                    <strong>3. Aşama</strong>
                  </td>
                  <td>1 İş Günü</td>
                  <td>
                    İlk gerçek MICE etkinliğinin sistem üzerinden baştan sona yönetilmesi ve
                    süpervizör desteği.
                  </td>
                  <td>%100 Canlı Operasyon</td>
                </tr>
              </tbody>
            </table>

            {/* 5. Lisanslama ve Fiyatlandırma */}
            <div className="pricing-section">
              <h2 className="proposal-h2">5. Lisanslama ve Fiyatlandırma Seçenekleri</h2>

              {/* Interactive Plan Selector Bar (Screen Only) */}
              {!isSigned && (
                <div className="no-print mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan("monthly")}
                    className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between ${
                      selectedPlan === "monthly"
                        ? "border-[#1A1A1A] bg-neutral-50 shadow-xs"
                        : "border-[#E5E7EB] bg-white hover:border-neutral-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedPlan === "monthly"
                              ? "border-[#1A1A1A]"
                              : "border-neutral-300"
                          }`}
                        >
                          {selectedPlan === "monthly" && (
                            <span className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                          )}
                        </span>
                        <span className="text-sm font-extrabold text-neutral-900">Aylık Plan</span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5 pl-6">
                        Aylık esnek ödeme, sınırsız kullanıcı
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-neutral-900">
                        {monthlyPriceStr}
                      </div>
                      <div className="text-[10px] text-neutral-500 font-semibold">Net / Ay</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPlan("yearly")}
                    className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between relative ${
                      selectedPlan === "yearly"
                        ? "border-[#FF4D2D] bg-[rgba(255,77,45,0.04)] shadow-xs"
                        : "border-[#E5E7EB] bg-white hover:border-[#FF4D2D]/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedPlan === "yearly"
                              ? "border-[#FF4D2D]"
                              : "border-neutral-300"
                          }`}
                        >
                          {selectedPlan === "yearly" && (
                            <span className="w-2 h-2 rounded-full bg-[#FF4D2D]" />
                          )}
                        </span>
                        <span className="text-sm font-extrabold text-[#FF4D2D]">Yıllık Plan</span>
                        <span className="px-1.5 py-0.5 rounded bg-[#FF4D2D] text-white text-[9.5px] font-bold">
                          2 AY HEDİYE
                        </span>
                      </div>
                      <p className="text-xs text-emerald-700 font-semibold mt-0.5 pl-6">
                        {yearlySavings} yıllık net avantaj
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-[#FF4D2D]">
                        {yearlyPriceStr}
                      </div>
                      <div className="text-[10px] text-neutral-500 font-semibold">Net / Yıl</div>
                    </div>
                  </button>
                </div>
              )}

              <table className="proposal-table">
                <thead>
                  <tr>
                    <th style={{ width: "44%" }}>Paket & Hizmet Kapsamı</th>
                    <th
                      style={{ textAlign: "center", width: "28%" }}
                      className={activePlan === "monthly" ? "highlight-header" : ""}
                    >
                      {activePlan === "monthly" && (
                        <span className="inline-block bg-[#1A1A1A] text-white text-[9.5px] font-extrabold py-0.5 px-1.5 rounded mb-1 tracking-wide">
                          {isSigned ? "ONAYLANAN PLAN" : "SEÇİLİ PLAN"}
                        </span>
                      )}
                      <div className="text-[15px] font-extrabold text-neutral-900 mb-0.5">
                        Aylık Plan
                      </div>
                      <div className="text-[18px] font-extrabold text-neutral-900">
                        {monthlyPriceStr}
                      </div>
                      <span className="block text-[10.5px] font-semibold text-neutral-500 mt-0.5">
                        Net / KDV Dahil
                      </span>
                      <div className="text-[11px] text-neutral-500 mt-0.5">Aylık Esnek Lisans</div>
                    </th>
                    <th
                      className="highlight-header"
                      style={{ textAlign: "center", width: "28%" }}
                    >
                      <span className="inline-block bg-[#FF4D2D] text-white text-[9.5px] font-extrabold py-0.5 px-1.5 rounded mb-1 tracking-wide">
                        {isSigned && activePlan === "yearly"
                          ? "ONAYLANAN PLAN"
                          : "TAVSİYE EDİLEN"}
                      </span>
                      <div className="text-[15px] font-extrabold text-[#FF4D2D] mb-0.5">
                        Yıllık Plan
                      </div>
                      <div className="text-[18px] font-extrabold text-[#FF4D2D]">
                        {yearlyPriceStr}
                      </div>
                      <span className="block text-[10.5px] font-semibold text-neutral-500 mt-0.5">
                        Net / KDV Dahil
                      </span>
                      <div className="text-[11px] text-emerald-600 font-bold mt-0.5">
                        2 Ay Hediye ({yearlySavings} Avantaj)
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Kullanıcı Lisansı</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <strong>Sınırsız Kullanıcı</strong>
                    </td>
                    <td
                      className="highlight-col"
                      style={{ textAlign: "center", color: "#FF4D2D" }}
                    >
                      <strong>Sınırsız Kullanıcı</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Talepler Modülü (/requests)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Teklifler Modülü (/quotes)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Projeler & Sejour Modülü (/projects)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Operasyonlar & Transfer Modülü (/operations)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Oteller & Rooming Modülü (/hotels)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Muhasebe & Tedarikçiler Modülü (/accounting & /suppliers)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Yönetim Paneli & Raporlar Modülü (/dashboard & /reports)</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>Dahil</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      Dahil
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>ERP & Muhasebe Köprüsü (Logo/Netsis/Dia vb.)</strong>
                    </td>
                    <td style={{ textAlign: "center", color: "#6B7280" }}>Opsiyonel</td>
                    <td
                      className="highlight-col"
                      style={{ textAlign: "center", color: "#6B7280" }}
                    >
                      Opsiyonel
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Destek ve Danışmanlık Düzeyi</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <strong>Öncelikli 7/24</strong>
                    </td>
                    <td
                      className="highlight-col"
                      style={{ textAlign: "center", color: "#FF4D2D" }}
                    >
                      <strong>Öncelikli 7/24</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Giriş / Kurulum Bedeli</strong>
                    </td>
                    <td style={{ textAlign: "center" }}>{renderSetupFeeCell()}</td>
                    <td className="highlight-col" style={{ textAlign: "center" }}>
                      {renderSetupFeeCell()}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Lisans Yatırımı (Nihai Net Bedel)</strong>
                    </td>
                    <td style={{ textAlign: "center", fontSize: "14.5px", fontWeight: 800 }}>
                      {monthlyPriceStr} / Ay
                    </td>
                    <td
                      className="highlight-col"
                      style={{
                        textAlign: "center",
                        fontSize: "15.5px",
                        fontWeight: 800,
                        color: "#FF4D2D",
                      }}
                    >
                      {yearlyPriceStr} / Yıl
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Yıllık Toplam Maliyet</strong>
                    </td>
                    <td style={{ textAlign: "center", color: "#6B7280" }}>
                      {yearlyTotalFromMonthly} / Yıl
                    </td>
                    <td
                      className="highlight-col"
                      style={{ textAlign: "center", fontWeight: 800, color: "#111" }}
                    >
                      {yearlyPriceStr} / Yıl <br />
                      <span className="inline-block bg-[rgba(16,185,129,0.1)] text-emerald-600 font-bold text-[11px] py-0.5 px-2 rounded-full">
                        {yearlySavings} Avantaj
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="text-[12.5px] text-neutral-500 italic mt-1.5 leading-relaxed">
                <strong>* Yasal ve Vergisel Açıklama:</strong> Belirtilen fiyatlar net nihai
                tutarlar olup, faturalandırma yurt dışı merkezli teknoloji şirketi üzerinden hizmet
                satışı olarak gerçekleştirileceğinden yerel Katma Değer Vergisi (KDV) doğmamakta /
                KDV dahil nihai bedel olarak yansıtılmaktadır (Ek KDV eklenmez). Yıllık peşin
                ödemede 2 aylık lisans bedeli hediye edilerek 10 aylık ücret yansıtılır.{" "}
                {setupNum === 0 ? (
                  <>
                    Sistem kurulum, veri aktarımı ve personel eğitimi{" "}
                    <strong>0 TL (Ücretsiz)</strong> olarak sağlanmaktadır.
                  </>
                ) : setupDiscountPct >= 100 ? (
                  <>
                    Sistem kurulum, veri aktarımı ve personel eğitimi {setupFeeStr} yerine %100
                    indirimle <strong>0 TL (Ücretsiz)</strong> olarak sağlanmaktadır.
                  </>
                ) : setupDiscountPct > 0 ? (
                  <>
                    Sistem kurulum, veri aktarımı ve personel eğitimi {setupFeeStr} yerine %
                    {setupDiscountPct} indirimle tek seferlik{" "}
                    <strong>{finalSetupFeeStr}</strong> olarak uygulanmaktadır.
                  </>
                ) : (
                  <>
                    Sistem kurulum, veri aktarımı ve personel eğitimi için tek seferlik{" "}
                    <strong>{setupFeeStr}</strong> giriş/kurulum bedeli uygulanmaktadır.
                  </>
                )}{" "}
                {escalationText}
              </p>
            </div>

            {/* 6. SLA & Güvenlik */}
            <h2 className="proposal-h2">6. Servis Seviyesi Taahhüdü (SLA) & Güvenlik</h2>
            <p className="text-[14px] text-neutral-700 mb-3">
              <strong>%99.9 Uptime:</strong> CODEICON, sistem altyapısının kesintisiz çalışması
              için yıllık %99.9 uptime garantisi sunar.
              <br />
              <strong>AES-256 Şifreleme:</strong> Tüm operasyonel ve finansal veriler izole
              PostgreSQL veritabanında şifrelenir. Başka kurumlarla paylaşılamaz.
              <br />
              <strong>Otomatik Coğrafi Yedekleme:</strong> Veriler her 24 saatte bir farklı bir
              coğrafi veri merkezine yedeklenir.
            </p>

            {/* 7. Sektörel Referanslarımız */}
            <h2 className="proposal-h2">7. Sektörel Referanslarımız</h2>
            <p className="text-[13px] text-neutral-600 mb-3">
              Türkiye ve KKTC turizm & MICE sektörünün öncü acenteleri operasyon ve finans
              süreçlerinde teknolojimize güveniyor:
            </p>
            <div className="references-grid">
              {REFERENCES.map((ref) => (
                <a
                  key={ref.name}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reference-card"
                >
                  <div className="reference-name">{ref.name}</div>
                  <div className="reference-url">
                    {ref.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Bridge to Online Contract */}
            {!isSigned && (
              <div className="no-print mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#1A1A1A] via-[#262626] to-[#1A1A1A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FF4D2D] text-white mb-2">
                    ONLİNE SÖZLEŞME & HIZLI KURULUM
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight">
                    Seçili Plan:{" "}
                    <span className="text-[#FEF7AF]">
                      {selectedPlan === "yearly"
                        ? `Yıllık Plan (${yearlyPriceStr})`
                        : `Aylık Plan (${monthlyPriceStr})`}
                    </span>
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1 max-w-xl leading-relaxed">
                    Matbu 10 maddelik resmi lisans sözleşmesini inceleyin, telefonunuzdan veya
                    bilgisayarınızdan dijital imzanızı atarak 3 iş günlük canlı kurulum sürecini
                    hemen başlatın.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGoToContract}
                  className="px-6 py-3.5 rounded-xl bg-[#FF4D2D] hover:bg-[#e53e20] text-white text-xs font-extrabold transition shadow-md cursor-pointer shrink-0 whitespace-nowrap"
                >
                  ⚖️ Sözleşmeye Geç & Online İmzala →
                </button>
              </div>
            )}

            {/* İmza Blokları */}
            <div className="sign-box">
              <div className="sign-block">
                <p>
                  <strong>HİZMET SAĞLAYICI:</strong>
                </p>
                <p>
                  <strong>V3CODERS SOFTWARE SOLUTIONS - FZCO</strong>
                </p>
                <p className="text-neutral-500 text-[11px] mt-1 leading-snug">
                  Adres: 67321-001, IFZA Business Park. DDP,
                  <br />
                  Dubai – Birleşik Arap Emirlikleri
                </p>
                <p className="mt-2.5 text-neutral-700">Yetkili: Arif Arı</p>
                <p className="text-neutral-400 text-[11.5px]">Ekosistem Yöneticisi</p>
                <div className="mt-4 h-12 flex items-end">
                  <span className="cursive-sig text-2xl text-neutral-800 select-none">
                    Arif Arı
                  </span>
                </div>
                <div className="sign-line"></div>
                <p className="mt-1.5 text-neutral-400 text-[11.5px]">İmza & Kaşe</p>
              </div>

              <div className="sign-block">
                <p>
                  <strong>HİZMET ALICISI (MÜŞTERİ ACENTE):</strong>
                </p>
                <p>
                  <strong>{proposal.clientCompany}</strong>
                </p>
                <p className="mt-2 text-neutral-700">
                  Yetkili: {proposal.signature?.signerName || proposal.clientContact}
                </p>
                <p className="text-neutral-400 text-[11.5px]">
                  {proposal.signature?.signerTitle ||
                    proposal.clientTitle ||
                    `${proposal.clientCompany} Adına`}
                </p>
                <div className="mt-4 h-12 flex items-end">
                  {isSigned && proposal.signature?.signatureUrl ? (
                    <img
                      src={proposal.signature.signatureUrl}
                      alt="Müşteri Elektronik İmzası"
                      className="max-h-12 max-w-[200px] object-contain"
                    />
                  ) : (
                    <span className="text-[11px] italic text-neutral-400">
                      (Online imza bekleniyor)
                    </span>
                  )}
                </div>
                <div className="sign-line"></div>
                <p className="mt-1.5 text-neutral-400 text-[11.5px]">
                  {isSigned && proposal.signature
                    ? `Elektronik İmzalandı • ${proposal.signature.signedAtFormatted}`
                    : "İmza & Kaşe"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* ================================================================
             TAB 2: RESMİ HİZMET SÖZLEŞMESİ (10 MADDE) & ONLINE İMZA
          ================================================================ */
          <div>
            {/* Contract Header */}
            <div className="proposal-header">
              <div>
                <span className="inline-block bg-neutral-900 text-white py-1 px-2.5 rounded-full text-[10.5px] font-bold mb-1.5 tracking-wide">
                  RESMİ B2B BULUT YAZILIM LİSANS & HİZMET SÖZLEŞMESİ
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900">
                  CODEICON <span className="text-[#FF4D2D]">MICE AGENCY OS</span> SÖZLEŞMESİ
                </h1>
                <p className="text-[12px] text-neutral-500 font-semibold mt-0.5">
                  SaaS Yazılım Kullanım Lisansı, SLA ve Veri Güvenliği Sözleşmesi
                </p>
              </div>
              <div className="text-right text-[12px] text-neutral-600">
                <p>
                  <strong>Sözleşme / Teklif No:</strong> {proposal.proposalNo || "TEK-2026-MICE-009"}
                </p>
                <p>
                  <strong>Düzenleme Tarihi:</strong> {contractDateDisplay}
                </p>
                <p>
                  <strong>Durum:</strong>{" "}
                  {isSigned ? (
                    <span className="text-emerald-700 font-extrabold">✓ İMZALANDI & KİLİTLENDİ</span>
                  ) : (
                    <span className="text-[#FF4D2D] font-bold">İMZA BEKLİYOR</span>
                  )}
                </p>
              </div>
            </div>

            {/* MADDE 1 */}
            <h2 className="contract-article-h2">MADDE 1 – TARAFLAR</h2>
            <p className="text-[13px] text-neutral-700 mb-3">
              İşbu B2B Bulut Yazılım Lisans ve Hizmet Sözleşmesi (“Sözleşme”); aşağıda bilgileri
              yer alan Taraflar arasında belirtilen hüküm ve şartlar çerçevesinde tanzim ve kabul
              edilmiştir.
            </p>
            <table className="proposal-table">
              <thead>
                <tr>
                  <th style={{ width: "22%" }}>Taraf Bilgisi</th>
                  <th style={{ width: "39%" }}>HİZMET SAĞLAYICI (“SAĞLAYICI”)</th>
                  <th style={{ width: "39%" }}>HİZMET ALICISI (“MÜŞTERİ / ACENTE”)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Ticari Unvan</strong>
                  </td>
                  <td>
                    <strong>V3CODERS SOFTWARE SOLUTIONS - FZCO</strong>
                  </td>
                  <td>
                    <strong>{proposal.clientCompany}</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Tebligat Adresi</strong>
                  </td>
                  <td>67321-001, IFZA Business Park. DDP, Dubai – Birleşik Arap Emirlikleri</td>
                  <td>
                    {clientAddress.trim() ||
                      proposal.clientAddress ||
                      "Müşteri tarafından imza aşamasında teyit edilir"}
                  </td>
                </tr>
                {(clientTaxInfo.trim() || proposal.clientTaxInfo) && (
                  <tr>
                    <td>
                      <strong>Vergi Dairesi / VKN</strong>
                    </td>
                    <td>IFZA Free Zone License (Dubai, UAE)</td>
                    <td>{clientTaxInfo.trim() || proposal.clientTaxInfo}</td>
                  </tr>
                )}
                <tr>
                  <td>
                    <strong>Yetkili Temsilci</strong>
                  </td>
                  <td>Arif Arı (Ekosistem Yöneticisi)</td>
                  <td>
                    {signerName.trim() || proposal.clientContact || "—"} (
                    {signerTitle.trim() || proposal.clientTitle || `${proposal.clientCompany} Adına`})
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>E-Posta & Telefon</strong>
                  </td>
                  <td>hello@codeicon.co • +90 533 889 99 44</td>
                  <td>
                    {signerEmail.trim() || proposal.clientEmail || "—"}
                    {proposal.clientPhone ? ` • ${proposal.clientPhone}` : ""}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* MADDE 2 */}
            <h2 className="contract-article-h2">MADDE 2 – SÖZLEŞMENİN KONUSU VE AMACI</h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              İşbu Sözleşme’nin konusu; SAĞLAYICI tarafından geliştirilen ve fikri/sınai mülkiyet
              hakları münhasıran SAĞLAYICI’ya ait olan bulut tabanlı{" "}
              <strong>“MICE Agency OS”</strong> kurumsal operasyon ve finans işletim sisteminin,
              MÜŞTERİ’nin toplantı, kongre, teşvik gezisi, lansman, transfer ve kurumsal seyahat
              operasyonlarında kullanılmak üzere SaaS (Software as a Service) modeliyle kullanım
              lisansının tahsis edilmesi, veri saklama altyapısının temini, teknik destek ve eğitim
              hizmetlerinin koşullarının belirlenmesidir.
            </p>

            {/* MADDE 3 */}
            <h2 className="contract-article-h2">MADDE 3 – SİSTEM KAPSAMI VE MODÜLER MİMARİ</h2>
            <p className="text-[13px] text-neutral-700 mb-2">
              MÜŞTERİ’ye tahsis edilecek MICE Agency OS lisansı aşağıdaki 7 (yedi) ana modülü
              kapsar:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-[12.5px] text-neutral-700 leading-relaxed">
              <li>
                <strong>Talepler Modülü (/requests):</strong> Kurumsal etkinlik taleplerinin
                toplanması, tarih, bütçe, pax ve personel atama ile tek tıkla teklife aktarım.
              </li>
              <li>
                <strong>Teklifler Modülü (/quotes):</strong> Konaklama, transfer, gala ve teknik
                hizmet kalemlerinin kâr marjlarıyla bütçelenmesi, TCMB canlı kur simülasyonu ve
                müşteriye özel interaktif online onay linki.
              </li>
              <li>
                <strong>Projeler & Sejour Modülü (/projects):</strong> Onaylanan etkinliklerin
                canlı kâr/zarar (P&L) tablosu, check-in günü TCMB 15:30 kur kilitleme, acente
                servis bedeli hesabı ve voucher numarası bazında rezervasyon, oda/transfer maliyet
                takibi ile tek tıkla proforma fatura dökümü sağlayan Sejour modülü.
              </li>
              <li>
                <strong>Operasyonlar & Transfer Modülü (/operations):</strong> Havalimanı
                karşılama, araç filo ve pax eşleme, tedarikçi taşıyıcı bazında ayrıştırılmış görev
                listeleri ve operasyon mutabakatı.
              </li>
              <li>
                <strong>Oteller & Rooming Modülü (/hotels):</strong> Dağınık kurumsal Excel
                listelerinin sürükle-bırak yöntemiyle akıllı eşlenmesi, SGL/DBL/TWN oda dağılımı ve
                tek tıkla otele hazır şablon çıktısı.
              </li>
              <li>
                <strong>Muhasebe & Tedarikçi Carileri Modülü (/accounting & /suppliers):</strong>{" "}
                Tedarikçi carileri, TCMB 15:30 kur kalkanı ile dövizli mutabakatlar ve kurumsal ERP
                (Logo/Netsis/Dia) opsiyonel entegrasyon altyapısı.
              </li>
              <li>
                <strong>Yönetim Paneli & Raporlar Modülü (/dashboard & /reports):</strong> Acente
                genel cirosu, tamamlanan proje kârlılık analizleri ve anlık PDF/Excel yönetim
                raporları.
              </li>
            </ol>

            {/* MADDE 4 */}
            <h2 className="contract-article-h2">
              MADDE 4 – KURULUM, EĞİTİM VE CANLIYA GEÇİŞ TAKVİMİ
            </h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              Sözleşmenin elektronik veya ıslak imza ile yürürlüğe girmesini takip eden{" "}
              <strong>3 (üç) iş günü</strong> içerisinde sistem canlıya alınır: (1. Gün) MÜŞTERİ’ye
              özel izole bulut ortamının ve kullanıcı yetkilerinin açılması; (2. Gün) satış,
              operasyon ve muhasebe ekiplerine uygulamalı canlı sistem eğitimi verilmesi; (3. Gün)
              ilk canlı MICE etkinliğinin süpervizör desteği eşliğinde sisteme alınması.
            </p>

            {/* MADDE 5 */}
            <h2 className="contract-article-h2">
              MADDE 5 – LİSANS BEDELİ, SEÇİLEN PLAN VE VERGİSEL ESASLAR
            </h2>
            <div className="my-3 p-4 rounded-xl border-2 border-[#FF4D2D]/30 bg-[rgba(255,77,45,0.03)] text-[13px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF4D2D]">
                    {isSigned ? "ONAYLANAN LİSANS PLANI" : "SEÇİLİ LİSANS PLANI"}
                  </span>
                  <div className="text-base font-extrabold text-neutral-900 mt-0.5">
                    {activePlan === "yearly"
                      ? `Yıllık Peşin Lisans Planı — ${yearlyPriceStr} / Yıl`
                      : `Aylık Esnek Lisans Planı — ${monthlyPriceStr} / Ay`}
                  </div>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    {activePlan === "yearly"
                      ? `2 Ay Hediye dahil (10 aylık bedel üzerinden ${yearlySavings} avantaj) • Sınırsız Kullanıcı`
                      : `Her ayın ilk 5 iş günü içinde peşin ödenir • Sınırsız Kullanıcı`}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xs text-neutral-500">Giriş / Kurulum Bedeli</div>
                  <div className="text-sm">{renderSetupFeeCell()}</div>
                </div>
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-[12.5px] text-neutral-700 leading-relaxed">
              <li>
                <strong>Kurulum & Giriş Bedeli:</strong>{" "}
                {setupNum === 0 ? (
                  <>İlk kurulum, sunucu yapılandırması ve ekip eğitimi <strong>0 TL (Ücretsiz)</strong> olarak dahildir.</>
                ) : setupDiscountPct >= 100 ? (
                  <>
                    {setupFeeStr} tutarındaki ilk kurulum ve eğitim bedeli{" "}
                    <strong>%100 indirimle 0 TL (Hediye)</strong> olarak tanımlanmıştır.
                  </>
                ) : setupDiscountPct > 0 ? (
                  <>
                    {setupFeeStr} tutarındaki ilk kurulum ve eğitim bedeli %{setupDiscountPct}{" "}
                    indirimle tek seferlik <strong>{finalSetupFeeStr}</strong> olarak belirlenmiş
                    olup kurulum başlangıcında ödenir.
                  </>
                ) : (
                  <>
                    İlk kurulum, sunucu yapılandırması ve personel eğitimi için tek seferlik{" "}
                    <strong>{setupFeeStr}</strong> giriş/kurulum bedeli kurulum başlangıcında
                    ödenir.
                  </>
                )}
              </li>
              <li>
                <strong>Kullanıcı Limiti:</strong> Sistem <strong>Sınırsız Kullanıcı Lisansı</strong>{" "}
                kapsamında tahsis edilmekte olup, MÜŞTERİ dilediği sayıda personelini ek lisans
                bedeli ödemeksizin sisteme dahil edebilir.
              </li>
              <li>
                <strong>Vergisel Esaslar:</strong> Belirtilen fiyatlar net nihai tutarlar olup,
                faturalandırma yurt dışı merkezli teknoloji şirketi (<em>V3CODERS SOFTWARE SOLUTIONS - FZCO</em>)
                üzerinden yurt dışı hizmet satışı olarak gerçekleştirileceğinden yerel Katma Değer
                Vergisi (KDV) doğmamakta / KDV dahil nihai bedel olarak yansıtılmaktadır (Ek KDV
                eklenmez).
              </li>
              <li>
                <strong>Yıllık Artış (Eskalasyon) Oranı:</strong> {escalationText}
              </li>
            </ul>

            {/* MADDE 6 */}
            <h2 className="contract-article-h2">
              MADDE 6 – SERVİS SEVİYESİ TAAHHÜDÜ (SLA) VE TEKNİK DESTEK
            </h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              SAĞLAYICI, planlı bakım pencereleri hariç olmak üzere sistemin yıllık bazda en az{" "}
              <strong>%99.9</strong> oranında kesintisiz çalışacağını taahhüt eder. MÜŞTERİ’ye{" "}
              <strong>7/24 Öncelikli Teknik Destek</strong> sağlanır; operasyonu durduran kritik
              vakalara (P1) müdahale süresi azami 2 (iki) saattir. Sistem verileri her 24 saatte bir
              farklı coğrafi konumdaki yedekleme sunucusuna otomatik olarak yedeklenir.
            </p>

            {/* MADDE 7 */}
            <h2 className="contract-article-h2">
              MADDE 7 – VERİ GİZLİLİĞİ, MÜLKİYET VE KVKK GÜVENCESİ
            </h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              Sistem üzerinde işlenen tüm müşteri portföyü, teklifler, otel/uçak/transfer kayıtları,
              misafir rooming listeleri ve finansal veriler <strong>münhasıran MÜŞTERİ’ye aittir.</strong>{" "}
              Tüm veriler izole PostgreSQL veritabanında <strong>AES-256</strong> protokolüyle
              şifrelenir ve hiçbir 3. şahıs veya rakip acente ile paylaşılamaz. Sözleşmenin herhangi
              bir nedenle sona ermesi halinde SAĞLAYICI, MÜŞTERİ’ye ait tüm verileri 7 (yedi) iş
              günü içinde Excel/SQL formatında eksiksiz iade etmekle ve ardından sunucularından
              kalıcı olarak silmekle yükümlüdür.
            </p>

            {/* MADDE 8 */}
            <h2 className="contract-article-h2">MADDE 8 – SÖZLEŞMENİN SÜRESİ VE FESİH</h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              İşbu Sözleşme imza tarihinden itibaren <strong>1 (bir) yıl</strong> süreyle
              geçerlidir. Taraflardan biri, dönem bitiminden en az 30 (otuz) gün önce yazılı olarak
              sonlandırma bildiriminde bulunmadığı takdirde sözleşme Madde 5’teki artış esaslarına
              göre birer yıllık dönemler halinde yenilenir. Taraflardan birinin sözleşme
              yükümlülüklerini ağır şekilde ihlal etmesi ve verilen 15 günlük yazılı ihtara rağmen
              gidermemesi halinde diğer taraf sözleşmeyi haklı nedenle derhal feshedebilir.
            </p>

            {/* MADDE 9 */}
            <h2 className="contract-article-h2">
              MADDE 9 – TEBLİGAT VE UYUŞMAZLIKLARIN ÇÖZÜMÜ
            </h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              Taraflar, Madde 1’de yazılı adres ve e-posta bilgilerinin geçerli yasal tebligat
              adresleri olduğunu kabul ederler. İşbu Sözleşme’den doğabilecek uyuşmazlıkların
              çözümünde iyi niyetli müzakere esas olup, çözülemeyen hallerde{" "}
              <strong>İstanbul (Çağlayan) Mahkemeleri ve İcra Daireleri</strong> yetkilidir.
            </p>

            {/* MADDE 10 */}
            <h2 className="contract-article-h2">MADDE 10 – YÜRÜRLÜK VE ELEKTRONİK ONAY</h2>
            <p className="text-[13px] text-neutral-700 leading-relaxed">
              10 (on) maddeden ibaret işbu Sözleşme, Tarafların yetkili temsilcileri tarafından
              okunmuş, tüm hüküm ve şartları kabul edilerek elektronik imza ve zaman damgası
              (veya ıslak imza) ile karşılıklı mutabakat altında yürürlüğe alınmıştır. Elektronik
              ortamda kaydedilen imza görseli, zaman damgası, IP adresi ve SHA-256 doğrulama kodu
              işbu sözleşmenin ayrılmaz parçası ve hukuki delilidir.
            </p>

            {/* ================================================================
                INTERACTIVE ONLINE E-SIGNATURE PANEL (Visible when NOT signed)
            ================================================================ */}
            {!isSigned && (
              <form
                onSubmit={handleSignSubmit}
                className="no-print mt-8 p-6 rounded-2xl bg-[#FAF9F6] border-2 border-[#1A1A1A] space-y-5 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF4D2D] text-white mb-1">
                      GÜVENLİ ONLİNE E-İMZA & ZAMAN DAMGASI
                    </span>
                    <h3 className="text-lg font-extrabold text-[#1A1A1A]">
                      Sözleşmeyi Elektronik Olarak İmzala & Onayla
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Bilgilerinizi kontrol edin, planınızı seçin ve aşağıya imzanızı atarak
                      sözleşmeyi anında yürürlüğe alın.
                    </p>
                  </div>
                </div>

                {/* 1. Plan Confirmation */}
                <div>
                  <label className="block text-xs font-extrabold text-[#1A1A1A] mb-2">
                    1. Onaylanacak Lisans Planı *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedPlan("yearly")}
                      className={`p-3.5 rounded-xl border-2 text-left transition cursor-pointer flex items-center justify-between ${
                        selectedPlan === "yearly"
                          ? "border-[#FF4D2D] bg-white shadow-xs"
                          : "border-[#DDD7D0] bg-white/60 hover:bg-white"
                      }`}
                    >
                      <div>
                        <div className="text-xs font-extrabold text-[#FF4D2D]">
                          Yıllık Peşin Plan (Tavsiye Edilen)
                        </div>
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          2 Ay Hediye • {yearlySavings} Avantaj
                        </div>
                      </div>
                      <div className="text-sm font-extrabold text-[#1A1A1A]">
                        {yearlyPriceStr}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPlan("monthly")}
                      className={`p-3.5 rounded-xl border-2 text-left transition cursor-pointer flex items-center justify-between ${
                        selectedPlan === "monthly"
                          ? "border-[#1A1A1A] bg-white shadow-xs"
                          : "border-[#DDD7D0] bg-white/60 hover:bg-white"
                      }`}
                    >
                      <div>
                        <div className="text-xs font-extrabold text-[#1A1A1A]">
                          Aylık Esnek Plan
                        </div>
                        <div className="text-[11px] text-neutral-500">
                          Aylık faturalandırma • Sınırsız kullanıcı
                        </div>
                      </div>
                      <div className="text-sm font-extrabold text-[#1A1A1A]">
                        {monthlyPriceStr}
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. Signer & Billing Details */}
                <div>
                  <label className="block text-xs font-extrabold text-[#1A1A1A] mb-2">
                    2. İmzalayan Yetkili ve Firma Tebligat Bilgileri
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Yetkili Ad Soyad *
                      </span>
                      <input
                        type="text"
                        required
                        value={signerName}
                        onChange={(e) => setSignerName(e.target.value)}
                        placeholder="Örn: Tuğba Parscan"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#DDD7D0] bg-white text-xs font-semibold focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Unvan / Pozisyon *
                      </span>
                      <input
                        type="text"
                        required
                        value={signerTitle}
                        onChange={(e) => setSignerTitle(e.target.value)}
                        placeholder="Örn: Genel Müdür"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#DDD7D0] bg-white text-xs font-semibold focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-neutral-600 mb-1">
                        E-Posta (Nüsha Gönderimi) *
                      </span>
                      <input
                        type="email"
                        required
                        value={signerEmail}
                        onChange={(e) => setSignerEmail(e.target.value)}
                        placeholder="yetkili@acente.com"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#DDD7D0] bg-white text-xs font-semibold focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                    <div>
                      <span className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Resmi Tebligat / Fatura Adresi (Opsiyonel)
                      </span>
                      <input
                        type="text"
                        value={clientAddress}
                        onChange={(e) => setClientAddress(e.target.value)}
                        placeholder="Mahalle, Cadde, No, İlçe / Şehir"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#DDD7D0] bg-white text-xs focus:outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-neutral-600 mb-1">
                        Vergi Dairesi & VKN (Opsiyonel)
                      </span>
                      <input
                        type="text"
                        value={clientTaxInfo}
                        onChange={(e) => setClientTaxInfo(e.target.value)}
                        placeholder="Örn: Beşiktaş VD / 1234567890"
                        className="w-full px-3 py-2.5 rounded-xl border border-[#DDD7D0] bg-white text-xs focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Signature Canvas */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-extrabold text-[#1A1A1A]">
                      3. Elektronik İmza Alanı *
                    </label>
                    <div className="inline-flex bg-white p-0.5 rounded-lg border border-[#DDD7D0] text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          setSignMode("draw");
                          setHasDrawn(false);
                        }}
                        className={`px-3 py-1 rounded-md font-bold transition cursor-pointer ${
                          signMode === "draw"
                            ? "bg-[#1A1A1A] text-white"
                            : "text-neutral-600 hover:text-neutral-900"
                        }`}
                      >
                        ✍️ Çizerek İmzala
                      </button>
                      <button
                        type="button"
                        onClick={() => setSignMode("type")}
                        className={`px-3 py-1 rounded-md font-bold transition cursor-pointer ${
                          signMode === "type"
                            ? "bg-[#1A1A1A] text-white"
                            : "text-neutral-600 hover:text-neutral-900"
                        }`}
                      >
                        ✒️ Kaligrafi İmza Oluştur
                      </button>
                    </div>
                  </div>

                  <div className="relative rounded-2xl border-2 border-dashed border-neutral-300 bg-white overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      onMouseDown={handleStartDraw}
                      onMouseMove={handleMoveDraw}
                      onMouseUp={handleEndDraw}
                      onMouseLeave={handleEndDraw}
                      onTouchStart={(e) => {
                        e.preventDefault();
                        handleStartDraw(e);
                      }}
                      onTouchMove={(e) => {
                        e.preventDefault();
                        handleMoveDraw(e);
                      }}
                      onTouchEnd={handleEndDraw}
                      className={`w-full h-40 block ${
                        signMode === "draw" ? "cursor-crosshair" : "cursor-default"
                      }`}
                      style={{ touchAction: "none" }}
                    />
                    {!hasDrawn && signMode === "draw" && (
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-neutral-300 select-none">
                        <span className="text-sm font-semibold">
                          Mouse veya parmağınızla imzanızı buraya çizin
                        </span>
                      </div>
                    )}
                    {signMode === "draw" && hasDrawn && (
                      <button
                        type="button"
                        onClick={handleClearCanvas}
                        className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] font-bold transition cursor-pointer"
                      >
                        Temizle
                      </button>
                    )}
                    <div className="pointer-events-none absolute bottom-3 left-6 right-6 border-b border-neutral-200" />
                  </div>
                </div>

                {/* 4. Legal Checkbox */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#DDD7D0] cursor-pointer hover:border-neutral-400 transition">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#FF4D2D] rounded cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-neutral-700 leading-relaxed">
                    <strong>{proposal.clientCompany}</strong> adına yetkili temsilci olarak; yukarıda
                    yer alan <strong>10 maddelik MICE Agency OS Bulut Yazılım Lisans ve Hizmet
                    Sözleşmesi</strong>’ni, seçtiğim{" "}
                    <strong>
                      {selectedPlan === "yearly"
                        ? `Yıllık Peşin Plan (${yearlyPriceStr})`
                        : `Aylık Plan (${monthlyPriceStr})`}
                    </strong>{" "}
                    koşullarını ve tüm ek hükümleri okuduğumu, anladığımı ve elektronik ortamda
                    bağlayıcı olarak onaylayıp imzaladığımı kabul ve beyan ederim.
                  </span>
                </label>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-[11px] text-neutral-500">
                    🔒 Onay anında IP adresiniz, zaman damgası ve SHA-256 doğrulama kodu belgeye
                    mühürlenir ve bir kopyası e-postanıza iletilir.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-3.5 rounded-xl bg-[#FF4D2D] hover:bg-[#e53e20] disabled:opacity-60 text-white text-xs font-extrabold transition shadow-md cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {submitting
                      ? "⏳ Sözleşme Mühürleniyor..."
                      : "✍️ Sözleşmeyi İmzala & Canlı Onayla"}
                  </button>
                </div>
              </form>
            )}

            {/* FINAL SIGNATURE BLOCKS (Always rendered + A4 PDF Ready) */}
            <div className="sign-box">
              <div className="sign-block relative">
                <p>
                  <strong>HİZMET SAĞLAYICI:</strong>
                </p>
                <p>
                  <strong>V3CODERS SOFTWARE SOLUTIONS - FZCO</strong>
                </p>
                <p className="text-neutral-500 text-[11px] mt-1 leading-snug">
                  Adres: 67321-001, IFZA Business Park. DDP,
                  <br />
                  Dubai – Birleşik Arap Emirlikleri
                </p>
                <p className="mt-2.5 text-neutral-700">Yetkili: Arif Arı</p>
                <p className="text-neutral-400 text-[11.5px]">Ekosistem Yöneticisi</p>
                <div className="mt-4 h-14 flex items-end justify-between">
                  <span className="cursive-sig text-3xl text-neutral-900 select-none">
                    Arif Arı
                  </span>
                  <div className="border-2 border-[#1A1A1A]/70 rounded-lg px-2 py-1 text-[9px] font-extrabold text-[#1A1A1A]/80 uppercase leading-tight text-center -rotate-3 select-none">
                    V3CODERS FZCO
                    <br />
                    DİJİTAL ONAYLI
                  </div>
                </div>
                <div className="sign-line"></div>
                <p className="mt-1.5 text-neutral-400 text-[11px]">
                  Tarih: {contractDateDisplay} • İmza & Kaşe
                </p>
              </div>

              <div className="sign-block relative">
                <p>
                  <strong>HİZMET ALICISI (MÜŞTERİ ACENTE):</strong>
                </p>
                <p>
                  <strong>{proposal.clientCompany}</strong>
                </p>
                {(clientAddress.trim() || proposal.clientAddress) && (
                  <p className="text-neutral-500 text-[11px] mt-1 leading-snug">
                    Adres: {clientAddress.trim() || proposal.clientAddress}
                  </p>
                )}
                <p className="mt-2.5 text-neutral-700">
                  Yetkili: {proposal.signature?.signerName || signerName || proposal.clientContact}
                </p>
                <p className="text-neutral-400 text-[11.5px]">
                  {proposal.signature?.signerTitle ||
                    signerTitle ||
                    proposal.clientTitle ||
                    `${proposal.clientCompany} Adına`}
                </p>
                <div className="mt-4 h-14 flex items-end justify-between">
                  {isSigned && proposal.signature?.signatureUrl ? (
                    <>
                      <img
                        src={proposal.signature.signatureUrl}
                        alt="Müşteri Elektronik İmzası"
                        className="max-h-14 max-w-[200px] object-contain"
                      />
                      <div className="border-2 border-emerald-600/80 rounded-lg px-2 py-1 text-[9px] font-extrabold text-emerald-700 uppercase leading-tight text-center rotate-2 select-none">
                        ELEKTRONİK
                        <br />
                        İMZALANDI
                      </div>
                    </>
                  ) : (
                    <span className="text-[11px] italic text-neutral-400">
                      (Yukarıdaki panelden elektronik imza bekleniyor)
                    </span>
                  )}
                </div>
                <div className="sign-line"></div>
                <p className="mt-1.5 text-neutral-400 text-[11px]">
                  {isSigned && proposal.signature
                    ? `Onay: ${proposal.signature.signedAtFormatted}`
                    : "İmza & Kaşe"}
                </p>
              </div>
            </div>

            {/* ELECTRONIC AUDIT TRAIL CERTIFICATE (Visible when signed — also printed in PDF!) */}
            {isSigned && proposal.signature && (
              <div className="audit-trail-card mt-6 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11.5px]">
                <div className="flex items-center justify-between flex-wrap gap-2 pb-2 mb-2 border-b border-emerald-200/80">
                  <span className="font-extrabold text-emerald-900 uppercase tracking-wide flex items-center gap-1.5">
                    <span>🛡️</span> Elektronik İmza & Zaman Damgası Doğrulama Sertifikası
                  </span>
                  <span className="font-mono font-bold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">
                    SHA-256: {proposal.signature.verificationHash}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-emerald-950">
                  <div>
                    <span className="text-emerald-700 block text-[10px] font-bold">
                      İMZALAYAN YETKİLİ
                    </span>
                    <strong>{proposal.signature.signerName}</strong> ({proposal.signature.signerEmail})
                  </div>
                  <div>
                    <span className="text-emerald-700 block text-[10px] font-bold">
                      ZAMAN DAMGASI (TR)
                    </span>
                    <strong>{proposal.signature.signedAtFormatted}</strong>
                  </div>
                  <div>
                    <span className="text-emerald-700 block text-[10px] font-bold">
                      ONAY IP ADRESİ & PLAN
                    </span>
                    <strong className="font-mono">{proposal.signature.ipAddress}</strong> •{" "}
                    <strong>{proposal.signature.selectedPriceFormatted}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
