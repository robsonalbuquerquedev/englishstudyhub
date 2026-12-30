import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/daily-routine-food-clothing/daily-routine-outside-home";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Daily Routine Outside Home: lugares da rotina, trabalho e estudo, dias e horários, at, on e in, atividades e conversas. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "daily-places": "Lugares da rotina e a diferença entre go to e be at.",
    "work-and-study": "Trabalho, estudo, full-time, part-time e horários.",
    "days-and-times": "Dias da semana, partes do dia e hábitos semanais.",
    "prepositions-of-time": "At, on e in com horas, dias, meses e partes do dia.",
    "outside-activities": "Go + -ing, academia, compras, encontros e passeios.",
    "asking-about-routines": "Perguntas com do e does sobre a rotina de alguém.",
    "routine-in-conversation": "A semana, o tempo livre e como combinar um encontro.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("daily-routine-outside-home");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Daily Routine Outside Home",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear os lugares da rotina e diferenciar “go to” de “be at”.",
                "Falar do seu trabalho e dos seus estudos, com horários.",
                "Usar os dias da semana (com maiúscula) e as partes do dia.",
                "Escolher entre at, on e in nas expressões de tempo.",
                "Perguntar sobre a rotina de alguém e conversar sobre a semana e o tempo livre.",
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
                    label: "Food and Groceries",
                    href: "/basic/daily-routine-food-clothing/food-and-groceries",
                    description: "O próximo passo: vocabulário de comida, refeições e supermercado.",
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
                    Nesta unidade, você aprendeu a falar da rotina fora de casa: os lugares do dia a dia,
                    o trabalho e os estudos, os dias da semana e as partes do dia.
                </p>

                <p className="mt-4">
                    Também viu como usar at, on e in com o tempo, falar das atividades depois do trabalho e
                    perguntar sobre a rotina de outras pessoas, até juntar tudo em conversas reais.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue contar o seu dia, do trabalho ao tempo livre, e perguntar o mesmo a
                    alguém, você já consegue conversar sobre a rotina em inglês.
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
                        prompt: "Corrija: “I go to home.”",
                        answer: "I go home.",
                    },
                    {
                        prompt: "Corrija: “My job is very tired.”",
                        answer: "My job is very tiring.",
                    },
                    {
                        prompt: "Corrija: “I work on monday.”",
                        answer: "I work on Monday.",
                    },
                    {
                        prompt: "Complete: My class is ____ Thursday, ____ ten o’clock. (at, on ou in)",
                        answer: "on / at. “My class is on Thursday, at ten o’clock.”",
                    },
                    {
                        prompt: "Corrija: “I go to shopping on Saturdays.”",
                        answer: "I go shopping on Saturdays.",
                    },
                    {
                        prompt: "Corrija: “What time you start work?”",
                        answer: "What time do you start work?",
                    },
                    {
                        prompt: "Corrija: “I am busy in this week.”",
                        answer: "I’m busy this week.",
                    },
                    {
                        prompt: "Escreva quatro frases sobre a sua rotina fora de casa, com um horário, um dia da semana e uma atividade.",
                        answer: "Resposta pessoal. Um exemplo: “I work from nine to five. I go to the gym on Tuesdays. I usually meet friends on Saturdays.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}