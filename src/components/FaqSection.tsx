import { FAQS } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            05 — Questions &amp; Answers
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            About Bhaskar Reddy &amp; BARMO
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Clear answers on who founded BARMO, the products built so far, and
            how businesses can collaborate.
          </p>
        </Reveal>

        <dl className="mt-10 grid gap-4 md:grid-cols-2">
          {FAQS.map((item, idx) => (
            <Reveal key={item.question} delay={idx * 0.03}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                <dt className="text-base font-semibold tracking-tight text-white">
                  {item.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {item.answer}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-20 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:mt-28"
      />
    </section>
  );
}
