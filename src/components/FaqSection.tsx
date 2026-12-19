import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  return (
    <section id="faq" className="relative py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:max-w-6xl">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            04 — Questions &amp; Answers
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
            About Bhaskar Reddy &amp; BARMO
          </h2>
        </Reveal>

        <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
          {FAQS.map((item, idx) => (
            <Reveal key={item.question} delay={idx * 0.025}>
              <details className="group rounded-2xl border border-white/[0.08] bg-[#0B0E17]/85 px-4 py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors open:border-sky-400/30 sm:px-5 sm:py-4">
                <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-180 group-open:text-sky-400 motion-reduce:transition-none"
                  />
                </summary>
                <p className="mt-3 border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-slate-300">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-12 h-px max-w-5xl bg-gradient-to-r from-transparent via-sky-400/20 to-transparent sm:mt-16 lg:mt-20 xl:max-w-6xl"
      />
    </section>
  );
}
