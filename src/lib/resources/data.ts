import type { LocalizedText } from "@/lib/roadmaps/journeys";

export type Resource = {
  id: string;
  name: string;
  category: "official" | "legal" | "language" | "health" | "housing" | "employment";
  city: string; // "Nacional" for country-wide services
  description: LocalizedText;
  free: boolean;
  website?: string;
  languages?: string[];
};

export const resources: Resource[] = [
  {
    id: "cnaim-lisboa",
    name: "CNAIM Lisboa",
    category: "official",
    city: "Lisboa",
    description: {
      pt: "Centro Nacional de Apoio à Integração de Migrantes — atendimento integrado (AIMA, Segurança Social, Finanças, Saúde) num só local. Rua Álvaro Coutinho 14.",
      en: "National Support Centre for Migrant Integration — one-stop service (AIMA, Social Security, Tax, Health) in a single location. Rua Álvaro Coutinho 14.",
    },
    free: true,
    website: "https://aima.gov.pt/pt/atendimento/cnaim-lisboa",
    languages: ["pt", "en", "ar", "ru"],
  },
  {
    id: "cnaim-porto",
    name: "CNAIM Porto",
    category: "official",
    city: "Porto",
    description: {
      pt: "Atendimento integrado para migrantes no Porto — Avenida de França 316 (Edifício Capitólio).",
      en: "One-stop support centre for migrants in Porto — Avenida de França 316 (Capitólio building).",
    },
    free: true,
    website: "https://aima.gov.pt/pt/atendimento/cnaim-porto",
    languages: ["pt", "en"],
  },
  {
    id: "cnaim-faro",
    name: "CNAIM Faro (Algarve)",
    category: "official",
    city: "Faro",
    description: {
      pt: "Centro de apoio à integração de migrantes na região do Algarve.",
      en: "Migrant integration support centre for the Algarve region.",
    },
    free: true,
    website: "https://aima.gov.pt",
    languages: ["pt", "en"],
  },
  {
    id: "linha-aima",
    name: "Linha de Apoio a Migrantes (AIMA)",
    category: "official",
    city: "Nacional",
    description: {
      pt: "Linha telefónica de apoio e agendamento: 217 115 000, dias úteis 9h–19h. Suporte em várias línguas.",
      en: "Phone line for support and appointment booking: +351 217 115 000, weekdays 9am–7pm. Multilingual support.",
    },
    free: true,
    website: "https://aima.gov.pt",
    languages: ["pt", "en", "ru", "ar"],
  },
  {
    id: "sjr-portugal",
    name: "Serviço Jesuíta aos Refugiados (JRS)",
    category: "legal",
    city: "Lisboa",
    description: {
      pt: "Apoio jurídico, social e de empregabilidade gratuito para migrantes e refugiados.",
      en: "Free legal, social and employability support for migrants and refugees.",
    },
    free: true,
    website: "https://www.jrsportugal.pt",
    languages: ["pt", "en", "fr"],
  },
  {
    id: "crescer",
    name: "Associação Crescer",
    category: "legal",
    city: "Lisboa",
    description: {
      pt: "Apoio a pessoas em situação vulnerável, incluindo migrantes e refugiados — projetos de integração e habitação.",
      en: "Support for people in vulnerable situations, including migrants and refugees — integration and housing projects.",
    },
    free: true,
    website: "https://crescer.org",
    languages: ["pt", "en"],
  },
  {
    id: "ordem-advogados",
    name: "Apoio Judiciário (Segurança Social)",
    category: "legal",
    city: "Nacional",
    description: {
      pt: "Proteção jurídica gratuita ou reduzida para quem tem baixos rendimentos — pedido na Segurança Social.",
      en: "Free or reduced-cost legal protection for low-income residents — apply via Social Security.",
    },
    free: true,
    website: "https://www.seg-social.pt",
    languages: ["pt"],
  },
  {
    id: "pla",
    name: "Português Língua de Acolhimento (PLA)",
    category: "language",
    city: "Nacional",
    description: {
      pt: "Cursos oficiais e gratuitos de português para estrangeiros (níveis A1–B2), nas escolas públicas e centros Qualifica. O certificado serve para a nacionalidade.",
      en: "Official free Portuguese courses for foreigners (levels A1–B2) at public schools and Qualifica centres. The certificate counts towards citizenship.",
    },
    free: true,
    website: "https://www.iefp.pt",
    languages: ["pt"],
  },
  {
    id: "speak",
    name: "SPEAK",
    category: "language",
    city: "Lisboa",
    description: {
      pt: "Grupos de línguas e eventos comunitários a baixo custo, presentes em várias cidades portuguesas.",
      en: "Low-cost language groups and community events, present in several Portuguese cities.",
    },
    free: false,
    website: "https://www.speak.social",
    languages: ["pt", "en"],
  },
  {
    id: "sns-registo",
    name: "Registo no SNS (Centro de Saúde)",
    category: "health",
    city: "Nacional",
    description: {
      pt: "Inscreva-se no centro de saúde da sua área com comprovativo de morada e documento de identificação para obter o número de utente do SNS.",
      en: "Register at your local health centre with proof of address and ID to get your SNS (national health service) user number.",
    },
    free: true,
    website: "https://www.sns24.gov.pt",
    languages: ["pt"],
  },
  {
    id: "medicos-mundo",
    name: "Médicos do Mundo",
    category: "health",
    city: "Lisboa",
    description: {
      pt: "Apoio de saúde a pessoas migrantes em situação vulnerável, incluindo sem documentação regularizada.",
      en: "Health support for migrants in vulnerable situations, including those without regularized documentation.",
    },
    free: true,
    website: "https://www.medicosdomundo.pt",
    languages: ["pt", "en", "fr"],
  },
  {
    id: "porta-entrada",
    name: "Porta de Entrada (IHRU)",
    category: "housing",
    city: "Nacional",
    description: {
      pt: "Programa de apoio ao alojamento urgente para situações de necessidade habitacional excecional.",
      en: "Emergency housing support programme for exceptional housing-need situations.",
    },
    free: true,
    website: "https://www.ihru.pt",
    languages: ["pt"],
  },
  {
    id: "iefp",
    name: "IEFP — Centro de Emprego",
    category: "employment",
    city: "Nacional",
    description: {
      pt: "Inscrição como candidato a emprego, formação profissional e apoios à contratação. Aberto a residentes estrangeiros com situação regular.",
      en: "Job-seeker registration, vocational training and hiring support. Open to foreign residents with regular status.",
    },
    free: true,
    website: "https://www.iefp.pt",
    languages: ["pt"],
  },
  {
    id: "gip-migrantes",
    name: "GIP Imigrante (Gabinetes de Inserção Profissional)",
    category: "employment",
    city: "Lisboa",
    description: {
      pt: "Gabinetes de apoio à procura de emprego especificamente orientados para migrantes.",
      en: "Job-search support offices specifically oriented towards migrants.",
    },
    free: true,
    website: "https://www.iefp.pt",
    languages: ["pt", "en"],
  },
];
