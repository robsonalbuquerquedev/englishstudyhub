import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "common-greetings";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os cumprimentos mais comuns em inglês: Hi, Hello, Good morning e mais. Veja quando usar cada um, como responder a How are you? e pratique.",
});

const dialogue02 = [
    { speaker: "Emma", text: "Hi! How are you?" },
    { speaker: "Lucas", text: "I'm fine, thanks! And you?" },
    { speaker: "Emma", text: "I'm great!" },
];

export default function SayingHelloPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Aprenda como dizer “olá” em inglês de forma natural, educada e adequada a diferentes situações do dia a dia."
            objectives={[
                "Conhecer os cumprimentos mais comuns em inglês",
                "Entender quando usar cumprimentos formais e informais",
                "Responder à pergunta “How are you?” de forma natural",
                "Ganhar confiança para iniciar conversas simples",
            ]}
            takeaways={[
                "“Hi” é o cumprimento mais comum e informal. “Hello” é neutro e serve em qualquer situação.",
                "“Good morning”, “Good afternoon” e “Good evening” mudam conforme a hora do dia.",
                "“Good night” é usado principalmente para se despedir, e não para cumprimentar.",
                "Ao responder “How are you?”, diga como está e devolva a pergunta com “And you?”.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${HUB}/verb-to-be`,
                    description: "“How are you?” e “I’m fine” usam o verbo to be. Veja como ele funciona.",
                },
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${HUB}/subject-pronouns`,
                    description: "Entenda o I, o you e os outros pronomes que aparecem nas frases.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">
                    O primeiro passo de toda conversa
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Cumprimentar alguém em inglês é uma habilidade essencial. Mesmo com um
                    vocabulário pequeno, saber dizer &ldquo;olá&rdquo; corretamente já permite iniciar
                    uma conversa de forma educada e amigável.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Nesta lição, você vai aprender os cumprimentos mais usados em inglês e
                    entender em quais situações cada um deles é mais adequado.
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
                    Imagine entrar em uma sala cheia de pessoas que falam inglês. Você
                    encontra alguém, sorri e diz apenas &ldquo;Hi!&rdquo;. Esse simples cumprimento já
                    quebra o gelo e abre espaço para uma conversa.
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

                <DialogueBox lines={dialogue02} />

                <p className="mt-6 text-gray-700 leading-relaxed">
                    Em inglês, &ldquo;How are you?&rdquo; muitas vezes funciona como um cumprimento, e não como
                    uma pergunta detalhada sobre a saúde da pessoa. Por isso, a resposta costuma ser
                    curta: você diz como está e devolve a pergunta com &ldquo;And you?&rdquo;.
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! How are you?", "Oi! Como você está?"],
                        ["I’m fine, thanks! And you?", "Estou bem, obrigado! E você?"],
                        ["I’m great!", "Estou ótimo!"],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Em inglês, é muito comum acompanhar o cumprimento com um sorriso ou
                uma pergunta simples como &ldquo;How are you?&rdquo;.
            </p>

            {/* Tabela de cumprimentos */}
            <section aria-labelledby="cumprimentos" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="cumprimentos" className="text-2xl font-semibold text-blue-700">
                        Cumprimentos mais comuns
                    </h2>
                </div>

                <LessonTable
                    headers={["Greeting", "Quando usar"]}
                    rows={[
                        ["Hi", "Cumprimento informal e muito comum"],
                        ["Hello", "Cumprimento neutro, formal ou informal"],
                        ["Hey", "Muito informal, mais usado entre amigos"],
                        ["Good morning", "Usado pela manhã, até por volta do meio-dia"],
                        ["Good afternoon", "Usado à tarde, depois do meio-dia"],
                        ["Good evening", "Usado do fim da tarde em diante, à noite"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Os horários são aproximados. O que importa é o momento do dia em que você está.
                </p>
            </section>

            {/* Como responder */}
            <section aria-labelledby="responder" className="mb-10">
                <h2 id="responder" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como responder a &ldquo;How are you?&rdquo;
                </h2>

                <LessonTable
                    headers={["Resposta", "Como soa"]}
                    rows={[
                        ["I’m fine, thank you. And you?", "Educada e neutra, serve em qualquer situação"],
                        ["I’m good.", "Informal e muito comum"],
                        ["I’m great!", "Animada: você está muito bem"],
                        ["Not bad.", "Informal: “nada mal”"],
                        ["I’m okay.", "Neutra: “estou normal”, “tudo bem”"],
                    ]}
                />
            </section>

            {/* Formal ou informal */}
            <section aria-labelledby="formal-informal" className="mb-10">
                <h2 id="formal-informal" className="text-2xl font-semibold text-blue-700 mb-3">
                    Formal ou informal?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-3">
                    Não existe um único &ldquo;hello&rdquo; certo ou errado. O importante é observar o
                    contexto: horário do dia, grau de formalidade e a situação em que você
                    está.
                </p>

                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>
                        <strong>Com amigos e pessoas próximas:</strong> Hi! ou Hey!
                    </li>
                    <li>
                        <strong>Com pessoas que você não conhece, ou no trabalho:</strong> Hello,
                        Good morning, Good afternoon ou Good evening.
                    </li>
                </ul>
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
                    Diferente do português, em inglês não é comum dizer &ldquo;Good night&rdquo; como
                    cumprimento. Essa expressão é usada principalmente para se despedir.
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["Good night! (ao chegar a um jantar)", "Good evening!", "“Good night” é usado principalmente para se despedir ou antes de dormir."],
                        ["Hello, how you are?", "Hello, how are you?", "Nas perguntas, o verbo vem antes do sujeito: are you."],
                        ["How are you? — Fine. (e mais nada)", "I’m fine, thanks. And you?", "Responder e devolver a pergunta soa mais simpático."],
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
                    Em muitos países de língua inglesa, cumprimentos rápidos e diretos são
                    vistos como algo natural e educado, mesmo entre pessoas que não se
                    conhecem bem.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Você chega a uma reunião às 9h da manhã. Qual cumprimento usar?",
                        answer: "Good morning!",
                    },
                    {
                        prompt: "Você chega a um jantar às 8h da noite. Qual cumprimento usar?",
                        answer: "Good evening! (“Good night” seria usado para se despedir.)",
                    },
                    {
                        prompt: "Coloque as palavras em ordem: you / are / how",
                        answer: "How are you?",
                    },
                    {
                        prompt: "Qual é mais informal: Hello ou Hi?",
                        answer: "Hi. “Hello” é neutro e serve em situações formais e informais.",
                    },
                    {
                        prompt: "Alguém diz “Hi! How are you?”. Responda de forma educada.",
                        answer: "Por exemplo: “I’m fine, thank you. And you?”. Outras respostas corretas: “I’m good.” e “I’m great!”.",
                    },
                    {
                        prompt: "Corrija: “Hello, how you are?”",
                        answer: "Hello, how are you? Nas perguntas, o verbo are vem antes de you.",
                    },
                ]}
            />
        </LessonLayout>
    );
}