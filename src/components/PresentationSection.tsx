import { BookOpenCheck, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { MORIA_CONTACT, PRESENTATION_COPY } from "@/data/moria-content";

const PILLAR_ICONS = [Scale, Sparkles, BookOpenCheck] as const;

export function PresentationSection() {
  return (
    <section
      id="apresentacao"
      aria-labelledby="heading-apresentacao"
      className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-4 sm:py-5"
    >
      <div className="mx-auto max-w-[1400px] rounded-[28px] sm:rounded-[36px] border border-[#DFD7C4] bg-[#FBF9F5] p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-32px_rgba(13,34,61,0.12)]">
        {/* Top Row: Identity Left + Tagline Quote Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DFD7C4] bg-[#F4F0E8] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D223D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B5873E]" />
              {PRESENTATION_COPY.badge}
            </span>

            <h2
              id="heading-apresentacao"
              className="font-serif text-3xl sm:text-[2.15rem] xl:text-[2.4rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#0D223D]"
            >
              {PRESENTATION_COPY.headline}
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#364961]">
              {PRESENTATION_COPY.summary}
            </p>
          </div>

          <div className="lg:col-span-6 lg:pt-1">
            <div className="flex items-center gap-4 rounded-[22px] border border-[#DFD7C4] bg-gradient-to-br from-[#F4F0E8] to-[#EAE2D1]/90 px-5 py-5 sm:px-6 sm:py-6">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D223D] text-[#DAB372]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <p className="font-serif text-base sm:text-[1.12rem] italic leading-snug text-[#0D223D]">
                “{MORIA_CONTACT.tagline}”
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Uniform Full-Width Pillar Cards */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PRESENTATION_COPY.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <article
                key={pillar.code}
                className="rounded-[22px] border border-[#DFD7C4] bg-gradient-to-br from-[#F7F4ED] to-[#EDE6D7]/80 p-5 sm:p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#B5873E]">
                    {pillar.code}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF9F5] text-[#0D223D] border border-[#DFD7C4]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-medium text-[#0D223D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#364961]">
                    {pillar.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
