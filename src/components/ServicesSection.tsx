"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  ListTree,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES_LIST, buildWhatsAppLink } from "@/data/moria-content";

export function ServicesSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"dossier" | "all">("dossier");

  const activeService = SERVICES_LIST[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? SERVICES_LIST.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === SERVICES_LIST.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="servicos"
      aria-labelledby="heading-servicos"
      className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-4 sm:py-5"
    >
      <div className="mx-auto max-w-[1400px] rounded-[28px] sm:rounded-[36px] border border-[#DFD7C4] bg-[#EDE7DA]/65 p-6 sm:p-10 lg:p-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#D7CEBA]">
          <div>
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

          <div
            role="group"
            aria-label="Modo de visualização dos serviços"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[#D4C9B1] bg-[#FBF9F5] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("dossier")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                viewMode === "dossier"
                  ? "bg-[#0D223D] text-[#FBF9F5]"
                  : "text-[#364961] hover:text-[#0D223D]"
              }`}
            >
              <ListTree className="h-3.5 w-3.5" />
              <span>Dossiê</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                viewMode === "all"
                  ? "bg-[#0D223D] text-[#FBF9F5]"
                  : "text-[#364961] hover:text-[#0D223D]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Todos (08)</span>
            </button>
          </div>
        </div>

        {/* Mode 1: Interactive Dossier */}
        {viewMode === "dossier" ? (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            {/* Numbered Index List */}
            <div
              role="tablist"
              aria-label="Lista de serviços especializados"
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
            >
              {SERVICES_LIST.map((service, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`group flex items-center justify-between gap-3 rounded-[18px] border px-4 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D223D] ${
                      isSelected
                        ? "border-[#0D223D] bg-[#0D223D] text-[#FBF9F5] shadow-[0_12px_26px_-16px_rgba(6,18,34,0.65)]"
                        : "border-[#DDD4C0] bg-[#FBF9F5]/85 text-[#0D223D] hover:border-[#B5873E]/60 hover:bg-[#FBF9F5]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                          isSelected
                            ? "bg-[#DAB372] text-[#061222]"
                            : "bg-[#EDE7DA] text-[#0D223D]"
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {service.shortTitle}
                      </span>
                    </div>

                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isSelected
                          ? "text-[#DAB372] translate-x-0.5"
                          : "text-[#7A8798] group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Dossier Detail Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] border border-[#D4C9B1] bg-[#FBF9F5] p-6 sm:p-8 shadow-[0_20px_50px_-28px_rgba(13,34,61,0.14)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE7DA] px-3.5 py-1 font-mono text-xs font-medium text-[#0D223D]">
                        <span className="text-[#8E6520] font-semibold">
                          {activeService.number} / 08
                        </span>
                        <span>·</span>
                        <span>{activeService.category}</span>
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Serviço anterior"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD7C4] bg-[#F4F0E8] text-[#0D223D] transition-colors hover:bg-[#0D223D] hover:text-[#FBF9F5]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Próximo serviço"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD7C4] bg-[#F4F0E8] text-[#0D223D] transition-colors hover:bg-[#0D223D] hover:text-[#FBF9F5]"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium leading-tight text-[#0D223D]">
                      {activeService.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#2A3D56]">
                      {activeService.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeService.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#DFD7C4] bg-[#F4F0E8] px-3.5 py-1 text-xs font-medium text-[#0D223D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E5DEC9] flex justify-end">
                      <a
                        href={buildWhatsAppLink(
                          `Olá! Tenho interesse no serviço "${activeService.title}" da Moriá Consultoria e Projetos.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#0D223D] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] transition-all hover:bg-[#061222]"
                      >
                        <span>Consultar este serviço</span>
                        <ArrowUpRight className="h-4 w-4 text-[#DAB372]" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          /* Mode 2: Compact 8-Services Grid */
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES_LIST.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: idx * 0.015 }}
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
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
