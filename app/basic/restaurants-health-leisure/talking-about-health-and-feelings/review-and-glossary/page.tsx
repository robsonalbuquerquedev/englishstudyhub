import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/restaurants-health-leisure/talking-about-health-and-feelings";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Talking About Health and Feelings: partes do corpo, sintomas, sentimentos, consulta e farmácia, conselhos com should e hábitos saudáveis. Com glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "parts-of-the-body": "Partes do corpo, plurais irregulares e My head hurts.",
    "symptoms-and-illnesses": "Dores, sintomas, I have… e I feel….",
    "how-are-you-feeling": "Sentimentos, What’s wrong? e bored × boring.",
    "doctor-and-pharmacy": "Marcar consulta, falar com o médico e usar a farmácia.",
    "health-advice": "Should e shouldn’t para dar conselhos.",
    "healthy-habits": "Exercício, alimentação, sono e How often…?",
    "health-in-conversation": "Avisar que está doente, empatia e desejar melhoras.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("talking-about-health-and-feelings");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Talking About Health and Feelings",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear as partes do corpo e dizer o que dói, com o possessivo.",
                "Descrever sintomas com I have… e sensações com I feel….",
                "Falar de sentimentos e mostrar empatia.",
                "Marcar uma consulta e pedir ajuda em uma farmácia.",
                "Dar conselhos com should e falar de hábitos saudáveis.",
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
                    label: "Leisure and Fun in the City",
                    href: "/basic/restaurants-health-leisure/leisure-and-fun-in-the-city",
                    description: "O próximo passo: lazer, passeios e atividades na cidade.",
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
                    Nesta unidade, você aprendeu o nome das partes do corpo, a descrever sintomas e doenças
                    comuns e a falar de sentimentos, com frases de empatia.
                </p>

                <p className="mt-4">
                    Também viu como marcar uma consulta, usar uma farmácia, dar conselhos com should e
                    falar de hábitos saudáveis, até juntar tudo em conversas reais.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue dizer onde dói, explicar o que sente e desejar melhoras a alguém, você
                    já consegue falar de saúde em inglês.
                </p>

                <p className="mt-4 text-sm">
                    Lembre-se: este conteúdo é uma aula de inglês e não substitui a orientação de um
                    profissional de saúde.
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
                        prompt: "Corrija: “The my head hurts.”",
                        answer: "My head hurts.",
                    },
                    {
                        prompt: "Corrija: “I have flu.”",
                        answer: "I have the flu. (ou “I have a cold.”)",
                    },
                    {
                        prompt: "Corrija: “I am with fever.”",
                        answer: "I have a fever.",
                    },
                    {
                        prompt: "Corrija: “I am boring.” (para dizer que você está entediado)",
                        answer: "I am bored.",
                    },
                    {
                        prompt: "Corrija: “I need a receipt from the doctor.”",
                        answer: "I need a prescription from the doctor.",
                    },
                    {
                        prompt: "Corrija: “You should to rest.”",
                        answer: "You should rest.",
                    },
                    {
                        prompt: "Corrija: “I feel badly.”",
                        answer: "I feel bad.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você diz que está doente, descreve um sintoma e ouve um conselho.",
                        answer: "Resposta pessoal. Um exemplo: “I don’t feel well. I have a headache.” / “I’m sorry to hear that. You should rest and drink water.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}