import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/daily-routine-food-clothing/food-and-groceries";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Food and Groceries: comidas e bebidas, refeições, supermercado, contáveis e incontáveis, some, any, much, many e lista de compras. Com glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "food-and-drink": "Vocabulário de comidas e bebidas e como falar dos seus gostos.",
    "meals-of-the-day": "Breakfast, lunch, dinner, snack e hungry, thirsty e full.",
    "at-the-supermarket": "Onde achar, quanto custa e as embalagens.",
    "countable-and-uncountable": "Apples × rice, a/an, plural e a glass of water.",
    "some-any-much-many": "Some, any, much, many, a lot of, a few e a little.",
    "shopping-list": "We need…, We’re out of… e as quantidades.",
    "food-in-conversation": "Oferecer comida, elogiar, alergias e à mesa.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("food-and-groceries");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Food and Groceries",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear comidas e bebidas e dizer o que você gosta e não gosta.",
                "Falar das refeições do dia: have breakfast, for lunch, I’m hungry.",
                "Se virar no supermercado: onde achar, quanto custa e as embalagens.",
                "Diferenciar contáveis e incontáveis e usar some, any, much, many e a lot of.",
                "Fazer uma lista de compras e conversar sobre comida com educação.",
            ]}
            related={[
                {
                    label: "Todos os módulos",
                    href: "/modulos",
                    description: "Escolha o próximo módulo e continue evoluindo no seu ritmo.",
                },
                {
                    label: "Glossário completo",
                    href: "/glossario",
                    description: "Consulte o vocabulário de todos os tópicos em um só lugar.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Clothes and Shopping",
                    href: "/basic/daily-routine-food-clothing/clothes-and-shopping",
                    description: "O próximo passo: roupas, compras e escolhas do que vestir.",
                },
            ]}
        >
            {/* Resumo */}
            <section
                aria-labelledby="resumo-unidade"
                className="bg-blue-50 border border-blue-200 text-gray-700 rounded-xl shadow p-6 mb-10 leading-relaxed"
            >
                <h2 id="resumo-unidade" className="text-xl font-bold text-blue-800 mb-3">
                    Resumo da unidade
                </h2>

                <p>
                    Nesta unidade, você aprendeu o vocabulário de comidas e bebidas, as refeições do dia e
                    como se virar em um supermercado em inglês.
                </p>

                <p className="mt-4">
                    Também viu a diferença entre substantivos contáveis e incontáveis, as palavras de
                    quantidade (some, any, much, many) e como montar uma lista de compras e conversar sobre
                    comida.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue pedir algo no mercado, perguntar a quantidade e oferecer comida a um
                    convidado, você já se vira bem com o inglês da alimentação.
                </p>
            </section>

            {/* Revise aula por aula */}
            <section aria-labelledby="aula-por-aula" className="mb-10">
                <h2 id="aula-por-aula" className="text-2xl font-semibold text-blue-700 mb-3">
                    Revise aula por aula
                </h2>

                <p className="text-gray-700 mb-4">Ficou com dúvida em algum ponto? Volte direto à aula:</p>

                <ol className="space-y-3">
                    {lessons.map((lesson, index) => (
                        <li
                            key={lesson.slug}
                            className="rounded-xl border border-blue-100 bg-white p-4 shadow-sm"
                        >
                            <Link href={`${HUB}/${lesson.slug}`} className={linkClass}>
                                {index + 1}. {lesson.title}
                            </Link>
                            {LESSON_SUMMARIES[lesson.slug] && (
                                <p className="mt-1 text-sm text-gray-600">{LESSON_SUMMARIES[lesson.slug]}</p>
                            )}
                        </li>
                    ))}
                </ol>
            </section>

            {/* Glossário */}
            <GlossaryBox terms={glossary.terms} as="h2" title={`Glossary: ${glossary.title}`} />

            {/* Exercícios de revisão */}
            <LessonExercises
                title="Teste o que você aprendeu"
                intro="Tente responder sem olhar as aulas. Depois confira as respostas."
                items={[
                    {
                        prompt: "Corrija: “I eat a rice every day.”",
                        answer: "I eat rice every day.",
                    },
                    {
                        prompt: "Corrija: “I take lunch at noon.”",
                        answer: "I have lunch at noon.",
                    },
                    {
                        prompt: "Corrija: “Where is the eggs?”",
                        answer: "Where are the eggs?",
                    },
                    {
                        prompt: "Corrija: “How many milk do we need?”",
                        answer: "How much milk do we need?",
                    },
                    {
                        prompt: "Corrija: “I don’t have some butter.”",
                        answer: "I don’t have any butter.",
                    },
                    {
                        prompt: "Corrija: “We need buy bread.”",
                        answer: "We need to buy bread. (ou “We need a loaf of bread.”)",
                    },
                    {
                        prompt: "Corrija: “It smells well.”",
                        answer: "It smells good.",
                    },
                    {
                        prompt: "Escreva uma lista de compras de cinco itens e uma pergunta que você faria no supermercado para achar um deles.",
                        answer: "Resposta pessoal. Um exemplo: “a dozen eggs, a carton of milk, a loaf of bread, a bag of rice, some fruit.” / “Excuse me, where can I find rice?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}