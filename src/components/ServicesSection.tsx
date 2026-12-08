import { ArrowUpRight } from "lucide-react";
import { SERVICES_LIST, buildWhatsAppLink } from "@/data/moria-content";

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="heading-servicos"
      className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-4 sm:py-5"
    >
      <div className="mx-auto max-w-[1400px] rounded-[28px] sm:rounded-[36px] border border-[#DFD7C4] bg-[#EDE7DA]/65 p-6 sm:p-10 lg:p-12">
        {/* Section Header */}
        <div className="pb-6 border-b border-[#D7CEBA]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4C9B1] bg-[#FBF9F5] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D223D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B5873E]" />
            02 · Nossos Serviços
          </span>

          <h2
            id="heading-servicos"
            className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-[#0D223D]"
          >
            Soluções especializadas para{" "}
            <span className="italic text-[#7D5B24] font-normal">OSCs</span>
          </h2>
        </div>

        {/* 8-Services Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="rounded-[24px] border border-[#D7CEBA] bg-[#FBF9F5] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D223D] font-mono text-xs font-semibold text-[#DAB372]">
                    {service.number}
                  </span>
                  <span className="rounded-full bg-[#F4F0E8] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#46576D]">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-3.5 font-serif text-xl font-medium leading-snug text-[#0D223D]">
                  {service.shortTitle}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#364961]">
                  {service.description}
                </p>
              </div>

              <a
                href={buildWhatsAppLink(
                  `Olá! Gostaria de falar sobre "${service.title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#0D223D] hover:text-[#8E6520]"
              >
                <span>Consultar</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
