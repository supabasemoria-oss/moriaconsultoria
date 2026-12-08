"use client";

import { ArrowUpRight, Building2, Landmark } from "lucide-react";
import { AUDIENCE_PROFILES, buildWhatsAppLink } from "@/data/moria-content";

const PROFILE_ICONS = [Landmark, Building2] as const;

export function AudienceSection() {
  return (
    <section
      id="para-quem"
      aria-labelledby="heading-para-quem"
      className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-4 sm:py-5"
    >
      <div className="mx-auto max-w-[1400px] rounded-[28px] sm:rounded-[36px] border border-[#DFD7C4] bg-[#FBF9F5] p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-32px_rgba(13,34,61,0.12)]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD7C4] bg-[#F4F0E8] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D223D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B5873E]" />
            03 · Para Quem
          </span>

          <h2
            id="heading-para-quem"
            className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-[#0D223D]"
          >
            Quem atendemos
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {AUDIENCE_PROFILES.map((profile, idx) => {
            const Icon = PROFILE_ICONS[idx];
            const isSecond = idx === 1;

            return (
              <article
                key={profile.id}
                className={`rounded-[26px] border p-6 sm:p-8 flex flex-col justify-between gap-5 ${
                  isSecond
                    ? "border-[#D4C7AD] bg-[#EDE7DA]/85"
                    : "border-[#E2DAC8] bg-[#F4F0E8]/75"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#D4C9B1] bg-[#FBF9F5] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D223D]">
                      {profile.badge}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0D223D] text-[#DAB372]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-[1.7rem] font-medium text-[#0D223D]">
                    {profile.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#263A54]">
                    {profile.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D8CEB9]">
                  <div className="flex flex-wrap gap-1.5">
                    {profile.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#D7CEBA] bg-[#FBF9F5] px-3 py-1 text-xs font-medium text-[#0D223D]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      `Olá! Represento "${profile.badge} — ${profile.title}" e gostaria de conversar com a Moriá.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D223D] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FBF9F5] transition-all hover:bg-[#061222]"
                  >
                    <span>Conversar</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DAB372]" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
