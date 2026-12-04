/**
 * CODEICON — "ci-cursor" (Komut İmleci) resmi logo işareti.
 * Chevron + nokta = komut istemi, lime çizgi = canlı imleç sinyali.
 */

type Tone = "ink" | "paper";

export function CiCursorMark({
  className = "h-6 w-auto",
  tone = "ink",
  blink = false,
}: {
  className?: string;
  tone?: Tone;
  blink?: boolean;
}) {
  const stroke = tone === "ink" ? "#0F1115" : "#F4F3EF";
  return (
    <svg
      viewBox="0 0 116 96"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 10 L52 48 L12 86"
        stroke={stroke}
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="16" r="12" fill={stroke} />
      <path
        d="M74 78 H104"
        stroke="#C8F031"
        strokeWidth="22"
        strokeLinecap="round"
        className={blink ? "ci-cursor-blink" : undefined}
      />
    </svg>
  );
}

export default function CiCursorLogo({
  tone = "ink",
  className = "",
  markClassName = "h-[22px] w-auto",
  blink = false,
}: {
  tone?: Tone;
  className?: string;
  markClassName?: string;
  blink?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CiCursorMark className={markClassName} tone={tone} blink={blink} />
      <span
        className="font-bold tracking-[-0.035em] leading-none"
        style={{ color: tone === "ink" ? "#0F1115" : "#F4F3EF" }}
      >
        CODEICON
      </span>
    </span>
  );
}
