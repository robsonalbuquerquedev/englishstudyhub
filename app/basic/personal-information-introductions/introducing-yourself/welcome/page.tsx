import { BookText, ListChecks, MessageCircle } from "lucide-react";
import Link from "next/link";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "welcome";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda como se apresentar em inglês: cumprimentos, nome e país. Veja um diálogo com tradução, erros comuns de quem fala português e exercícios com respostas.",
});

const dialogue01 = [
    { speaker: "Anna", text: "Hi! My name is Anna. Nice to meet you!" },
    { speaker: "John", text: "Hello, Anna! I'm John. Nice to meet you too." },
    { speaker: "Anna", text: "Where are you from, John?" },
    { speaker: "John", text: "I'm from Brazil. And you?" },
    { speaker: "Anna", text: "I'm from the United States." },
];

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function WelcomePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-22"
            glossaryId="introducing-yourself"
            intro="Este é o seu primeiro passo para começar a falar inglês com confiança."
            objectives={[
                "Aprender como se apresentar em inglês",
                "Usar cumprimentos básicos e expressões de cortesia",
                "Sentir mais segurança ao iniciar conversas simples",
                "Montar a sua própria apresentação com três frases",
            ]}
            takeaways={[
                "Uma apresentação simples tem três partes: cumprimento, nome e uma informação curta.",
                "Para dizer o nome, use “My name is…” ou “I’m…”. As duas formas são corretas.",
                "“Nice to meet you” é a frase de cortesia para quem você acabou de conhecer.",
                "Em inglês a frase precisa do sujeito: “I’m from Brazil”, e não “Am from Brazil”.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${HUB}/verb-to-be`,
                    description: "Entenda o verbo que está por trás de “I’m” e “My name is”.",
                },
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${HUB}/subject-pronouns`,
                    description: "Veja por que o inglês precisa de I, you, he, she e os outros pronomes.",
                },
                {
                    label: "Countries and Nationalities",
                    href: `${HUB}/countries-and-nationalities`,
                    description: "Saiba quando usar “the”, como em “the United States”.",
                },
                {
                    label: "Countries Game",
                    href: "/countries-game",
                    description: "Pratique os nomes dos países em inglês jogando no celular.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">
                    Por que aprender a se apresentar em inglês?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Se apresentar em inglês geralmente é a primeira coisa que fazemos ao
                    conhecer alguém novo. E a boa notícia é: não precisa ser perfeito.
                    O mais importante é conseguir se comunicar de forma clara, educada
                    e amigável.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Nesta lição, você vai aprender frases simples que são usadas todos
                    os dias no mundo inteiro. Elas ajudam você a iniciar conversas na
                    escola, no trabalho, em viagens ou até na internet.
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
                    Imagine seu primeiro dia em um lugar novo. Você vê alguém sorrindo e
                    decide dizer &ldquo;olá&rdquo;. Respira fundo e fala seu nome. Esse
                    pequeno momento é o início de uma conversa — e toda conversa começa
                    com uma apresentação.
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

                <DialogueBox lines={dialogue01} />

                <p className="mt-6 text-gray-700 leading-relaxed">
                    Repare no que acontece: Anna e John se cumprimentam, dizem o nome e
                    usam &ldquo;Nice to meet you&rdquo;. Depois, Anna pergunta de onde
                    John é, e ele responde e devolve a pergunta com &ldquo;And you?&rdquo;.
                    Essa troca simples já é uma conversa completa.
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! My name is Anna. Nice to meet you!", "Oi! Meu nome é Anna. Prazer em conhecer você!"],
                        ["Hello, Anna! I’m John. Nice to meet you too.", "Olá, Anna! Eu sou o John. Prazer em conhecer você também."],
                        ["Where are you from, John?", "De onde você é, John?"],
                        ["I’m from Brazil. And you?", "Eu sou do Brasil. E você?"],
                        ["I’m from the United States.", "Eu sou dos Estados Unidos."],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                💡 Não se preocupe com o seu sotaque. O inglês é falado de muitas
                formas diferentes ao redor do mundo.
            </p>

            {/* Tabela de expressões */}
            <section aria-labelledby="expressoes" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="expressoes" className="text-2xl font-semibold text-blue-700">
                        Expressões mais comuns
                    </h2>
                </div>

                <LessonTable
                    headers={["Expressão em inglês", "Significado em português"]}
                    rows={[
                        ["Hi / Hello", "Oi / Olá"],
                        ["My name is...", "Meu nome é..."],
                        ["I’m...", "Eu sou..."],
                        ["Nice to meet you", "Prazer em conhecer você"],
                        ["Nice to meet you too", "Prazer em conhecer você também"],
                        ["Where are you from?", "De onde você é?"],
                        ["I’m from...", "Eu sou de..."],
                        ["And you?", "E você?"],
                    ]}
                />
            </section>

            {/* Como montar a apresentação */}
            <section aria-labelledby="montar" className="mb-10">
                <h2 id="montar" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como montar a sua apresentação
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    A maioria das apresentações segue um padrão simples: cumprimento,
                    nome e uma informação curta. Você pode falar só o básico ou
                    acrescentar mais detalhes conforme se sentir mais confortável.
                </p>

                <LessonTable
                    headers={["Parte", "Exemplo", "Para que serve"]}
                    rows={[
                        ["1. Cumprimento", "Hi! / Hello!", "Começar a conversa de forma simpática"],
                        ["2. Nome", "My name is Carlos. / I’m Carlos.", "Dizer quem você é"],
                        ["3. Informação curta", "I’m from Brazil.", "Dar um primeiro detalhe sobre você"],
                        ["4. Cortesia", "Nice to meet you!", "Fechar a apresentação com educação"],
                    ]}
                />

                <p className="mt-5 mb-2 text-gray-700">Modelo para você copiar e completar:</p>
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Hi! My name is ______. I’m from ______. Nice to meet you!
                </p>

                <p className="mt-4 text-gray-700 leading-relaxed text-sm">
                    &ldquo;My name is&rdquo; e &ldquo;I’m&rdquo; são duas formas corretas de
                    dizer o nome. A segunda é mais curta e muito comum na fala do dia a dia.
                </p>
            </section>

            {/* Ênfase */}
            <section aria-labelledby="enfase" className="mb-10">
                <h2 id="enfase" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como falar: ênfase nas palavras importantes
                </h2>

                <p className="text-gray-700 leading-relaxed mb-3">
                    Em inglês, damos mais força às palavras que carregam o sentido da
                    frase. Ao ler em voz alta, tente destacar as palavras em maiúsculas:
                </p>

                <ul className="space-y-1 rounded-xl bg-white border border-blue-100 p-5 text-gray-800">
                    <li>My <strong>NAME</strong> is Anna.</li>
                    <li><strong>NICE</strong> to <strong>MEET</strong> you.</li>
                    <li>Where are you <strong>FROM</strong>?</li>
                </ul>

                <p className="mt-3 text-gray-700 leading-relaxed text-sm">
                    Em perguntas com &ldquo;where&rdquo;, a voz costuma descer no final.
                    Repetir as frases em voz alta, algumas vezes, ajuda a ganhar ritmo.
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
                    Em inglês, é muito comum dizer &ldquo;Nice to meet you&rdquo; quando
                    falamos com alguém pela primeira vez. Essa expressão demonstra
                    educação e simpatia. Veja também os erros mais comuns de quem fala
                    português:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["Am from Brazil.", "I’m from Brazil.", "Em português podemos omitir o sujeito (“Sou do Brasil”). Em inglês, o sujeito I é obrigatório."],
                        ["My name Anna.", "My name is Anna.", "O verbo is não pode faltar."],
                        ["I’m from the Brazil.", "I’m from Brazil.", "A maioria dos países não leva “the”. Mas há exceções, como the United States."],
                    ]}
                />

                <p className="mt-4 text-sm">
                    Quer entender melhor quando usar &ldquo;the&rdquo; com países? Veja a aula{" "}
                    <Link href={`${HUB}/countries-and-nationalities`} className={linkClass}>
                        Countries and Nationalities
                    </Link>
                    .
                </p>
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
                    Em muitos países onde o inglês é falado, sorrir e manter contato
                    visual são atitudes importantes ao se apresentar. Os costumes, como o
                    aperto de mão, podem variar conforme o país e a situação.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Complete: Hi! ____ name is Carlos.",
                        answer: "My. A frase completa é “Hi! My name is Carlos.”",
                    },
                    {
                        prompt: "Complete: I ____ from Brazil.",
                        answer: "’m (ou am). “I’m from Brazil.” e “I am from Brazil.” estão corretas.",
                    },
                    {
                        prompt: "Coloque as palavras em ordem: from / you / are / where",
                        answer: "Where are you from?",
                    },
                    {
                        prompt: "Como se diz “Prazer em conhecer você” em inglês?",
                        answer: "Nice to meet you.",
                    },
                    {
                        prompt: "Corrija a frase: “Am from Brazil.”",
                        answer: "I’m from Brazil. O inglês precisa do sujeito I.",
                    },
                    {
                        prompt: "Escreva a sua própria apresentação com três frases: cumprimento, nome e país.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! My name is Marina. I’m from Brazil.” Você pode terminar com “Nice to meet you!”.",
                    },
                ]}
            />
        </LessonLayout>
    );
}