import type { Locale } from "@/lib/i18n/config";

export type LocalizedText = Record<Locale, string>;

export type JourneyStep = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Document categories (see documents.categories dictionary keys) needed for this step */
  documents?: string[];
  /** Official info URL */
  link?: string;
  /**
   * Deadline offset in days relative to the profile keyDate.
   * Negative = this many days BEFORE the key date. Omit for no deadline.
   */
  deadlineOffsetDays?: number;
  /** Only include the step when the profile matches */
  onlyIf?: { status?: "in_portugal" | "abroad" };
};

export type Journey = {
  id: string;
  name: LocalizedText;
  steps: JourneyStep[];
};

export const journeys: Record<string, Journey> = {
  ar_renewal: {
    id: "ar_renewal",
    name: {
      pt: "Renovação da Autorização de Residência",
      en: "Residence Permit (AR) Renewal",
    },
    steps: [
      {
        id: "ar_renewal.check_eligibility",
        title: {
          pt: "Verificar o tipo de renovação aplicável",
          en: "Check which renewal path applies to you",
        },
        description: {
          pt: "Algumas AR renovam-se automaticamente online; outras exigem agendamento na AIMA. Confirme o seu tipo de título no portal oficial antes de reunir documentos.",
          en: "Some AR types renew automatically online; others require an in-person AIMA appointment. Confirm your permit type on the official portal before gathering documents.",
        },
        link: "https://aima.gov.pt/pt/renovar",
        deadlineOffsetDays: -90,
      },
      {
        id: "ar_renewal.gather_documents",
        title: {
          pt: "Reunir os documentos necessários",
          en: "Gather the required documents",
        },
        description: {
          pt: "Normalmente precisa de: passaporte válido, cartão AR atual, comprovativo de meios de subsistência (recibos de vencimento ou IRS), NISS com contribuições regularizadas, certidão de não dívida às Finanças e à Segurança Social, e comprovativo de morada.",
          en: "You typically need: a valid passport, your current AR card, proof of means of subsistence (payslips or IRS declaration), NISS with contributions in order, tax and social security no-debt certificates, and proof of address.",
        },
        documents: ["passport", "ar_card", "nif", "niss"],
        deadlineOffsetDays: -60,
      },
      {
        id: "ar_renewal.tax_clearance",
        title: {
          pt: "Obter certidões de não dívida (Finanças e Segurança Social)",
          en: "Get no-debt certificates (Tax Authority and Social Security)",
        },
        description: {
          pt: "Peça a certidão de situação tributária no Portal das Finanças e a declaração de situação contributiva na Segurança Social Direta. Ambas são gratuitas e emitidas online.",
          en: "Request the tax status certificate on Portal das Finanças and the contributory status declaration on Segurança Social Direta. Both are free and issued online.",
        },
        link: "https://www.portaldasfinancas.gov.pt",
        deadlineOffsetDays: -45,
      },
      {
        id: "ar_renewal.submit_or_book",
        title: {
          pt: "Submeter a renovação online ou agendar na AIMA",
          en: "Submit the renewal online or book an AIMA appointment",
        },
        description: {
          pt: "Se elegível, renove no portal AIMA. Caso contrário, agende atendimento pela linha AIMA (217 115 000) ou online. Os tempos de espera podem exceder 45 dias — agende cedo. Pode renovar a partir de 90 dias antes da validade.",
          en: "If eligible, renew on the AIMA portal. Otherwise book an appointment via the AIMA line (217 115 000) or online. Waiting times can exceed 45 days — book early. You can renew from 90 days before expiry.",
        },
        link: "https://aima.gov.pt",
        deadlineOffsetDays: -30,
      },
      {
        id: "ar_renewal.keep_receipt",
        title: {
          pt: "Guardar o comprovativo do pedido",
          en: "Keep the application receipt",
        },
        description: {
          pt: "O comprovativo de renovação prova que está em situação regular enquanto espera o novo cartão. Guarde-o no gestor de documentos e ande sempre com uma cópia.",
          en: "The renewal receipt proves you are legally resident while waiting for the new card. Store it in the document manager and always carry a copy.",
        },
        documents: ["receipt"],
      },
      {
        id: "ar_renewal.track_new_card",
        title: {
          pt: "Acompanhar a emissão do novo cartão",
          en: "Track the issuance of your new card",
        },
        description: {
          pt: "O novo cartão é enviado por correio para a morada registada. Se mudou de morada, atualize-a junto da AIMA. Registe a nova validade no gestor de documentos quando o receber.",
          en: "The new card is mailed to your registered address. If you moved, update your address with AIMA. When it arrives, record the new expiry date in the document manager.",
        },
        documents: ["ar_card"],
      },
    ],
  },

  work: {
    id: "work",
    name: {
      pt: "Autorização de Residência para Trabalho",
      en: "Residence Permit for Work",
    },
    steps: [
      {
        id: "work.visa_before_arrival",
        title: {
          pt: "Pedir o visto de trabalho no consulado",
          en: "Apply for a work visa at the consulate",
        },
        description: {
          pt: "Antes de viajar, peça um visto de residência para trabalho (D1) ou procura de trabalho no consulado português do seu país, com contrato ou promessa de contrato.",
          en: "Before travelling, apply for a residence visa for work (D1) or a job-seeker visa at the Portuguese consulate in your country, with an employment contract or a binding job offer.",
        },
        link: "https://vistos.mne.gov.pt",
        onlyIf: { status: "abroad" },
        deadlineOffsetDays: -120,
      },
      {
        id: "work.get_nif",
        title: {
          pt: "Obter o NIF (Número de Identificação Fiscal)",
          en: "Get your NIF (tax identification number)",
        },
        description: {
          pt: "O NIF é essencial para contratos, salários e habitação. Peça-o num balcão das Finanças ou através de um representante fiscal se ainda estiver no estrangeiro.",
          en: "The NIF is essential for contracts, salaries and housing. Get it at a Finanças office, or through a tax representative if you are still abroad.",
        },
        documents: ["nif", "passport"],
        deadlineOffsetDays: -30,
      },
      {
        id: "work.get_niss",
        title: {
          pt: "Obter o NISS (Segurança Social)",
          en: "Get your NISS (social security number)",
        },
        description: {
          pt: "O empregador precisa do seu NISS para o inscrever. Pode pedi-lo online no portal NISS em Direto ou o empregador pode tratar do registo.",
          en: "Your employer needs your NISS to register you. Request it online via the NISS em Direto portal, or your employer can handle the registration.",
        },
        documents: ["niss"],
        deadlineOffsetDays: -15,
      },
      {
        id: "work.residence_permit",
        title: {
          pt: "Pedir a autorização de residência na AIMA",
          en: "Apply for the residence permit at AIMA",
        },
        description: {
          pt: "Depois de chegar e começar a trabalhar, agende na AIMA para pedir a AR: contrato de trabalho, descontos para a Segurança Social, comprovativo de morada e meios de subsistência.",
          en: "After arriving and starting work, book an AIMA appointment to apply for the AR: employment contract, social security contributions, proof of address and means of subsistence.",
        },
        documents: ["passport", "nif", "niss"],
        link: "https://aima.gov.pt",
        deadlineOffsetDays: 60,
      },
      {
        id: "work.keep_receipt",
        title: {
          pt: "Guardar o comprovativo do pedido",
          en: "Keep the application receipt",
        },
        description: {
          pt: "O comprovativo da AIMA prova que o seu processo está em curso. Guarde-o em segurança e registe-o no gestor de documentos.",
          en: "The AIMA receipt proves your application is in progress. Keep it safe and record it in the document manager.",
        },
        documents: ["receipt"],
      },
    ],
  },

  study: {
    id: "study",
    name: {
      pt: "Autorização de Residência para Estudo",
      en: "Residence Permit for Study",
    },
    steps: [
      {
        id: "study.student_visa",
        title: {
          pt: "Pedir o visto de estudante no consulado",
          en: "Apply for a student visa at the consulate",
        },
        description: {
          pt: "Com a carta de aceitação da instituição de ensino, peça o visto de residência para estudo (D4/D5) no consulado português. Prepare comprovativos de alojamento e meios de subsistência.",
          en: "With your acceptance letter, apply for the study residence visa (D4/D5) at the Portuguese consulate. Prepare proof of accommodation and means of subsistence.",
        },
        link: "https://vistos.mne.gov.pt",
        onlyIf: { status: "abroad" },
        deadlineOffsetDays: -90,
      },
      {
        id: "study.get_nif",
        title: {
          pt: "Obter o NIF",
          en: "Get your NIF",
        },
        description: {
          pt: "Necessário para arrendar quarto/casa, abrir conta bancária e contratos de telemóvel. Peça num balcão das Finanças com passaporte e comprovativo de morada.",
          en: "Needed to rent a room/flat, open a bank account and get a phone contract. Request it at a Finanças office with your passport and proof of address.",
        },
        documents: ["nif", "passport"],
        deadlineOffsetDays: 15,
      },
      {
        id: "study.enroll",
        title: {
          pt: "Formalizar a matrícula e guardar comprovativos",
          en: "Complete enrolment and keep proof",
        },
        description: {
          pt: "O comprovativo de matrícula é exigido para a AR de estudante e para renovações. Guarde o documento oficial da instituição.",
          en: "Proof of enrolment is required for the student AR and for renewals. Keep the official document from your institution.",
        },
        deadlineOffsetDays: 30,
      },
      {
        id: "study.residence_permit",
        title: {
          pt: "Pedir a autorização de residência de estudante na AIMA",
          en: "Apply for the student residence permit at AIMA",
        },
        description: {
          pt: "Agende na AIMA com: passaporte com visto, comprovativo de matrícula, meios de subsistência, comprovativo de alojamento e seguro de saúde (ou PB4/registo no SNS).",
          en: "Book an AIMA appointment with: passport with visa, proof of enrolment, means of subsistence, proof of accommodation and health insurance (or PB4/SNS registration).",
        },
        documents: ["passport", "nif"],
        link: "https://aima.gov.pt",
        deadlineOffsetDays: 90,
      },
    ],
  },

  family_reunification: {
    id: "family_reunification",
    name: {
      pt: "Reagrupamento Familiar",
      en: "Family Reunification",
    },
    steps: [
      {
        id: "family.check_requirements",
        title: {
          pt: "Confirmar elegibilidade e familiares abrangidos",
          en: "Confirm eligibility and which family members qualify",
        },
        description: {
          pt: "O residente legal em Portugal pode reagrupar cônjuge, filhos menores ou dependentes e, em certos casos, ascendentes. Verifique as condições no portal da AIMA.",
          en: "A legal resident in Portugal can reunify a spouse, minor or dependent children and, in some cases, parents. Check the conditions on the AIMA portal.",
        },
        link: "https://aima.gov.pt",
        deadlineOffsetDays: -60,
      },
      {
        id: "family.gather_civil_docs",
        title: {
          pt: "Reunir documentos civis apostilados e traduzidos",
          en: "Gather apostilled and translated civil documents",
        },
        description: {
          pt: "Certidões de casamento/nascimento devem ser recentes, apostiladas (Convenção de Haia) e, se necessário, traduzidas para português por tradutor certificado. Este passo costuma demorar — comece cedo.",
          en: "Marriage/birth certificates must be recent, apostilled (Hague Convention) and, if needed, translated into Portuguese by a certified translator. This step often takes long — start early.",
        },
        deadlineOffsetDays: -45,
      },
      {
        id: "family.proof_means",
        title: {
          pt: "Comprovar alojamento e meios de subsistência",
          en: "Prove accommodation and means of subsistence",
        },
        description: {
          pt: "Prepare contrato de arrendamento ou escritura, e comprovativos de rendimento (recibos, IRS). Os valores mínimos dependem do número de familiares.",
          en: "Prepare your lease or property deed, and proof of income (payslips, IRS). Minimum amounts depend on the number of family members.",
        },
        documents: ["nif", "niss"],
        deadlineOffsetDays: -30,
      },
      {
        id: "family.submit",
        title: {
          pt: "Submeter o pedido na AIMA",
          en: "Submit the application at AIMA",
        },
        description: {
          pt: "Agende e submeta o pedido de reagrupamento na AIMA. Guarde o comprovativo — os familiares receberão depois um visto/AR consoante estejam fora ou dentro de Portugal.",
          en: "Book and submit the reunification request at AIMA. Keep the receipt — family members will then receive a visa/AR depending on whether they are outside or inside Portugal.",
        },
        documents: ["passport", "ar_card", "receipt"],
        link: "https://aima.gov.pt",
      },
    ],
  },
};

export type GeneratedStep = {
  id: string;
  title: string;
  description: string;
  documents: string[];
  link?: string;
  deadline: Date | null;
};

export function generateRoadmap(
  profile: { journey: string; status: string; keyDate: Date | null },
  locale: Locale
): { journeyName: string; steps: GeneratedStep[] } | null {
  const journey = journeys[profile.journey];
  if (!journey) return null;

  const steps = journey.steps
    .filter((s) => !s.onlyIf?.status || s.onlyIf.status === profile.status)
    .map((s) => ({
      id: s.id,
      title: s.title[locale],
      description: s.description[locale],
      documents: s.documents ?? [],
      link: s.link,
      deadline:
        profile.keyDate && s.deadlineOffsetDays !== undefined
          ? new Date(
              profile.keyDate.getTime() + s.deadlineOffsetDays * 24 * 60 * 60 * 1000
            )
          : null,
    }));

  return { journeyName: journey.name[locale], steps };
}
