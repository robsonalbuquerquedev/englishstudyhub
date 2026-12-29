import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import GlossaryBox from "@/components/glossary/GlossaryBox";
import { getGlossary } from "@/data/glossaries";
import { getTopicHub } from "@/data/topicHubs";

const HUB = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "review-and-glossary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Revise o tópico Talking About Your Family: vocabulário da família, apresentações, possessivos, descrições, idade, profissões e conversas. Inclui glossário e exercícios.",
});

/** Uma linha de resumo para cada aula, usada na lista "Revise aula por aula". */
const LESSON_SUMMARIES: Record<string, string> = {
    "family-members": "Vocabulário da família e This is… / These are….",
    "introducing-relatives": "Como apresentar parentes e responder a uma apresentação.",
    "possessive-adjectives": "My, your, his, her, its, our, their e o ’s.",
    "describing-family-members": "Aparência e personalidade, is e has, looks like.",
    "ages-and-jobs": "Idade, números e profissões da família.",
    "asking-about-family": "Perguntar sobre irmãos, filhos e a família de alguém.",
    "family-in-conversation": "Com quem você mora, como é a relação e as rotinas.",
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function QuickReviewAndGlossaryPage() {
    const hub = getTopicHub(HUB);
    const glossary = getGlossary("talking-about-your-family");

    // Todas as aulas do tópico, menos esta
    const lessons = hub.lessons.filter((lesson) => lesson.slug !== SLUG);

    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Revise tudo o que você aprendeu neste tópico e consulte o vocabulário em um só lugar."
            objectives={[
                "Revisar o que você aprendeu em Talking About Your Family",
                "Consultar o glossário do tópico",
                "Testar o que você já sabe com exercícios de revisão",
            ]}
            takeaways={[
                "Nomear os membros da família e apresentá-los com This is… e These are….",
                "Usar os possessive adjectives: my, your, his, her, its, our e their.",
                "Descrever a aparência e a personalidade de alguém, com is e has.",
                "Dizer a idade e a profissão de um familiar.",
                "Perguntar sobre a família de alguém e falar da sua.",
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
                    label: "Daily Life at Home",
                    href: "/basic/family-transportation-daily-life/daily-life-at-home",
                    description: "O próximo passo: rotina, tarefas e hábitos em casa.",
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
                    Nesta unidade, você aprendeu o vocabulário da família, a apresentar parentes e a usar
                    os possessive adjectives para dizer de quem é cada pessoa ou coisa.
                </p>

                <p className="mt-4">
                    Também viu como descrever a aparência e a personalidade, falar da idade e da profissão
                    e perguntar sobre a família de alguém, até juntar tudo em conversas reais.
                </p>

                <p className="mt-4 font-semibold italic text-blue-800">
                    Se você consegue apresentar a sua família, descrever as pessoas e perguntar sobre a
                    família de alguém, você já tem conversa para qualquer encontro.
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
                        prompt: "Como se diz “avó” em inglês?",
                        answer: "Grandmother (ou, informal, grandma).",
                    },
                    {
                        prompt: "Corrija: “I have two childs.”",
                        answer: "I have two children.",
                    },
                    {
                        prompt: "Complete: Mark loves ____ mother. (dele)",
                        answer: "his. “Mark loves his mother.”",
                    },
                    {
                        prompt: "Corrija: “She is have brown eyes.”",
                        answer: "She has brown eyes.",
                    },
                    {
                        prompt: "Corrija: “She has twenty-two years.”",
                        answer: "She is twenty-two years old. (ou “She’s twenty-two.”)",
                    },
                    {
                        prompt: "Como perguntar “Você tem irmãos?” em inglês?",
                        answer: "Do you have any brothers or sisters?",
                    },
                    {
                        prompt: "Corrija: “I get along my brother.”",
                        answer: "I get along with my brother.",
                    },
                    {
                        prompt: "Escreva quatro frases apresentando uma pessoa da sua família: quem é, como é, a idade e a profissão.",
                        answer: "Resposta pessoal. Um exemplo: “This is my sister, Ana. She is tall and very kind. She is twenty-five. She is a nurse.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}