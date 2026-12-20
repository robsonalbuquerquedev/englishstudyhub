import { ModuleItem } from "@/type/modulesType";
import { moduleContents } from "./moduleTopics";

/**
 * Atenção: `description` (e, quando houver, `lessonsCount` e `duration`) precisam existir no tipo
 * ModuleItem em src/type/modulesType.ts, como campos opcionais.
 *
 * As descrições abaixo foram escritas só a partir dos títulos dos módulos.
 * Revise e enriqueça com o que cada módulo realmente ensina.
 */
const baseModules: ModuleItem[] = [
    {
        title: "Personal Information & Introductions",
        link: "/basic/personal-information-introductions",
        level: "basico",
        icon: "user",
        description:
            "Aprenda a se apresentar, cumprimentar pessoas e falar sobre informações pessoais, como país e nacionalidade.",
    },
    {
        title: "Family, Transportation & Daily Life",
        link: "/basic/family-transportation-daily-life",
        level: "basico",
        icon: "users",
        description:
            "Vocabulário e frases sobre família, meios de transporte e situações do dia a dia.",
    },
    {
        title: "Daily Routine, Food & Clothing",
        link: "/basic/daily-routine-food-clothing",
        level: "basico",
        icon: "clock",
        description:
            "Fale sobre a sua rotina, os alimentos e as roupas, com vocabulário e estruturas do cotidiano.",
    },
    {
        title: "Restaurants, Health & Leisure",
        link: "/basic/restaurants-health-leisure",
        level: "basico",
        icon: "utensils",
        description: "Vocabulário e situações de restaurantes, saúde e lazer.",
    },
    {
        title: "Adjectives & Travel Experiences",
        link: "/basic/adjectives-travel-experiences",
        level: "basico",
        icon: "plane",
        description:
            "Use adjetivos para descrever pessoas, lugares e coisas, e fale sobre experiências de viagem.",
    },
    {
        title: "Conditionals & Media Language",
        link: "/intermediate/conditionals-media-language",
        level: "intermediario",
        icon: "newspaper",
        description: "Aprenda as estruturas condicionais e a linguagem usada na mídia.",
    },
    {
        title: "Countries, Culture & Advanced Grammar",
        link: "/intermediate/countries-culture-advanced-grammar",
        level: "intermediario",
        icon: "globe",
        description:
            "Países e culturas do mundo, junto com estruturas gramaticais mais avançadas.",
    },
    {
        title: "Sports, Education & Academic Life",
        link: "/intermediate/sports-education-academic-life",
        level: "intermediario",
        icon: "trophy",
        description: "Vocabulário e expressões sobre esportes, educação e vida acadêmica.",
    },
    {
        title: "Movies, Stories & Life Experiences",
        link: "/intermediate/movies-stories-life-experiences",
        level: "intermediario",
        icon: "film",
        description:
            "Fale sobre filmes, conte histórias e compartilhe experiências de vida em inglês.",
    },
    {
        title: "Causative Form, Tag Questions & Indirect Speech",
        link: "/advanced/causative-tag-questions-indirect-speech",
        level: "avancado",
        icon: "messageSquare",
        description: "Domine a voz causativa, as tag questions e o discurso indireto.",
    },
    {
        title: "Workplace English & Modal Verbs",
        link: "/advanced/workplace-english-modal-verbs",
        level: "avancado",
        icon: "cloudSun",
        description: "O inglês do ambiente de trabalho e o uso dos verbos modais.",
    },
    {
        title: "Future Tenses, Modals & Past Review",
        link: "/advanced/future-tenses-modals-past-review",
        level: "avancado",
        icon: "calendar",
        description:
            "Revise os tempos do futuro, os verbos modais e os tempos do passado.",
    },
    {
        title: "Weather, Sports & Personal Skills",
        link: "/advanced/weather-sports-personal-skills",
        level: "avancado",
        icon: "cloudSun",
        description: "Fale sobre o clima, os esportes e as suas habilidades pessoais.",
    },
    {
        title: "Real-Life Conversations & Situations",
        link: "/advanced/real-life-conversations-situations",
        level: "avancado",
        icon: "messageCircle",
        description: "Pratique conversas e situações reais em inglês.",
    },
    {
        title: "English for Travel, Work & Daily Use",
        link: "/advanced/english-for-travel-work-daily-use",
        level: "avancado",
        icon: "compass",
        description: "Inglês para viajar, trabalhar e usar no dia a dia.",
    },
];

/**
 * Quando o módulo já tem conteúdo detalhado em moduleTopics.ts, o card usa o subtítulo
 * escrito para a página do módulo e a contagem real de tópicos.
 * Os demais continuam com a descrição escrita acima.
 */
export const modulesData: ModuleItem[] = baseModules.map((item) => {
    const content = moduleContents.find((c) => c.link === item.link);
    return content
        ? { ...item, description: content.subtitle, lessonsCount: content.topics.length }
        : item;
});