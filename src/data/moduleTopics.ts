/**
 * Conteúdo das páginas de módulo (o que aparece em /basic/<módulo>, /intermediate/... e /advanced/...).
 * Fonte única: usada pela página do módulo e pelos cards da home e de /modulos.
 *
 * Para adicionar um módulo novo: inclua um item aqui (o `link` deve ser igual ao de modulesData).
 */

export type ContentIconName =
    | "BookOpen"
    | "UserCircle"
    | "Users"
    | "Navigation"
    | "Clock"
    | "Home"
    | "Calendar"
    | "Utensils"
    | "ShoppingBag"
    | "UtensilsCrossed"
    | "HeartPulse"
    | "PartyPopper"
    | "Landmark"
    | "Luggage"
    | "Sparkles"
    | "Music"
    | "Tv"
    | "DollarSign"
    | "CalendarDays"
    | "Camera"
    | "Mountain"
    | "Cross"
    | "GraduationCap"
    | "Clapperboard"
    | "History"
    | "Film"
    | "Wrench"
    | "HelpCircle"
    | "ClipboardList"
    | "Briefcase"
    | "Brain"
    | "ShieldCheck"
    | "CalendarClock"
    | "FileClock"
    | "CloudSun"
    | "Dumbbell"
    | "LampDesk"
    | "MessageCircle"
    | "PhoneCall"
    | "Plane";

export type ModuleTopic = {
    id: number;
    title: string;
    description: string;
    icon: ContentIconName;
    /** Classe Tailwind completa da cor do ícone, ex.: "text-blue-600" */
    color: string;
    link: string;
};

export type ModuleContent = {
    /** Igual ao `link` do módulo em modulesData */
    link: string;
    title: string;
    subtitle: string;
    description: string;
    topics: ModuleTopic[];
};

