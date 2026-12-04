/**
 * CODEICON alt marka logo işaretleri (kimlik v4.1).
 * MICEOS: "mice-m" (Dört Modül M) · CONGROS: "axis" (Çift Eksen) · ARCHOS: "arch-frame" (Plan Kadrajı)
 * Lime nokta, tüm ekosistemde ortak "canlı" sinyalidir.
 */

const INK = "#0F1115";
const LIME = "#C8F031";

type MarkProps = { className?: string; color?: string };

export function MiceMark({ className = "h-8 w-8", color = INK }: MarkProps) {
  return (
    <svg viewBox="4 4 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="5" y="5" width="6" height="22" rx="3" fill={color} />
      <rect x="13" y="5" width="6" height="13" rx="3" fill={color} />
      <circle cx="16" cy="23.5" r="3" fill={LIME} />
      <rect x="21" y="5" width="6" height="22" rx="3" fill={color} />
    </svg>
  );
}

export function CongrosMark({ className = "h-8 w-8", color = INK }: MarkProps) {
  return (
    <svg viewBox="4 4 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="5" y="5" width="6" height="22" rx="3" fill={color} />
      <rect x="13" y="5" width="6" height="13" rx="3" fill={color} />
      <rect x="21" y="14" width="6" height="13" rx="3" fill={color} />
      <circle cx="24" cy="8" r="3" fill={LIME} />
    </svg>
  );
}

export function ArchMark({ className = "h-8 w-8", color = INK }: MarkProps) {
  return (
    <svg viewBox="4 4 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M6 12 V6 H12 M11 22 L16 10 L21 22 M21 26 H26.5 V20.5"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="7.5" r="2.5" fill={LIME} />
    </svg>
  );
}

export function ProductMark({ productKey, className, color }: { productKey: string } & MarkProps) {
  if (productKey === "mice") return <MiceMark className={className} color={color} />;
  if (productKey === "kongre") return <CongrosMark className={className} color={color} />;
  if (productKey === "arch") return <ArchMark className={className} color={color} />;
  if (productKey === "hepp")
    return <img src="/images/hepp/hepp-logo.svg" alt="" aria-hidden="true" className={`${className} rounded-[22%]`} />;
  return null;
}
