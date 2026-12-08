"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { buildWhatsAppLink } from "@/data/moria-content";

export function ImmersiveHero() {
  return (
    <section
      id="topo"
      aria-label="Apresentação institucional Moriá Consultoria e Projetos"
      className="px-4 sm:px-6 lg:px-8 pt-[104px] sm:pt-[114px] lg:pt-[120px] pb-4 sm:pb-5"
    >
      <div className="relative mx-auto max-w-[1400px] min-h-[340px] sm:min-h-[390px] lg:min-h-[425px] flex items-center overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] border border-[#DAB372]/25 bg-gradient-to-br from-[#040E1C] via-[#07162A] to-[#0D223D] text-[#F4F0E8] shadow-[0_28px_80px_-28px_rgba(4,14,28,0.62)]">
        {/* Layer z-0: Photorealistic office & wall goals background positioned cleanly on the left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[66%] z-0 hero-photo-mask"
        >
          <Image
            src="/images/hero-office-goals.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 920px"
            className="object-cover object-[24%_22%] brightness-[0.98] contrast-[1.06] saturate-[0.94]"
          />
        </div>

        {/* Layer z-[1]: Seamless atmospheric navy blend (keeps left photo clear on desktop, strong legibility on right & mobile) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(4,14,28,0.52)_0%,rgba(5,16,32,0.78)_55%,rgba(6,18,34,0.94)_100%)] lg:bg-[linear-gradient(90deg,rgba(4,14,28,0.16)_0%,rgba(5,16,32,0.28)_34%,rgba(6,18,34,0.88)_54%,rgba(7,22,42,0.98)_68%,rgba(12,33,61,1)_100%)]"
        />

        {/* Subtle warm ambient depth on the right side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_84%_28%,rgba(218,179,114,0.10)_0%,transparent_48%)]"
        />

        {/* Layer z-[3]: Inner rounded architectural framing line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 z-[3] rounded-[22px] sm:rounded-[28px] border border-[#DAB372]/18"
        />

        {/* Layer z-10: Foreground Editorial Typography & Actions aligned to the right */}
        <div className="relative z-10 w-full px-6 py-10 sm:px-12 sm:py-12 lg:px-14 lg:py-14 flex justify-end">
          <div className="w-full lg:max-w-[560px] xl:max-w-[600px] flex flex-col items-start lg:items-end text-left lg:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#DAB372]">
              Moriá Consultoria e Projetos
            </p>

            <h1 className="mt-3 font-serif text-[2.25rem] sm:text-[3.05rem] lg:text-[3.55rem] xl:text-[3.75rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#FBF9F5]">
              Gestão estratégica para{" "}
              <span className="italic text-[#DAB372] font-normal">
                fortalecer
              </span>{" "}
              o Terceiro Setor.
            </h1>

            <p className="mt-4 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-[#E2DDD2]">
              Da estruturação de propostas à prestação de contas para
              institutos, associações e OSCs.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-start lg:justify-end gap-3">
              <a
                href={buildWhatsAppLink(
                  "Olá! Gostaria de agendar uma conversa sobre consultoria para nossa organização."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#DAB372] px-6 py-3 text-sm font-semibold text-[#061222] shadow-[0_14px_32px_-12px_rgba(218,179,114,0.65)] transition-all hover:bg-[#E7C68E] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F5]"
              >
                <span>Falar com a consultoria</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/30 bg-[#08172B]/75 px-5 py-3 text-sm font-medium text-[#FBF9F5] backdrop-blur-md transition-all hover:border-[#DAB372]/60 hover:bg-[#0D223D]"
              >
                <span>Ver serviços</span>
                <ArrowDownRight className="h-4 w-4 text-[#DAB372]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
