import Link from "next/link";
import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "basic-information";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a dizer seu nome, de onde você é, onde mora e sua idade em inglês, com diálogo, erros comuns de brasileiros e exercícios com respostas.",
});

const dialogue04 = [
    { speaker: "Tom", text: "Hi! What's your name?" },
    { speaker: "Ana", text: "My name is Ana." },
    { speaker: "Tom", text: "Where are you from?" },
    { speaker: "Ana", text: "I'm from Brazil." },
];

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function BasicInformationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Aprenda a dizer seu nome e compartilhar informações básicas em inglês de forma simples, clara e natural."
            objectives={[
                "Dizer seu nome em inglês corretamente",
                "Compartilhar informações pessoais básicas: origem, onde mora e idade",
                "Diferenciar “I’m from” de “I live in”",
                "Responder perguntas simples sobre você",
            ]}
            takeaways={[
                "Para o nome: “My name is…” ou “I’m…”. Para perguntar: “What’s your name?”.",
                "“I’m from…” diz a sua origem. “I live in…” diz onde você mora hoje.",
                "A idade usa o verbo to be: “I’m 25 years old”, e não “I have 25 years”.",
                "Você não precisa falar tudo de uma vez: o nome já é um ótimo começo.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${HUB}/verb-to-be`,
                    description: "Entenda o am, is e are que aparecem em “I’m”, “My name is” e na idade.",
                },
                {
                    label: "Countries and Nationalities",
                    href: `${HUB}/countries-and-nationalities`,
                    description: "Aprenda os países e as nacionalidades, para dizer de onde você é.",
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
                    Falando sobre você em inglês
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Depois de cumprimentar alguém, o próximo passo natural é dizer seu
                    nome e algumas informações básicas, como de onde você é ou onde mora.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Essas frases são simples, mas muito importantes. Com elas, você já
                    consegue participar de conversas iniciais em inglês.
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
                    Imagine conhecer alguém novo em uma viagem ou curso. A pessoa pergunta
                    seu nome e de onde você é. Com poucas palavras em inglês, você já
                    consegue responder e continuar a conversa.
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

                <DialogueBox lines={dialogue04} />

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! What’s your name?", "Oi! Qual é o seu nome?"],
                        ["My name is Ana.", "Meu nome é Ana."],
                        ["Where are you from?", "De onde você é?"],
                        ["I’m from Brazil.", "Eu sou do Brasil."],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Você não precisa falar tudo de uma vez. Dizer apenas seu nome já é um
                ótimo começo.
            </p>

            {/* Frases básicas */}
            <section aria-labelledby="frases" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="frases" className="text-2xl font-semibold text-blue-700">
                        Frases básicas sobre você
                    </h2>
                </div>

                <LessonTable
                    headers={["Expression", "Significado em português"]}
                    rows={[
                        ["My name is...", "Meu nome é..."],
                        ["I am...", "Eu sou..."],
                        ["I’m from...", "Eu sou de..."],
                        ["I live in...", "Eu moro em..."],
                        ["I am ... years old", "Eu tenho ... anos"],
                    ]}
                />
            </section>

            {/* Perguntas e respostas */}
            <section aria-labelledby="perguntas" className="mb-10">
                <h2 id="perguntas" className="text-2xl font-semibold text-blue-700 mb-3">
                    Perguntas e respostas mais comuns
                </h2>

                <LessonTable
                    headers={["Pergunta", "Em português", "Resposta possível"]}
                    rows={[
                        ["What’s your name?", "Qual é o seu nome?", "My name is Ana. / I’m Ana."],
                        ["Where are you from?", "De onde você é?", "I’m from Brazil."],
                        ["Where do you live?", "Onde você mora?", "I live in São Paulo."],
                        ["How old are you?", "Quantos anos você tem?", "I’m 25. / I’m 25 years old."],
                        ["How do you spell your name?", "Como você soletra o seu nome?", "A-N-A."],
                    ]}
                />
            </section>

            {/* From ou live in */}
            <section aria-labelledby="from-live" className="mb-10">
                <h2 id="from-live" className="text-2xl font-semibold text-blue-700 mb-3">
                    &ldquo;I’m from&rdquo; ou &ldquo;I live in&rdquo;?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-3">
                    As duas frases falam de lugares, mas respondem a perguntas diferentes:
                </p>

                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>
                        <strong>I’m from…</strong> diz a sua origem: de onde você é.
                    </li>
                    <li>
                        <strong>I live in…</strong> diz onde você mora hoje.
                    </li>
                </ul>

                <p className="mt-3 text-gray-700 leading-relaxed text-sm">
                    Uma pessoa pode ser do Nordeste e morar em outra cidade. Nesse caso: &ldquo;I’m
                    from Pernambuco, but I live in São Paulo.&rdquo;
                </p>
            </section>

            {/* Explicação */}
            <section aria-labelledby="blocos" className="mb-10">
                <h2 id="blocos" className="text-2xl font-semibold text-blue-700 mb-3">
                    Monte a sua apresentação
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Use essas frases como blocos de construção. Você pode combiná-las e
                    adaptá-las conforme a situação e o nível de detalhe que quiser
                    compartilhar.
                </p>

                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Hi! I’m ______. I’m from ______. I live in ______.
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
                    Em inglês, não usamos &ldquo;have&rdquo; para falar idade. Dizemos &ldquo;I am 20 years
                    old&rdquo;, e não &ldquo;I have 20 years&rdquo;. Veja outros erros comuns:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["I have 20 years.", "I’m 20 years old.", "A idade usa o verbo to be (am, is, are), e não o verbo have."],
                        ["I from Brazil.", "I’m from Brazil.", "O verbo to be não pode faltar."],
                        ["I’m live in São Paulo.", "I live in São Paulo.", "Com “live”, não use “am”. Escolha uma das estruturas: “I’m from…” ou “I live in…”."],
                    ]}
                />

                <p className="mt-4 text-sm">
                    Quer entender melhor o &ldquo;am&rdquo;, o &ldquo;is&rdquo; e o &ldquo;are&rdquo;? Veja a aula{" "}
                    <Link href={`${HUB}/verb-to-be`} className={linkClass}>
                        The Verb To Be in Real Life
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
                    Em conversas informais, as pessoas nem sempre perguntam idade. Falar
                    seu nome e de onde você é geralmente já é suficiente. Em situações
                    formais, vale esperar a outra pessoa trazer esse assunto.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Complete: I ____ 25 years old.",
                        answer: "am (ou ’m). “I am 25 years old.” ou “I’m 25 years old.”",
                    },
                    {
                        prompt: "Corrija: “I have 20 years.”",
                        answer: "I’m 20 years old. A idade usa o verbo to be.",
                    },
                    {
                        prompt: "Qual é a diferença entre “I’m from Brazil” e “I live in Brazil”?",
                        answer: "“I’m from Brazil” diz a sua origem. “I live in Brazil” diz onde você mora hoje.",
                    },
                    {
                        prompt: "Como perguntar o nome de alguém em inglês?",
                        answer: "What’s your name?",
                    },
                    {
                        prompt: "Coloque as palavras em ordem: you / old / how / are",
                        answer: "How old are you?",
                    },
                    {
                        prompt: "Escreva três frases sobre você: nome, origem e onde mora.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! I’m Marina. I’m from Brazil. I live in Recife.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}