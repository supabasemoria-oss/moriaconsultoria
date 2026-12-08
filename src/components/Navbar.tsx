"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState, useEffect } from "react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MORIA_CONTACT, buildWhatsAppLink } from "@/data/moria-content";

const NAV_ITEMS = [
  { id: "apresentacao", label: "Apresentação", href: "#apresentacao" },
  { id: "servicos", label: "Serviços", href: "#servicos" },
  { id: "para-quem", label: "Para Quem", href: "#para-quem" },
  { id: "contato", label: "Contato", href: "#contato" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("apresentacao");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const threshold = 160;
      let current: string = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= threshold) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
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
      {/* Top golden accent hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#C8994B] via-[#DAB372] to-[#C8994B]"
      />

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
          {/* Left: Brand Lockup + Subtle Vertical Divider */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              href="#topo"
              className="flex items-center gap-3 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5873E]"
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
                <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-[#0D223D]">
                  Moriá
                </span>
                <span className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#3E5066]">
                  Consultoria e Projetos
                </span>
              </span>
            </Link>

            <span
              aria-hidden="true"
              className="hidden lg:block h-7 w-px bg-[#DFD7C4]"
            />
          </div>

          {/* Center: Clean Links with Dot Separators & Soft Active Pill */}
          <ul className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <Fragment key={item.href}>
                  <li>
                    <a
                      href={item.href}
                      onClick={() => setActiveSection(item.id)}
                      className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5873E] ${
                        isActive
                          ? "border border-[#D4C7AE] bg-[#EAE2D1]/85 text-[#0D223D] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                          : "border border-transparent text-[#182B44] hover:bg-[#EAE2D1]/45 hover:text-[#061222]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                  {idx < NAV_ITEMS.length - 1 && (
                    <li aria-hidden="true" className="flex items-center px-1">
                      <span className="h-1 w-1 rounded-full bg-[#D8CCB4]" />
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ul>

          {/* Right: Navy + Gold Rounded WhatsApp CTA Pill */}
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink(
                "Olá! Gostaria de conversar sobre consultoria e projetos com a Moriá."
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-glass="fume"
              className="glass glass-cta hidden sm:inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FBF9F5] transition-transform hover:-translate-y-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DAB372]"
            >
              <MessageCircle className="h-4 w-4 text-[#DAB372]" />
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
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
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
                  className="glass glass-cta flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#FBF9F5]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DAB372]" />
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
