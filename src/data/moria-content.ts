export interface ServiceItem {
  number: string;
  id: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
}

export interface AudienceProfile {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
}

export const MORIA_CONTACT = {
  companyName: "Moriá Consultoria e Projetos",
  whatsappDisplay: "(21) 9061-9391",
  whatsappUrl: "https://wa.me/552190619391",
  email: "consultoria@moriaconsultoriaeprojetos.com.br",
  location: "Rio de Janeiro - RJ · Atendimento em todo o Brasil",
  tagline:
    "Mais estratégia na gestão, mais eficiência na execução e mais resultados para transformar realidades.",
} as const;

export function buildWhatsAppLink(customMessage?: string): string {
  const base = MORIA_CONTACT.whatsappUrl;
  if (!customMessage) return base;
  return `${base}?text=${encodeURIComponent(customMessage)}`;
}

export const PRESENTATION_COPY = {
  badge: "01 · Quem Somos",
  headline: "Parceira estratégica do Terceiro Setor.",
  summary:
    "Apoiamos institutos, associações e OSCs na estruturação de propostas, gestão de parcerias públicas e acompanhamento de projetos.",
  pillars: [
    {
      code: "01",
      title: "Base Legal e MROSC",
      detail:
        "Serviços alinhados à Administração Pública, ao MROSC, às normas dos programas e às portarias de cada Ministério.",
    },
    {
      code: "02",
      title: "Planejamento e Simplicidade",
      detail:
        "Unimos conhecimento técnico e visão estratégica para simplificar processos da estruturação à avaliação.",
    },
    {
      code: "03",
      title: "Atendimento Próximo",
      detail:
        "Soluções sob medida com foco em qualidade, transparência e eficiência na gestão de cada organização.",
    },
  ],
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: "01",
    id: "transferegov-converj",
    category: "Sistemas Públicos",
    shortTitle: "Transferegov.br e CONVERJ",
    title: "Transferegov.br e CONVERJ",
    description:
      "Operacionalização dos sistemas, cadastramento de propostas, formalização e acompanhamento de parcerias públicas.",
    tags: ["Cadastramento", "Formalização", "Acompanhamento"],
  },
  {
    number: "02",
    id: "fns",
    category: "Área da Saúde",
    shortTitle: "Fundo Nacional de Saúde (FNS)",
    title: "Fundo Nacional de Saúde (FNS)",
    description:
      "Elaboração, estruturação, cadastramento e operacionalização de propostas na área da saúde.",
    tags: ["Estruturação", "Cadastramento", "Operacionalização"],
  },
  {
    number: "03",
    id: "elaboracao-projetos",
    category: "Planejamento",
    shortTitle: "Projetos, Planos e Orçamentos",
    title: "Projetos, Planos de Trabalho e Orçamentos",
    description:
      "Planos de trabalho, metas, etapas, cronogramas, indicadores, composição orçamentária e memórias de cálculo conforme os órgãos concedentes.",
    tags: ["Planos de Trabalho", "Indicadores", "Memórias de Cálculo"],
  },
  {
    number: "04",
    id: "leis-incentivo",
    category: "Incentivos Fiscais",
    shortTitle: "Projetos de Leis de Incentivo",
    title: "Projetos de Leis de Incentivo",
    description:
      "Estruturação e adequação de projetos esportivos, culturais e incentivados para captação de patrocínios.",
    tags: ["Esporte & Cultura", "Incentivos Fiscais", "Captação"],
  },
  {
    number: "05",
    id: "monitoramento-avaliacao",
    category: "Execução",
    shortTitle: "Monitoramento e Avaliação",
    title: "Monitoramento e Avaliação",
    description:
      "Acompanhamento de execução, metas, indicadores de desempenho e ferramentas de controle e avaliação.",
    tags: ["Indicadores", "Controle de Metas", "Resultados"],
  },
  {
    number: "06",
    id: "pesquisas-dados",
    category: "Dados",
    shortTitle: "Pesquisas e Análise de Dados",
    title: "Pesquisas e Análise de Dados",
    description:
      "Pesquisas de satisfação, opinião pública e avaliação de impacto social com sistematização de resultados.",
    tags: ["Satisfação", "Opinião Pública", "Impacto Social"],
  },
  {
    number: "07",
    id: "prestacao-contas",
    category: "Conformidade",
    shortTitle: "Prestação de Contas",
    title: "Prestação de Contas",
    description:
      "Organização documental, relatórios técnicos, acompanhamento financeiro e evidências conforme exigências dos concedentes.",
    tags: ["Documentação", "Relatórios Técnicos", "Financeiro"],
  },
  {
    number: "08",
    id: "gestao-consultoria",
    category: "Institucional",
    shortTitle: "Gestão e Consultoria Institucional",
    title: "Gestão e Consultoria Institucional",
    description:
      "Análise de editais, orientação técnica, organização de processos administrativos e fortalecimento da gestão da OSC.",
    tags: ["Editais", "Processos", "Capacidade de Gestão"],
  },
];

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: "oscs",
    badge: "Organizações da Sociedade Civil",
    title: "Institutos, Associações e Fundações",
    description:
      "OSCs de projetos sociais, esportivos, educacionais e culturais que precisam de suporte técnico na elaboração, gestão, monitoramento e prestação de contas.",
    highlights: ["Social", "Esportivo", "Educacional", "Cultural"],
  },
  {
    id: "gestao-institucional",
    badge: "Gestão Institucional",
    title: "Presidentes, Diretores e Gestores",
    description:
      "Lideranças que buscam orientação especializada para estruturar propostas, administrar parcerias públicas, organizar processos e ter segurança na gestão.",
    highlights: [
      "Propostas",
      "Parcerias Públicas",
      "Processos",
      "Segurança na Gestão",
    ],
  },
];
