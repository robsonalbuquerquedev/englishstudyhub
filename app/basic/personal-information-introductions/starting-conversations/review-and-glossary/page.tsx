import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Starting Conversations and Making Friends: quebrar o gelo, perguntas simples, manter a conversa e fazer planos. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "breaking-the-ice": "Frases para começar uma conversa com quem você acabou de conhecer.",
    "greetings-and-first-impressions": "Nice to meet you, Pleased to meet you e os títulos Mr. e Ms.",
    "introducing-yourself": "Dizer o que você faz e do que gosta, além do nome.",
    "asking-simple-questions": "What, where, who, when, why e how, e as respostas curtas.",
    "talking-about-origins": "Cidade, região e como descrever o seu lugar.",
    "keeping-the-conversation-going": "Responder, acrescentar um detalhe e devolver a pergunta.",
    "common-friendly-expressions": "Encerrar a conversa, manter contato e fazer convites.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("starting-conversations");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Starting Conversations and Making Friends",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Começar uma conversa com um cumprimento, um comentário e uma pergunta simples.",
                "Cumprimentar alguém pela primeira vez, de forma informal ou formal.",
                "Dizer o que você faz, do que gosta e de que lugar você é.",
                "Fazer perguntas simples e manter a conversa com respostas completas e reações.",
                "Encerrar a conversa com simpatia e fazer um convite.",
            ]}
            related={[
                {
                    label: "Countries Game",
                    href: "/countries-game",
                    description: "Fixe os nomes dos países em inglês jogando no celular.",
                },
                {
                    label: "Todos os módulos",
                    href: "/modulos",
                    description: "Escolha o próximo módulo e continue evoluindo no seu ritmo.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Asking for and Giving Directions",
                    href: "/basic/personal-information-introductions/asking-for-directions",
                    description: "O próximo passo: pedir informações e explicar caminhos em inglês.",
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
                    Nesta unidade, você aprendeu a dar o primeiro passo em uma conversa em inglês:
                    quebrar o gelo, cumprimentar alguém pela primeira vez e se apresentar com um pouco
                    mais de detalhes.
                </p>

                <p className="mt-4">
                    Você também viu como fazer perguntas simples, falar do lugar de onde você é e
                    manter a conversa com respostas completas, reações e perguntas de volta.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue começar uma conversa, fazer uma pergunta e se despedir com
                    simpatia, você já está fazendo amigos em inglês.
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
                        prompt: "Qual frase você pode usar para saber se um lugar está livre?",
                        answer: "Is this seat taken?",
                    },
                    {
                        prompt: "Corrija: “Nice to meet you again.”",
                        answer: "Nice to see you again. “Meet” é só para a primeira vez.",
                    },
                    {
                        prompt: "Corrija: “I am teacher.”",
                        answer: "I am a teacher. Com profissões, usamos a ou an.",
                    },
                    {
                        prompt: "Corrija: “Where you live?”",
                        answer: "Where do you live?",
                    },
                    {
                        prompt: "Como perguntar “De que parte do Brasil você é?” em inglês?",
                        answer: "Where in Brazil are you from?",
                    },
                    {
                        prompt: "Como melhorar a resposta “Yes.” para “Do you like music?”",
                        answer: "Por exemplo: “Yes, I do. I love pop music. What about you?”",
                    },
                    {
                        prompt: "Como dizer “Vamos manter contato” em inglês?",
                        answer: "Let’s keep in touch.",
                    },
                    {
                        prompt: "Escreva uma mini conversa de quatro falas entre você e alguém que acabou de conhecer.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! Is this seat taken?” / “No, go ahead.” / “I’m Ana. Are you new here?” / “Yes, it’s my first day.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}