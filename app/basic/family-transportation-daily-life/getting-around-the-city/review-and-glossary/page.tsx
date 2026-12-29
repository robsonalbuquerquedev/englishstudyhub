import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/family-transportation-daily-life/getting-around-the-city";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Getting Around the City: meios de transporte, passagens, horários, rotas, táxis e conversas sobre o trajeto. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "transportation-vocabulary": "Meios de transporte e os verbos take, drive, ride e catch.",
    "buses-trains-subway": "Linhas, plataformas, baldeação e anúncios.",
    "tickets-and-fares": "Pedir passagens, perguntar o preço e pagar.",
    "times-and-schedules": "As horas, at e in, every ten minutes e atrasos.",
    "routes-and-stops": "Does this bus stop at…?, get on, get off e transfer.",
    "taxis-and-rides": "Táxi e carona: destino, tempo, pagamento e recibo.",
    "getting-around-in-conversation": "Commute, atrasos, trânsito e planos de deslocamento.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("getting-around-the-city");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Getting Around the City",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear os meios de transporte e usar os verbos certos: take the bus, ride a bike, drive a car.",
                "Usar ônibus, trens e metrô: perguntar a linha, a plataforma e a baldeação.",
                "Comprar passagens, perguntar o preço e pagar.",
                "Falar as horas e entender horários, frequências e atrasos.",
                "Pegar táxis e conversar sobre o seu trajeto do dia a dia.",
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
                    label: "Talking About Your Family",
                    href: "/basic/family-transportation-daily-life/talking-about-your-family",
                    description: "O próximo passo: apresentar parentes e falar sobre a sua família.",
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
                    Nesta unidade, você aprendeu o vocabulário de transporte e os verbos que usamos com ele,
                    e viu como usar ônibus, trens e metrô: perguntar a linha, a parada e a plataforma.
                </p>

                <p className="mt-4">
                    Também aprendeu a comprar passagens, falar as horas, entender horários, pegar táxis e
                    conversar sobre o trajeto do dia a dia.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue comprar uma passagem, perguntar qual ônibus pegar e entender a que
                    horas ele sai, você já pode se deslocar com autonomia em uma cidade de língua inglesa.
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
                        prompt: "Corrija: “I drive a bike.”",
                        answer: "I ride a bike.",
                    },
                    {
                        prompt: "Corrija: “I go by the bus.”",
                        answer: "I go by bus.",
                    },
                    {
                        prompt: "Como perguntar “Qual linha vai para o aeroporto?” em inglês?",
                        answer: "Which line goes to the airport?",
                    },
                    {
                        prompt: "Corrija: “How much costs the ticket?”",
                        answer: "How much is the ticket? ou How much does the ticket cost?",
                    },
                    {
                        prompt: "Corrija: “The bus leaves in 8:15.”",
                        answer: "The bus leaves at 8:15.",
                    },
                    {
                        prompt: "Corrija: “I descend at Central Station.”",
                        answer: "I get off at Central Station.",
                    },
                    {
                        prompt: "Corrija: “I lost the bus.”",
                        answer: "I missed the bus.",
                    },
                    {
                        prompt: "Escreva uma conversa de quatro falas em que você pergunta a que horas o ônibus sai e compra uma passagem.",
                        answer: "Resposta pessoal. Um exemplo: “What time does the bus leave?” / “It leaves at nine.” / “One ticket, please.” / “That’s five dollars.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}