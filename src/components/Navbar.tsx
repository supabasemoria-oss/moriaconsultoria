"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MORIA_CONTACT, buildWhatsAppLink } from "@/data/moria-content";

const NAV_ITEMS = [
  { label: "Apresentação", href: "#apresentacao" },
  { label: "Serviços", href: "#servicos" },
  { label: "Para Quem", href: "#para-quem" },
  { label: "Contato", href: "#contato" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event("glasscss:rebuild"));
  }, [mobileOpen, scrolled]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 rounded-none">
      <div
        data-glass="fosco"
        data-bezel-scale="1.2"
        className={`glass glass-header w-full rounded-none transition-shadow duration-300 ${
          scrolled ? "glass-header-scrolled" : ""
        }`}
      >
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 py-3.5"
        >
          <Link
            href="#topo"
            className="flex items-center gap-3.5 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5873E]"
          >
            <Image
              src="/images/logo-moria.png"
              alt="Logo Moriá Consultoria e Projetos"
              width={42}
              height={41}
              priority
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl font-semibold tracking-tight text-[#0D223D]">
                Moriá
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#3E5066]">
                Consultoria e Projetos
              </span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1 border border-[#0D223D]/12 bg-white/15 px-2 py-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-flex items-center px-4 py-1.5 text-sm font-medium text-[#0D223D] transition-colors hover:bg-white/35 hover:text-[#061222] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2px] after:scale-x-0 after:bg-[#B5873E] after:transition-transform after:duration-200 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink(
                "Olá! Gostaria de conversar sobre consultoria e projetos com a Moriá."
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-glass="fume"
              className="glass glass-cta hidden sm:inline-flex items-center gap-2 rounded-none px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FBF9F5] transition-transform hover:-translate-y-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DAB372]"
            >
              <span>WhatsApp {MORIA_CONTACT.whatsappDisplay}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DAB372]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-none border border-[#CFC3A8] bg-[#FBF9F5]/65 text-[#0D223D] backdrop-blur-md transition-colors hover:bg-[#FBF9F5]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            data-glass="fosco"
            className="glass glass-header lg:hidden w-full rounded-none"
          >
            <div className="px-4 py-4 flex flex-col divide-y divide-[#D4C9B1]/60">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-sm font-medium text-[#0D223D] transition-colors hover:text-[#8E6520]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B5873E]" />
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <a
                  href={buildWhatsAppLink(
                    "Olá! Gostaria de falar com a Moriá Consultoria e Projetos."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  data-glass="fume"
                  className="glass glass-cta flex items-center justify-center gap-2 rounded-none px-4 py-3 text-sm font-semibold text-[#FBF9F5]"
                >
                  <span>WhatsApp {MORIA_CONTACT.whatsappDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DAB372]" />
                </a>
                <p className="text-center font-mono text-[11px] font-medium text-[#0D223D]">
                  {MORIA_CONTACT.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
