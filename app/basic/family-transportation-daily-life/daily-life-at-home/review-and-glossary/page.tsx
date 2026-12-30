import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Daily Life at Home: cômodos, Present Simple, tarefas domésticas, advérbios de frequência, rotinas e conversas. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "rooms-and-things": "Cômodos, móveis e objetos da casa, e There is / There are.",
    "daily-habits": "O Present Simple: afirmativa, negativa, perguntas e o -s.",
    "household-chores": "Tarefas domésticas e a diferença entre do e make.",
    "adverbs-of-frequency": "Always, usually, often, sometimes, rarely, never e How often…?",
    "morning-and-evening-routines": "A rotina da manhã e da noite, e in the morning / at night.",
    "sharing-tasks": "Dividir tarefas, fazer pedidos e combinar com colegas de casa.",
    "home-life-in-conversation": "Moradia, tarefas e rotina em conversas reais.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("daily-life-at-home");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Daily Life at Home",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear os cômodos e os objetos da casa e descrevê-los com There is e There are.",
                "Usar o Present Simple para falar de hábitos, com -s, don’t e doesn’t.",
                "Falar das tarefas domésticas, com do e make nos lugares certos.",
                "Dizer a frequência com always, usually, often, sometimes, rarely e never.",
                "Contar a rotina da manhã e da noite e dividir tarefas com quem mora com você.",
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
                    label: "Daily Routine Outside Home",
                    href: "/basic/daily-routine-food-clothing/daily-routine-outside-home",
                    description: "O próximo passo: a rotina fora de casa, no trabalho e nos estudos.",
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
                    Nesta unidade, você aprendeu o vocabulário da casa e o Present Simple, o tempo verbal
                    dos hábitos, com as formas afirmativa, negativa e interrogativa.
                </p>

                <p className="mt-4">
                    Também viu as tarefas domésticas, os advérbios de frequência, a rotina da manhã e da
                    noite e como dividir tarefas com quem mora com você, até juntar tudo em conversas
                    reais.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue descrever a sua casa e contar a sua rotina, você já consegue falar do
                    seu dia a dia em inglês.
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
                        prompt: "Corrija: “There have a sofa in the living room.”",
                        answer: "There is a sofa in the living room.",
                    },
                    {
                        prompt: "Corrija: “She work in a hospital.”",
                        answer: "She works in a hospital.",
                    },
                    {
                        prompt: "Corrija: “Does she works here?”",
                        answer: "Does she work here?",
                    },
                    {
                        prompt: "Corrija: “I do my bed every morning.”",
                        answer: "I make my bed every morning.",
                    },
                    {
                        prompt: "Corrija: “I go always to school.”",
                        answer: "I always go to school.",
                    },
                    {
                        prompt: "Corrija: “I take breakfast at seven.”",
                        answer: "I have breakfast at seven.",
                    },
                    {
                        prompt: "Como dizer “É a sua vez” em inglês?",
                        answer: "It’s your turn.",
                    },
                    {
                        prompt: "Escreva quatro frases sobre a sua rotina em casa, usando o Present Simple e um advérbio de frequência.",
                        answer: "Resposta pessoal. Um exemplo: “I wake up at six. I always have breakfast at home. I usually cook dinner. I never go to bed late.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}