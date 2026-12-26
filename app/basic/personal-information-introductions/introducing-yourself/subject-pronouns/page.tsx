import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "subject-pronouns";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os subject pronouns do inglês (I, you, he, she, it, we, they), quando usar cada um, erros comuns de quem fala português e exercícios com respostas.",
});

const dialogue = [
    { speaker: "Anna", text: "Hi! I am Anna. I am from Brazil." },
    { speaker: "Mark", text: "Nice to meet you! I am Mark." },
    { speaker: "Anna", text: "Are you a teacher?" },
    { speaker: "Mark", text: "Yes, I am. And you?" },
    { speaker: "Anna", text: "I am a student." },
];

export default function SubjectPronounsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Os subject pronouns indicam quem é o sujeito da frase. Eles são essenciais para formar frases simples e claras em inglês, especialmente com o verbo to be."
            objectives={[
                "Entender o que são subject pronouns",
                "Aprender os pronomes pessoais do inglês",
                "Escolher o pronome certo para cada situação",
                "Usar subject pronouns em frases simples",
            ]}
            takeaways={[
                "Os subject pronouns são: I, you, he, she, it, we e they.",
                "Em inglês, o pronome quase nunca é omitido: dizemos “I am a student”, e não “Am a student”.",
                "“You” serve para “você” e para “vocês”.",
                "Use “he” para homens, “she” para mulheres e “it” para coisas, animais, clima e situações.",
            ]}
            related={[
                {
                    label: "Welcome to Your First English Introduction",
                    href: `${HUB}/welcome`,
                    description: "Veja o “I” em ação nas primeiras frases de apresentação.",
                },
                {
                    label: "Saying Hello: Common Greetings",
                    href: `${HUB}/common-greetings`,
                    description: "“How are you?” usa o pronome you. Veja como cumprimentar.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Talking About Your Family",
                    href: "/basic/family-transportation-daily-life/talking-about-your-family",
                    description: "Use he e she para falar sobre as pessoas da sua família.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">
                    O que são Subject Pronouns?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Em inglês, toda frase precisa deixar claro quem está realizando a
                    ação. Para isso, usamos os <strong>subject pronouns</strong>, que são
                    pronomes pessoais do caso sujeito.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Diferente do português, em inglês o pronome quase nunca é omitido.
                    Dizemos <em>I am</em>, <em>she is</em>, <em>they are</em>. O pronome
                    sempre aparece para evitar confusão.
                </p>
            </section>

            {/* Story */}
            <section aria-labelledby="story" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <BookText className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="story" className="text-2xl font-semibold text-blue-700">
                        Story
                    </h2>
                </div>

                <p className="text-gray-700 leading-relaxed mt-6">
                    Anna acabou de chegar a um curso de inglês. Para se apresentar, ela
                    diz: <em>I am Anna</em>. Note como o pronome <strong>I</strong> aparece
                    logo no início. Sem ele, a frase estaria incompleta em inglês.
                </p>
            </section>

            {/* Dialogue */}
            <section aria-labelledby="dialogue" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <MessageCircle className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="dialogue" className="text-2xl font-semibold text-blue-700">
                        Dialogue
                    </h2>
                </div>

                <DialogueBox lines={dialogue} />

                <p className="mt-6 text-gray-700 leading-relaxed">
                    Repare no pronome <strong>I</strong> em quase todas as falas e na resposta curta de
                    Mark: &ldquo;Yes, <strong>I</strong> am.&rdquo; Mesmo nas respostas curtas, o pronome
                    aparece.
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! I am Anna. I am from Brazil.", "Oi! Eu sou a Anna. Eu sou do Brasil."],
                        ["Nice to meet you! I am Mark.", "Prazer em conhecer você! Eu sou o Mark."],
                        ["Are you a teacher?", "Você é professor?"],
                        ["Yes, I am. And you?", "Sim, sou. E você?"],
                        ["I am a student.", "Eu sou estudante."],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Em português, muitas vezes dizemos apenas &ldquo;sou estudante&rdquo;. Em inglês,
                isso não funciona. É obrigatório dizer <strong>I am a student</strong>.
            </p>

            {/* Tabela de pronomes */}
            <section aria-labelledby="pronomes" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="pronomes" className="text-2xl font-semibold text-blue-700">
                        Subject Pronouns
                    </h2>
                </div>

                <LessonTable
                    headers={["Pronoun", "Significado", "Exemplo"]}
                    rows={[
                        ["I", "Eu", "I am happy."],
                        ["You", "Você / Vocês", "You are my friend."],
                        ["He", "Ele", "He is a teacher."],
                        ["She", "Ela", "She is very kind."],
                        ["It", "Ele / Ela (coisas, animais, clima)", "It is cold today."],
                        ["We", "Nós", "We are students."],
                        ["They", "Eles / Elas", "They are at home."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    O pronome <strong>you</strong> tem uma única forma em inglês: ele serve para uma
                    pessoa (&ldquo;você&rdquo;) e para várias (&ldquo;vocês&rdquo;).
                </p>
            </section>

            {/* Qual pronome usar */}
            <section aria-labelledby="qual-pronome" className="mb-10">
                <h2 id="qual-pronome" className="text-2xl font-semibold text-blue-700 mb-3">
                    Qual pronome usar?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Memorizar os subject pronouns é um passo fundamental para falar inglês
                    com segurança. Eles aparecem em praticamente todas as frases e serão
                    usados em todos os tempos verbais. Para escolher o certo, pergunte-se
                    &ldquo;de quem ou de quê eu estou falando?&rdquo;:
                </p>

                <LessonTable
                    headers={["De quem ou de quê você fala", "Pronome", "Exemplo"]}
                    rows={[
                        ["De você mesmo(a)", "I", "I am Anna."],
                        ["Da pessoa (ou pessoas) com quem você fala", "you", "You are in my class."],
                        ["De um homem ou menino", "he", "He is my brother."],
                        ["De uma mulher ou menina", "she", "She is my sister."],
                        ["De uma coisa, um animal, do clima ou da situação", "it", "It is a nice day."],
                        ["De você e outras pessoas", "we", "We are friends."],
                        ["De outras pessoas ou coisas, no plural", "they", "They are teachers."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Animais costumam ser &ldquo;it&rdquo;, mas, quando falamos de um animal de
                    estimação, também é comum usar &ldquo;he&rdquo; ou &ldquo;she&rdquo;.
                </p>
            </section>

            {/* MIND THE GAP */}
            <section
                aria-labelledby="mind-the-gap"
                className="bg-yellow-50 border border-yellow-300 p-5 rounded-xl shadow text-gray-800 mb-10"
            >
                <h2 id="mind-the-gap" className="font-semibold text-lg text-yellow-800 mb-2">
                    Mind the Gap
                </h2>

                <p className="leading-relaxed text-sm mb-4">
                    Não confunda <strong>he</strong> e <strong>she</strong>. Use <strong>he</strong> para
                    homens e <strong>she</strong> para mulheres. Para objetos, animais ou
                    ideias, use <strong>it</strong>. Veja outros erros comuns:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["Am a student.", "I am a student.", "Em português podemos omitir o sujeito. Em inglês, o pronome é obrigatório."],
                        ["i am happy.", "I am happy.", "O pronome I é sempre escrito com letra maiúscula."],
                        ["Is cold today.", "It is cold today.", "Frases sobre clima, hora e situações também precisam do pronome it."],
                    ]}
                />
            </section>

            {/* CULTURAL NOTE */}
            <section
                aria-labelledby="cultural-note"
                className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow mb-10"
            >
                <h2 id="cultural-note" className="text-blue-800 font-semibold text-lg mb-3">
                    Cultural Note
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">
                    Em inglês, usar o pronome corretamente demonstra clareza e educação na
                    comunicação. Evitar pronomes pode soar estranho ou errado para falantes
                    nativos.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Qual pronome usar para falar de uma mulher?",
                        answer: "She. Exemplo: “She is a teacher.”",
                    },
                    {
                        prompt: "Complete: ____ is cold today.",
                        answer: "It. “It is cold today.” Frases sobre o clima usam o pronome it.",
                    },
                    {
                        prompt: "Qual pronome substitui “Mark and Anna”?",
                        answer: "They. “They are friends.”",
                    },
                    {
                        prompt: "Qual pronome substitui “Anna and I”?",
                        answer: "We. “We are students.”",
                    },
                    {
                        prompt: "Corrija: “Am a student.”",
                        answer: "I am a student. Em inglês, o pronome I é obrigatório.",
                    },
                    {
                        prompt: "O pronome “you” serve para uma pessoa ou para várias?",
                        answer: "Para as duas. “You” significa “você” e também “vocês”.",
                    },
                ]}
            />
        </LessonLayout>
    );
}