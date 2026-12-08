import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { GlassEngine } from "@/components/GlassEngine";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Moriá Consultoria e Projetos | Gestão de Projetos e Terceiro Setor",
  description:
    "Sua parceira estratégica na gestão de projetos e no fortalecimento do Terceiro Setor. Suporte especializado em Transferegov.br, CONVERJ, FNS, MROSC, Leis de Incentivo, Monitoramento e Prestação de Contas.",
  keywords: [
    "Moriá Consultoria e Projetos",
    "Terceiro Setor",
    "MROSC",
    "Transferegov",
    "CONVERJ",
    "FNS",
    "Prestação de Contas",
    "Leis de Incentivo",
    "Elaboração de Projetos",
    "OSCs",
  ],
  openGraph: {
    title: "Moriá Consultoria e Projetos",
    description:
      "Mais estratégia na gestão, mais eficiência na execução e mais resultados para transformar realidades.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4F0E8] text-[#0C1D33] flex flex-col">
        <GlassEngine />
        {children}
      </body>
    </html>
  );
}
