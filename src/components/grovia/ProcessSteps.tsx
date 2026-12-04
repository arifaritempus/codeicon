import { PROCESS_STEPS as STEPS } from "@/lib/products";

export default function ProcessSteps(_props: { content?: any }) {
  return (
    <section id="process" className="scroll-mt-20 py-20 sm:py-28">
      <div className="grovia-container">
        <div className="flex items-baseline justify-between gap-6 border-t border-[#0F1115] pt-5">
          <h2 className="text-[1.75rem] sm:text-[2.25rem] font-semibold tracking-[-0.035em] leading-tight">
            Nasıl <span className="ci-accent">çalışıyoruz</span>
          </h2>
          <span className="ci-mono text-sm text-[#4B4F58]">03</span>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-[#0F1115]/12 pt-6">
              <span className="ci-mono text-sm text-[#4B4F58]">0{i + 1}</span>
              <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4B4F58]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