export const moduleContents: ModuleContent[] = [
    {
        link: "/basic/personal-information-introductions",
        title: "Personal Information and Introductions",
        subtitle: "Comunicando quem você é e onde você está.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para se apresentar, interagir com novas pessoas e comunicar informações básicas sobre localização e situações do dia a dia com clareza e confiança.",
        topics: [
            {
                id: 1,
                title: "Introducing Yourself in English",
                description:
                    "Aprenda como se apresentar com confiança em inglês, incluindo cumprimentos, informações pessoais básicas e expressões de cortesia usadas em conversas do dia a dia.",
                icon: "UserCircle",
                color: "text-blue-600",
                link: "/basic/personal-information-introductions/introducing-yourself",
            },
            {
                id: 2,
                title: "Starting Conversations and Making Friends",
                description:
                    "Descubra maneiras simples e naturais de iniciar conversas, fazer perguntas básicas e construir interações amigáveis ao conhecer novas pessoas em inglês.",
                icon: "Users",
                color: "text-green-600",
                link: "/basic/personal-information-introductions/starting-conversations",
            },
            {
                id: 3,
                title: "Asking for and Giving Directions",
                description:
                    "Entenda como pedir informações e explicar locais usando expressões claras em inglês, preposições de lugar e frases comuns usadas em situações do dia a dia.",
                icon: "Navigation",
                color: "text-amber-600",
                link: "/basic/personal-information-introductions/asking-for-directions",
            },
        ],
    },
    {
        link: "/basic/family-transportation-daily-life",
        title: "Family, Transportation and Daily Life",
        subtitle: "Falando sobre sua rotina, sua família e seus deslocamentos.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para falar sobre transporte no dia a dia, apresentar membros da sua família e descrever sua rotina em casa com clareza e naturalidade.",
        topics: [
            {
                id: 1,
                title: "Getting Around the City",
                description:
                    "Aprenda a falar sobre transporte público, horários e deslocamento no dia a dia.",
                icon: "Clock",
                color: "text-blue-600",
                link: "/basic/family-transportation-daily-life/getting-around-the-city",
            },
            {
                id: 2,
                title: "Talking About Your Family",
                description:
                    "Descubra como apresentar parentes e falar sobre relações familiares em inglês.",
                icon: "Users",
                color: "text-green-600",
                link: "/basic/family-transportation-daily-life/talking-about-your-family",
            },
            {
                id: 3,
                title: "Daily Life at Home",
                description:
                    "Vocabulário e expressões para falar sobre rotina, tarefas e hábitos em casa.",
                icon: "Home",
                color: "text-amber-600",
                link: "/basic/family-transportation-daily-life/daily-life-at-home",
            },
        ],
    },
    {
        link: "/basic/daily-routine-food-clothing",
        title: "Daily Routine, Food and Clothing",
        subtitle: "Falando sobre hábitos, alimentação e o que vestir.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para falar sobre sua rotina diária, alimentação e roupas, usando situações comuns do dia a dia com clareza e naturalidade.",
        topics: [
            {
                id: 1,
                title: "Daily Routine Outside Home",
                description:
                    "Aprenda a falar sobre sua rotina diária em estudos, trabalho e atividades fora de casa.",
                icon: "Calendar",
                color: "text-blue-600",
                link: "/basic/daily-routine-food-clothing/daily-routine-outside-home",
            },
            {
                id: 2,
                title: "Food and Groceries",
                description:
                    "Vocabulário essencial para falar sobre alimentação, refeições e compras de supermercado.",
                icon: "Utensils",
                color: "text-green-600",
                link: "/basic/daily-routine-food-clothing/food-and-groceries",
            },
            {
                id: 3,
                title: "Clothes and Shopping",
                description:
                    "Descubra como falar sobre roupas, compras e escolhas do que vestir no dia a dia.",
                icon: "ShoppingBag",
                color: "text-amber-600",
                link: "/basic/daily-routine-food-clothing/clothes-and-shopping",
            },
        ],
    },
    {
        link: "/basic/restaurants-health-leisure",
        title: "Restaurants, Health and Leisure",
        subtitle: "Comendo fora, cuidando da saúde e aproveitando a cidade.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para pedir comida, falar sobre saúde e descrever atividades de lazer em situações comuns do dia a dia com clareza e naturalidade.",
        topics: [
            {
                id: 1,
                title: "Eating Out and Ordering Food",
                description:
                    "Aprenda a pedir comida e bebidas em restaurantes e cafés usando expressões comuns.",
                icon: "UtensilsCrossed",
                color: "text-red-600",
                link: "/basic/restaurants-health-leisure/eating-out-and-ordering-food",
            },
            {
                id: 2,
                title: "Talking About Health and Feelings",
                description:
                    "Descubra como falar sobre sintomas, saúde e como você está se sentindo no dia a dia.",
                icon: "HeartPulse",
                color: "text-green-600",
                link: "/basic/restaurants-health-leisure/talking-about-health-and-feelings",
            },
            {
                id: 3,
                title: "Leisure and Fun in the City",
                description:
                    "Aprenda a falar sobre lazer, passeios e atividades para se divertir na cidade.",
                icon: "PartyPopper",
                color: "text-amber-600",
                link: "/basic/restaurants-health-leisure/leisure-and-fun-in-the-city",
            },
        ],
    },
    {
        link: "/basic/adjectives-travel-experiences",
        title: "Adjectives, Travel and Experiences",
        subtitle: "Descrevendo lugares, viagens e o que você viveu.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para descrever cidades, falar sobre viagens e revisar experiências usando adjetivos e linguagem comum do dia a dia com clareza e confiança.",
        topics: [
            {
                id: 1,
                title: "Describing Cities and Places",
                description:
                    "Aprenda a usar adjetivos para descrever cidades, lugares e suas características.",
                icon: "Landmark",
                color: "text-blue-600",
                link: "/basic/adjectives-travel-experiences/describing-cities-and-places",
            },
            {
                id: 2,
                title: "Planning a Trip and Traveling",
                description:
                    "Vocabulário essencial para falar sobre viagens, planejamento, mala e deslocamentos.",
                icon: "Luggage",
                color: "text-green-600",
                link: "/basic/adjectives-travel-experiences/planning-a-trip-and-traveling",
            },
            {
                id: 3,
                title: "Reviewing Experiences and Progress",
                description:
                    "Revisão geral do que foi aprendido, falando sobre experiências e progresso em inglês.",
                icon: "Sparkles",
                color: "text-amber-600",
                link: "/basic/adjectives-travel-experiences/reviewing-experiences-and-progress",
            },
        ],
    },
    // ───────────── Intermediário ─────────────
    {
        link: "/intermediate/conditionals-media-language",
        title: "Conditionals and Media Language",
        subtitle: "Falando sobre possibilidades, hipóteses e arrependimentos.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para falar sobre possibilidades reais, imaginar situações irreais e refletir sobre o passado usando estruturas condicionais em contextos de mídia e conversação.",
        topics: [
            {
                id: 1,
                title: "Talking About Real Possibilities",
                description:
                    "Aprenda a falar sobre situações reais e prováveis usando Zero and First Conditional em contextos de mídia.",
                icon: "Music",
                color: "text-blue-600",
                link: "/intermediate/conditionals-media-language/real-possibilities",
            },
            {
                id: 2,
                title: "Imagining Unreal Situations",
                description:
                    "Descubra como expressar situações hipotéticas e imaginárias usando Second Conditional com would e could.",
                icon: "Tv",
                color: "text-green-600",
                link: "/intermediate/conditionals-media-language/unreal-situations",
            },
            {
                id: 3,
                title: "Talking About Past Regrets",
                description:
                    "Aprenda a falar sobre arrependimentos e situações passadas imaginadas usando Third Conditional.",
                icon: "HeartPulse",
                color: "text-rose-600",
                link: "/intermediate/conditionals-media-language/past-regrets",
            },
        ],
    },
    {
        // ATENÇÃO: os links dos tópicos usam "countries-culture-grammar", e o módulo usa
        // "countries-culture-advanced-grammar". Confirme qual é o nome real da pasta.
        link: "/intermediate/countries-culture-advanced-grammar",
        title: "Countries, Culture and Grammar",
        subtitle: "Falando sobre cultura, viagens e situações mais complexas.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para lidar com dinheiro e segurança, falar sobre cultura e feriados, e descrever viagens e planos futuros usando estruturas gramaticais mais avançadas com clareza e naturalidade.",
        topics: [
            {
                id: 1,
                title: "Money, Safety and Everyday Problems",
                description:
                    "Aprenda a falar sobre dinheiro, segurança e problemas comuns do dia a dia com mais confiança.",
                icon: "DollarSign",
                color: "text-green-600",
                link: "/intermediate/countries-culture-grammar/money-safety-and-problems",
            },
            {
                id: 2,
                title: "Culture, Holidays and Contrasts",
                description:
                    "Descubra como falar sobre feriados, cultura e contrastes usando conectores como although, but e however.",
                icon: "CalendarDays",
                color: "text-red-600",
                link: "/intermediate/countries-culture-grammar/culture-and-holidays",
            },
            {
                id: 3,
                title: "Travel, Places and Future Plans",
                description:
                    "Aprenda a descrever lugares, fazer previsões e falar sobre viagens usando relative clauses e going to.",
                icon: "Camera",
                color: "text-blue-600",
                link: "/intermediate/countries-culture-grammar/travel-and-places",
            },
        ],
    },
    {
        link: "/intermediate/sports-education-academic-life",
        title: "Life Experiences, Sports and Academic English",
        subtitle: "Falando sobre experiências, eventos e vida acadêmica.",
        description:
            "Este módulo ajuda você a desenvolver habilidades essenciais em inglês para falar sobre experiências de vida, acontecimentos importantes e situações acadêmicas, usando tempos verbais do passado e do presente com clareza e confiança.",
        topics: [
            {
                id: 1,
                title: "Talking About Life Experiences",
                description:
                    "Aprenda a falar sobre experiências de vida usando o Present Perfect em contextos do dia a dia.",
                icon: "Mountain",
                color: "text-blue-600",
                link: "/intermediate/sports-education-academic-life/life-experiences",
            },
            {
                id: 2,
                title: "Important Life Events",
                description:
                    "Descubra como falar sobre acontecimentos importantes usando Past Simple e Past Continuous.",
                icon: "Cross",
                color: "text-red-600",
                link: "/intermediate/sports-education-academic-life/important-life-events",
            },
            {
                id: 3,
                title: "Academic and Professional Presentations",
                description:
                    "Aprenda vocabulário acadêmico e pratique estruturas verbais ao falar sobre estudos e apresentações.",
                icon: "GraduationCap",
                color: "text-amber-600",
                link: "/intermediate/sports-education-academic-life/academic-presentations",
            },
        ],
    },
    {
        link: "/intermediate/movies-stories-life-experiences",
        title: "Movies, Stories and Life Experiences",
        subtitle: "Falando sobre histórias, experiências e mudanças ao longo da vida",
        description:
            "Neste módulo intermediário, você vai desenvolver sua habilidade de contar histórias, falar sobre experiências passadas e descrever hábitos e mudanças ao longo da vida, usando contextos reais como filmes, memórias e situações do cotidiano.",
        topics: [
            {
                id: 1,
                title: "Let’s Go to the Movies",
                description:
                    "Vocabulário essencial sobre filmes, gêneros cinematográficos e pessoas envolvidas no mundo do cinema, usando exemplos do dia a dia.",
                icon: "Clapperboard",
                color: "text-purple-600",
                link: "/intermediate/movies-stories-life-experiences/lets-go-to-the-movies",
            },
            {
                id: 2,
                title: "I’d Never Done That Before",
                description:
                    "Aprenda a usar Past Perfect e Simple Past para falar sobre experiências passadas e acontecimentos anteriores a outros eventos.",
                icon: "History",
                color: "text-blue-600",
                link: "/intermediate/movies-stories-life-experiences/id-never-done-that-before",
            },
            {
                id: 3,
                title: "I Used To",
                description:
                    "Entenda como falar sobre hábitos antigos, mudanças ao longo da vida e adaptação usando used to e get used to.",
                icon: "Film",
                color: "text-green-600",
                link: "/intermediate/movies-stories-life-experiences/i-used-to",
            },
        ],
    },

    // ───────────── Avançado ─────────────
    {
        link: "/advanced/causative-tag-questions-indirect-speech",
        title: "Causative, Tag Questions and Indirect Speech",
        subtitle: "Comunicando ações, confirmando informações e falando com mais naturalidade",
        description:
            "Neste módulo avançado, você vai aprender a expressar ações feitas por terceiros, confirmar informações e fazer perguntas indiretas com mais educação, precisão e fluidez em inglês, como em situações reais do cotidiano.",
        topics: [
            {
                id: 1,
                title: "We Need to Have It Fixed",
                description:
                    "Aprenda a usar causative structures para falar sobre serviços realizados por outras pessoas em situações reais do dia a dia.",
                icon: "Wrench",
                color: "text-blue-600",
                link: "/advanced/causative-tag-questions-indirect-speech/we-need-to-have-it-fixed",
            },
            {
                id: 2,
                title: "Checking and Asking for Information",
                description:
                    "Domine Tag Questions e Indirect Questions para confirmar informações e fazer perguntas de forma educada e natural.",
                icon: "HelpCircle",
                color: "text-green-600",
                link: "/advanced/causative-tag-questions-indirect-speech/checking-and-asking-for-information",
            },
            {
                id: 3,
                title: "Review",
                description:
                    "Revisão completa das causatives, tag questions e indirect questions, reforçando o uso em contextos reais.",
                icon: "ClipboardList",
                color: "text-amber-600",
                link: "/advanced/causative-tag-questions-indirect-speech/review",
            },
        ],
    },
    {
        link: "/advanced/workplace-english-modal-verbs",
        title: "Workplace English and Modal Verbs",
        subtitle: "Falando sobre carreira, habilidades e regras no ambiente profissional",
        description:
            "Neste módulo avançado, você vai desenvolver o inglês necessário para o ambiente de trabalho, aprendendo a falar sobre carreira, habilidades ao longo do tempo e regras profissionais usando modal verbs de forma clara e natural.",
        topics: [
            {
                id: 1,
                title: "Thinking About the Next Step",
                description:
                    "Vocabulário essencial para entrevistas de emprego, carreira profissional e situações do ambiente corporativo.",
                icon: "Briefcase",
                color: "text-blue-600",
                link: "/advanced/workplace-english-modal-verbs/thinking-about-the-next-step",
            },
            {
                id: 2,
                title: "Past, Present and Future Abilities",
                description:
                    "Aprenda a usar can, could e outras expressões para falar sobre habilidades no passado, presente e futuro.",
                icon: "Brain",
                color: "text-green-600",
                link: "/advanced/workplace-english-modal-verbs/past-present-future-abilities",
            },
            {
                id: 3,
                title: "Rules? Why Do We Need Them?",
                description:
                    "Uso de must, should e have to para falar sobre regras, obrigações, responsabilidades e conselhos no trabalho.",
                icon: "ShieldCheck",
                color: "text-amber-600",
                link: "/advanced/workplace-english-modal-verbs/rules-why-do-we-need-them",
            },
        ],
    },
    {
        link: "/advanced/future-tenses-modals-past-review",
        title: "Future, Modals and Past Review",
        subtitle: "Falando sobre planos, regras e acontecimentos passados",
        description:
            "Neste módulo avançado, você vai aprender a expressar planos futuros, usar verbos modais para falar de regras e possibilidades, e narrar eventos passados com mais precisão e fluidez.",
        topics: [
            {
                id: 1,
                title: "Making Future Plans",
                description:
                    "Aprenda a falar sobre planos e previsões usando going to e will em situações do dia a dia.",
                icon: "CalendarClock",
                color: "text-blue-600",
                link: "/advanced/future-tenses-modals-past-review/making-future-plans",
            },
            {
                id: 2,
                title: "You Must Study Hard!",
                description:
                    "Uso de verbos modais para expressar obrigação, permissão e possibilidade de forma clara e natural.",
                icon: "Brain",
                color: "text-green-600",
                link: "/advanced/future-tenses-modals-past-review/you-must-study-hard",
            },
            {
                id: 3,
                title: "When Something Happened…",
                description:
                    "Compare Past Simple e Past Continuous para narrar acontecimentos e descrever ações em andamento no passado.",
                icon: "FileClock",
                color: "text-amber-600",
                link: "/advanced/future-tenses-modals-past-review/when-something-happened",
            },
        ],
    },
    {
        // ATENÇÃO: o módulo está em /advanced, mas os links dos tópicos estão em /intermediate,
        // e o conteúdo (Present Simple/Continuous, can, may) parece de nível básico/intermediário.
        // Confirme o nível e a pasta corretos.
        link: "/advanced/weather-sports-personal-skills",
        title: "Weather, Sports and Personal Skills",
        subtitle: "Falando sobre clima, habilidades e permissões",
        description:
            "Neste módulo avançado, você aprende a falar sobre o clima e a rotina, expressar habilidades e preferências, e pedir permissão de forma educada e natural em inglês.",
        topics: [
            {
                id: 1,
                title: "What's the Weather Like There?",
                description:
                    "Fale sobre clima, estações do ano e rotina usando Present Simple e Present Continuous.",
                icon: "CloudSun",
                color: "text-blue-600",
                link: "/intermediate/weather-sports-personal-skills/whats-the-weather-like-there",
            },
            {
                id: 2,
                title: "You Can Do It!",
                description:
                    "Expresse habilidades, gostos e preferências usando o modal can em contextos de esporte e lazer.",
                icon: "Dumbbell",
                color: "text-green-600",
                link: "/intermediate/weather-sports-personal-skills/you-can-do-it",
            },
            {
                id: 3,
                title: "May I Borrow a Lamp?",
                description:
                    "Aprenda a pedir permissão com may, falar sobre objetos da casa e usar possessive pronouns.",
                icon: "LampDesk",
                color: "text-amber-600",
                link: "/intermediate/weather-sports-personal-skills/may-i-borrow-a-lamp",
            },
        ],
    },
    {
        link: "/advanced/real-life-conversations-situations",
        title: "Real-Life Conversations and Situations",
        subtitle: "Usando o inglês no mundo real",
        description:
            "Neste módulo avançado, você coloca todo o inglês aprendido em prática, lidando com situações reais, conversas espontâneas e interações do cotidiano com mais confiança e naturalidade.",
        topics: [
            {
                id: 1,
                title: "Handling Everyday Conversations",
                description:
                    "Pratique diálogos do dia a dia em contextos reais, como pedidos, reclamações e pequenas conversas.",
                icon: "MessageCircle",
                color: "text-blue-600",
                link: "/advanced/real-life-conversations-situations/handling-everyday-conversations",
            },
            {
                id: 2,
                title: "Solving Problems and Making Requests",
                description:
                    "Aprenda a resolver problemas, pedir ajuda e negociar soluções usando linguagem educada e clara.",
                icon: "PhoneCall",
                color: "text-green-600",
                link: "/advanced/real-life-conversations-situations/solving-problems-and-making-requests",
            },
            {
                id: 3,
                title: "Expressing Opinions and Interacting Naturally",
                description:
                    "Expresse opiniões, concorde ou discorde e interaja com mais fluidez em conversas reais.",
                icon: "Users",
                color: "text-amber-600",
                link: "/advanced/real-life-conversations-situations/expressing-opinions-and-interacting-naturally",
            },
        ],
    },
    {
        link: "/advanced/english-for-travel-work-daily-use",
        title: "English for Travel, Work and Daily Use",
        subtitle: "Inglês funcional para a vida real",
        description:
            "Este módulo avançado consolida o inglês necessário para viajar, trabalhar e lidar com situações do cotidiano, ajudando você a se comunicar com clareza, autonomia e confiança em contextos reais.",
        topics: [
            {
                id: 1,
                title: "English for Travel Situations",
                description:
                    "Use o inglês com segurança em aeroportos, hotéis, restaurantes e situações comuns de viagem.",
                icon: "Plane",
                color: "text-blue-600",
                link: "/advanced/english-for-travel-work-daily-use/english-for-travel-situations",
            },
            {
                id: 2,
                title: "English for the Workplace",
                description:
                    "Comunicação prática no trabalho: reuniões, e-mails simples, pedidos, problemas e soluções.",
                icon: "Briefcase",
                color: "text-green-600",
                link: "/advanced/english-for-travel-work-daily-use/english-for-the-workplace",
            },
            {
                id: 3,
                title: "English for Everyday Life",
                description:
                    "Resolva situações do dia a dia usando inglês natural: serviços, compras, conversas rápidas e decisões.",
                icon: "Home",
                color: "text-amber-600",
                link: "/advanced/english-for-travel-work-daily-use/english-for-everyday-life",
            },
        ],
    },
];

/** Falha de propósito no build se o módulo não existir, em vez de publicar uma página vazia. */
export function getModuleContent(link: string): ModuleContent {
    const content = moduleContents.find((c) => c.link === link);
    if (!content) {
        throw new Error(`Conteúdo do módulo "${link}" não encontrado em src/data/moduleTopics.ts.`);
    }
    return content;
}