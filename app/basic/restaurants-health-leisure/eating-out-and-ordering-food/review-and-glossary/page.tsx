import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/restaurants-health-leisure/eating-out-and-ordering-food";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Eating Out and Ordering Food: vocabulário de restaurante, cardápio, pedidos, would like, pedidos especiais e pagamento. Com glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "restaurant-vocabulary": "Pessoas, mesa, partes da refeição e como pedir uma mesa.",
    "reading-a-menu": "Seções do cardápio, modos de preparo e perguntas sobre o prato.",
    "ordering-food-and-drinks": "O pedido completo: I’d like…, I’ll have… e That’s all.",
    "would-like-and-can-i-have": "Would like, Can I have…? e Would you like × Do you like.",
    "special-requests": "Restrições, alergias, without, on the side e instead of.",
    "paying-the-bill": "A conta, junta ou separada, gorjeta e como dividir.",
    "eating-out-in-conversation": "Sugestões, reclamações educadas e elogios.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("eating-out-and-ordering-food");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Eating Out and Ordering Food",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Conhecer o vocabulário de restaurante e pedir uma mesa.",
                "Ler um cardápio e perguntar o que tem em cada prato.",
                "Fazer o pedido com I’d like, I’ll have e Can I have…?",
                "Avisar sobre restrições e pedir mudanças no prato.",
                "Pedir a conta, falar da gorjeta e conversar à mesa.",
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
                    label: "Talking About Health and Feelings",
                    href: "/basic/restaurants-health-leisure/talking-about-health-and-feelings",
                    description: "O próximo passo: saúde, sintomas e como você está se sentindo.",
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
                    Nesta unidade, você aprendeu o vocabulário de restaurante, a ler um cardápio e a fazer
                    o pedido completo, de forma educada, com I&rsquo;d like, I&rsquo;ll have e Can I have…?
                </p>

                <p className="mt-4">
                    Também viu como avisar sobre alergias e restrições, pedir mudanças em um prato, pagar a
                    conta, falar da gorjeta e conversar à mesa, inclusive para reclamar com educação.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue pedir uma mesa, escolher um prato, avisar sobre uma restrição e pagar a
                    conta, você já consegue comer fora em inglês com tranquilidade.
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
                        prompt: "Corrija: “A table to two.”",
                        answer: "A table for two.",
                    },
                    {
                        prompt: "Corrija: “The account, please.”",
                        answer: "The check, please. (ou “The bill, please.”)",
                    },
                    {
                        prompt: "Corrija: “chicken grilled”",
                        answer: "grilled chicken",
                    },
                    {
                        prompt: "Corrija: “I want the chicken.”",
                        answer: "I’d like the chicken, please.",
                    },
                    {
                        prompt: "Corrija: “Do you like a coffee?” (para oferecer)",
                        answer: "Would you like a coffee?",
                    },
                    {
                        prompt: "Corrija: “I don’t can eat nuts.”",
                        answer: "I can’t eat nuts.",
                    },
                    {
                        prompt: "Corrija: “I invite you.” (para dizer que você paga)",
                        answer: "It’s on me. (ou “My treat.”)",
                    },
                    {
                        prompt: "Escreva uma pequena conversa entre você e o garçom com o pedido de um prato, uma bebida e a conta.",
                        answer: "Resposta pessoal. Um exemplo: “I’d like the pasta, please. And a glass of water.” / “Anything else?” / “That’s all. Can we have the check?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}