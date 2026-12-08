"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  MORIA_CONTACT,
  SERVICES_LIST,
  buildWhatsAppLink,
} from "@/data/moria-content";

const PROFILE_OPTIONS = [
  "OSC (Instituto / Associação / Fundação)",
  "Gestão Institucional (Diretoria / Gestor)",
] as const;

export function ContactFooter() {
  const [selectedProfile, setSelectedProfile] = useState<string>(
    PROFILE_OPTIONS[0]
  );
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_LIST[0].shortTitle
  );
  const [organizationName, setOrganizationName] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const composedMessage = [
    "Olá, equipe Moriá Consultoria e Projetos!",
    organizationName.trim()
      ? `Organização: ${organizationName.trim()}`
      : null,
    `Perfil: ${selectedProfile}`,
    `Serviço de interesse: ${selectedService}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildWhatsAppLink(composedMessage);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(MORIA_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard?.writeText(composedMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  return (
    <footer
      id="contato"
      aria-labelledby="heading-contato"
      className="scroll-mt-24 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-6"
    >
      <div className="mx-auto max-w-[1400px] flex flex-col gap-4">
        <div className="rounded-[28px] sm:rounded-[36px] border border-[#DFD7C4] bg-[#FBF9F5] p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-32px_rgba(13,34,61,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Direct Contact */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD7C4] bg-[#F4F0E8] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D223D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B5873E]" />
                  04 · Contato
                </span>

                <h2
                  id="heading-contato"
                  className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-[#0D223D]"
                >
                  Fale com a Moriá
                </h2>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={MORIA_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-[20px] border border-[#D4C9B1] bg-[#F4F0E8] px-4 py-3.5 transition-all hover:border-[#0D223D] hover:bg-[#EDE7DA]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D223D] text-[#DAB372]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D5B24]">
                        WhatsApp
                      </span>
                      <span className="block text-sm sm:text-base font-semibold text-[#0D223D]">
                        {MORIA_CONTACT.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0D223D]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de e-mail"
                  className="group flex w-full items-center justify-between gap-3 rounded-[20px] border border-[#DFD7C4] bg-white px-4 py-3.5 text-left transition-all hover:border-[#0D223D]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE7DA] text-[#0D223D]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D5B24]">
                        {copiedEmail ? "E-mail copiado" : "E-mail"}
                      </span>
                      <span className="block break-all text-xs sm:text-sm font-medium text-[#0D223D]">
                        {MORIA_CONTACT.email}
                      </span>
                    </div>
                  </div>
                  {copiedEmail ? (
                    <Check className="h-4 w-4 shrink-0 text-[#8E6520]" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#46576D]" />
                  )}
                </button>

                <div className="flex items-center gap-3 rounded-[20px] border border-[#E5DEC9] bg-[#F4F0E8]/60 px-4 py-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FBF9F5] border border-[#DFD7C4] text-[#B5873E]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D5B24]">
                      Atuação
                    </span>
                    <span className="block text-xs sm:text-sm font-medium text-[#0D223D]">
                      {MORIA_CONTACT.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Compact Quick Contact */}
            <div className="lg:col-span-7 rounded-[26px] border border-[#DFD7C4] bg-[#F4F0E8]/80 p-5 sm:p-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PROFILE_OPTIONS.map((option) => {
                  const active = selectedProfile === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedProfile(option)}
                      className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        active
                          ? "border-[#0D223D] bg-[#0D223D] text-[#FBF9F5]"
                          : "border-[#D7CEBA] bg-[#FBF9F5] text-[#0D223D] hover:border-[#B5873E]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SERVICES_LIST.map((service) => {
                  const active = selectedService === service.shortTitle;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedService(service.shortTitle)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-[#0D223D] bg-[#0D223D] text-[#DAB372]"
                          : "border-[#D7CEBA] bg-[#FBF9F5] text-[#22354E] hover:border-[#B5873E]"
                      }`}
                    >
                      {service.number} · {service.shortTitle}
                    </button>
                  );
                })}
              </div>

              <input
                aria-label="Nome da instituição (opcional)"
                type="text"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="Nome da instituição (opcional)"
                className="w-full rounded-2xl border border-[#D4C9B1] bg-[#FBF9F5] px-4 py-2.5 text-sm text-[#0D223D] placeholder:text-[#7D8A99] focus:border-[#0D223D] focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D223D] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-all hover:bg-[#061222]"
                >
                  <Send className="h-4 w-4 text-[#DAB372]" />
                  <span>Enviar via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CDBE9F] bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#0D223D] transition-colors hover:bg-[#EDE7DA]"
                >
                  {copiedMessage ? (
                    <Check className="h-4 w-4 text-[#8E6520]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#8E6520]" />
                  )}
                  <span>
                    {copiedMessage ? "Mensagem copiada" : "Copiar mensagem"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Footer Strip */}
        <div className="rounded-[22px] border border-[#DFD7C4] bg-[#EDE7DA]/80 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F5] border border-[#DFD7C4] p-1">
              <Image
                src="/images/logo-moria.png"
                alt="Moriá Consultoria e Projetos"
                width={36}
                height={35}
                className="h-full w-full object-contain"
              />
            </span>
            <p className="text-xs sm:text-sm font-semibold text-[#0D223D]">
              {MORIA_CONTACT.companyName}
            </p>
          </div>

          <p className="font-mono text-[11px] text-[#5B6B7F]">
            © 2026 {MORIA_CONTACT.companyName}
          </p>
        </div>
      </div>
    </footer>
  );
}
