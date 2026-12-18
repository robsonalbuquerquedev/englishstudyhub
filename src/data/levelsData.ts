import type { ModuleLevel } from "@/type/modulesType";

export type LevelInfo = {
    id: ModuleLevel;
    label: string;
    headline: string;
    intro: string;
    /** Classes Tailwind do selo de cor do nível */
    badge: string;
    /** Foco do nível, resumido do texto da página /niveis */
    focus: string[];
};

/** Fonte única dos textos e cores dos níveis, usada na home e em /modulos. */
export const levelsData: LevelInfo[] = [
    {
        id: "basico",
        label: "Básico",
        headline: "Comece do zero",
        intro:
            "A base de tudo: vocabulário essencial, estruturas simples e frases do dia a dia para você se comunicar desde cedo.",
        badge: "bg-green-100 text-green-700",
        focus: [
            "Vocabulário essencial",
            "Estruturas simples",
            "Apresentações pessoais",
            "Situações do cotidiano",
        ],
    },
    {
        id: "intermediario",
        label: "Intermediário",
        headline: "Ganhe fluência",
        intro:
            "Amplie o vocabulário, domine os tempos verbais e entenda textos e conversas com mais segurança.",
        badge: "bg-yellow-100 text-yellow-700",
        focus: [
            "Cultura e mídia",
            "Educação e esportes",
            "Experiências pessoais",
            "Gramática em contexto",
        ],
    },
    {
        id: "avancado",
        label: "Avançado",
        headline: "Refine o seu inglês",
        intro:
            "Expressões, nuances e estruturas mais complexas para falar e escrever com naturalidade.",
        badge: "bg-red-100 text-red-700",
        focus: [
            "Conversas complexas",
            "Situações profissionais",
            "Viagens e trabalho",
            "Nuances e tom",
        ],
    },
];