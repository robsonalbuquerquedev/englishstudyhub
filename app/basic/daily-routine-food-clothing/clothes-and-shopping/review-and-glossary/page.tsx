import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/daily-routine-food-clothing/clothes-and-shopping";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Clothes and Shopping: roupas, cores e tamanhos, Present Continuous, compras em lojas, preços, escolha de roupas e conversas. Com glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "clothing-vocabulary": "Roupas, calçados, acessórios e os verbos wear, put on e try on.",
    "colors-sizes-styles": "Cores, tamanhos, estilos, materiais e too big, fits well.",
    "what-are-you-wearing": "O Present Continuous: I’m wearing…, What are you wearing?",
    "shopping-for-clothes": "Procurar, experimentar, pedir outro tamanho e decidir.",
    "prices-and-sizes": "How much is/are…?, números, descontos e tamanhos.",
    "choosing-what-to-wear": "Should, clima, dress code e opiniões: suits you, goes with.",
    "shopping-in-conversation": "Hábitos, preferências, compras online e devoluções.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("clothes-and-shopping");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Clothes and Shopping",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear roupas, calçados e acessórios, e usar a pair of, wear e put on.",
                "Descrever uma roupa: cor, tamanho, estilo e material, com o adjetivo antes do substantivo.",
                "Dizer o que alguém está vestindo, com o Present Continuous.",
                "Comprar roupas: procurar, experimentar, perguntar preço e tamanho.",
                "Escolher o que vestir, dar opinião e conversar sobre compras.",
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
                // Aparece automaticamente quando o módulo for publicado.
                {
                    label: "Eating Out and Ordering Food",
                    href: "/basic/restaurants-health-leisure/eating-out-and-ordering-food",
                    description: "O próximo passo: restaurantes, cardápios e como pedir comida.",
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
                    Nesta unidade, você aprendeu o vocabulário de roupas, as cores, os tamanhos e os
                    estilos, e o Present Continuous para dizer o que alguém está vestindo.
                </p>

                <p className="mt-4">
                    Também viu como comprar roupas em uma loja, perguntar preços e tamanhos, escolher o que
                    vestir e conversar sobre compras na loja e pela internet.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue descrever uma roupa, perguntar o preço e pedir outro tamanho, você já
                    consegue fazer compras em inglês.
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
                        prompt: "Corrija: “I need a jeans.”",
                        answer: "I need a pair of jeans.",
                    },
                    {
                        prompt: "Corrija: “a shirt blue”",
                        answer: "a blue shirt",
                    },
                    {
                        prompt: "Corrija: “It’s too much big.”",
                        answer: "It’s too big.",
                    },
                    {
                        prompt: "Corrija: “I wearing a jacket.”",
                        answer: "I’m wearing a jacket.",
                    },
                    {
                        prompt: "Corrija: “Can I try on it?”",
                        answer: "Can I try it on?",
                    },
                    {
                        prompt: "Corrija: “How much are this jeans?”",
                        answer: "How much are these jeans?",
                    },
                    {
                        prompt: "Corrija: “The shoes combine with the dress.”",
                        answer: "The shoes match the dress. (ou “go with the dress”)",
                    },
                    {
                        prompt: "Escreva uma pequena conversa de quatro falas em que você procura uma roupa, pergunta o preço e o tamanho e decide levar.",
                        answer: "Resposta pessoal. Um exemplo: “I’m looking for a jacket.” / “What size do you wear?” / “Medium. How much is it?” / “Sixty dollars.” / “I’ll take it.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}