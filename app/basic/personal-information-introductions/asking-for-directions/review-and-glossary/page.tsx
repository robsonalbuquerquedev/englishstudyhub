import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Asking for and Giving Directions: pedir informações, entender instruções, preposições de lugar e dar direções. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "asking-for-directions-politely": "Excuse me, onde fica…? e como agradecer.",
    "common-direction-questions": "Where is…?, Is there…? e How far is it?.",
    "understanding-location-instructions": "Go straight, turn left, on your right e como confirmar.",
    "prepositions-of-place": "Next to, between, in front of, across from, in, on e at.",
    "places-around-the-city": "Lugares da cidade, There is e There are.",
    "giving-simple-directions": "Dar direções em passos: first, then, after that, finally.",
    "talking-about-distance-and-routes": "On foot, by bus, It takes… e distâncias.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("asking-for-directions");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Asking for and Giving Directions",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Pedir informações com educação, começando com “Excuse me”.",
                "Perguntar onde fica um lugar, como chegar, se é longe e se existe algo por perto.",
                "Entender instruções como go straight, turn left e on your right, e confirmar o que ouviu.",
                "Usar preposições de lugar e o vocabulário de lugares da cidade.",
                "Dar direções simples e falar de distância e transporte.",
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
                    label: "Getting Around the City",
                    href: "/basic/family-transportation-daily-life/getting-around-the-city",
                    description: "O próximo passo: transporte público e deslocamento no dia a dia.",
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
                    Nesta unidade, você aprendeu a pedir informações em inglês com educação, entender a
                    resposta e confirmar o que ouviu. Também viu as preposições de lugar e o vocabulário
                    dos principais lugares de uma cidade.
                </p>

                <p className="mt-4">
                    Por fim, você aprendeu a dar direções simples, passo a passo, e a falar de distância,
                    tempo e meios de transporte.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue perguntar o caminho, entender a resposta e ajudar alguém a chegar a
                    um lugar, você já pode se virar sozinho em uma cidade de língua inglesa.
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
                        prompt: "Como pedir educadamente a alguém que diga onde fica a estação?",
                        answer: "Por exemplo: “Excuse me, could you tell me where the station is?”",
                    },
                    {
                        prompt: "Corrija: “There has a bank near here?”",
                        answer: "Is there a bank near here?",
                    },
                    {
                        prompt: "Corrija: “Turn to left.”",
                        answer: "Turn left.",
                    },
                    {
                        prompt: "Complete: The café is ____ the bank and the bookstore. (entre)",
                        answer: "between.",
                    },
                    {
                        prompt: "Corrija: “The bank is in the street Green.”",
                        answer: "The bank is on Green Street.",
                    },
                    {
                        prompt: "Ordene com first, then e finally: “turn left” / “go straight” / “the station is on your right”.",
                        answer: "First, go straight. Then, turn left. Finally, the station is on your right.",
                    },
                    {
                        prompt: "Corrija: “It’s five minutes by foot.”",
                        answer: "It’s five minutes on foot.",
                    },
                    {
                        prompt: "Escreva uma mini conversa de quatro falas em que você pede o caminho para um lugar e agradece.",
                        answer: "Resposta pessoal. Um exemplo: “Excuse me, where is the bank?” / “It’s next to the park.” / “How far is it?” / “It’s five minutes on foot.” Thank you!",
                    },
                ]}
            />
        </LessonLayout>
    );
}