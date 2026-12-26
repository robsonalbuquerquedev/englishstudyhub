import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Introducing Yourself: cumprimentos, palavras de cortesia, informações pessoais, subject pronouns, verbo to be e países. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    welcome: "Primeiros passos: como se apresentar com três frases.",
    "common-greetings": "Hi, Hello, Good morning e como responder a “How are you?”.",
    "polite-words": "Please, thank you, excuse me e sorry.",
    "basic-information": "Nome, origem, onde você mora e idade.",
    "subject-pronouns": "I, you, he, she, it, we e they.",
    "verb-to-be": "Am, is e are: afirmativa, negativa e perguntas.",
    "countries-and-nationalities": "Países, nacionalidades e o uso do “the”.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("introducing-yourself");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Introducing Yourself",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Cumprimentar alguém e responder a “How are you?”.",
                "Usar palavras de cortesia como please, thank you, excuse me e sorry.",
                "Dizer seu nome, de onde você é, onde mora e sua idade.",
                "Usar os subject pronouns e o verbo to be em frases simples.",
                "Falar de países e nacionalidades, com letra maiúscula e o “the” quando necessário.",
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
                    label: "Starting Conversations and Making Friends",
                    href: "/basic/personal-information-introductions/starting-conversations",
                    description: "O próximo passo: iniciar conversas e fazer amizades em inglês.",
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
                    Nesta unidade, você deu seus primeiros passos no inglês aprendendo como
                    se apresentar, cumprimentar pessoas e participar de conversas simples do
                    dia a dia.
                </p>

                <p className="mt-4">
                    Você aprendeu cumprimentos básicos, palavras educadas, como dizer seu
                    nome e informações simples, além de entender a importância dos{" "}
                    <strong>subject pronouns</strong> e do verbo <strong>to be</strong>, que
                    são a base da comunicação em inglês.
                </p>

                <p className="mt-4">
                    Também viu como falar sobre países e nacionalidades, algo muito comum em
                    apresentações pessoais e diálogos reais com pessoas de outros lugares.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue dizer quem você é, de onde você é e cumprimentar alguém
                    em inglês, você já começou a se comunicar de verdade.
                </p>
            </section>

            {/* Revise aula por aula */}
            <section aria-labelledby="aula-por-aula" className="mb-10">
                <h2 id="aula-por-aula" className="text-2xl font-semibold text-blue-700 mb-3">
                    Revise aula por aula
                </h2>

                <p className="text-gray-700 mb-4">
                    Ficou com dúvida em algum ponto? Volte direto à aula:
                </p>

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
                        prompt: "Qual cumprimento usar às 8h da manhã?",
                        answer: "Good morning!",
                    },
                    {
                        prompt: "Qual expressão usar para chamar a atenção de alguém?",
                        answer: "Excuse me.",
                    },
                    {
                        prompt: "Complete: I ____ from Brazil.",
                        answer: "am (ou ’m). “I am from Brazil.” / “I’m from Brazil.”",
                    },
                    {
                        prompt: "Qual pronome usar para falar de uma mulher?",
                        answer: "She.",
                    },
                    {
                        prompt: "Transforme em pergunta: “You are a student.”",
                        answer: "Are you a student?",
                    },
                    {
                        prompt: "Corrija: “I have 20 years.”",
                        answer: "I’m 20 years old. A idade usa o verbo to be.",
                    },
                    {
                        prompt: "Qual é a nacionalidade de quem é do Brasil? Como ela deve ser escrita?",
                        answer: "Brazilian, com B maiúsculo.",
                    },
                    {
                        prompt: "Escreva uma apresentação completa com quatro frases: cumprimento, nome, país e onde mora.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! My name is Marina. I’m from Brazil. I live in Recife.” Você pode terminar com “Nice to meet you!”.",
                    },
                ]}
            />
        </LessonLayout>
    );
}