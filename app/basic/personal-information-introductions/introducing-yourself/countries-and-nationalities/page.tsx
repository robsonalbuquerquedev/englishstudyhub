import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "countries-and-nationalities";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda países e nacionalidades em inglês: como dizer de onde você é, quando usar the e por que usar letra maiúscula, com exemplos, diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Tom", text: "Hi! Where are you from?" },
    { speaker: "Ana", text: "I am from Brazil." },
    { speaker: "Tom", text: "Nice! I am from the United States." },
    { speaker: "Ana", text: "So, you are American?" },
    { speaker: "Tom", text: "Yes, I am." },
];

export default function CountriesAndNationalitiesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Falar sobre países e nacionalidades é uma das primeiras coisas que aprendemos em inglês, porque isso faz parte das apresentações e conversas do dia a dia."
            objectives={[
                "Aprender nomes de países em inglês",
                "Entender como falar nacionalidades",
                "Saber quando usar “the” com o nome do país",
                "Usar países e nacionalidades com o verbo to be",
            ]}
            takeaways={[
                "O país e a nacionalidade têm nomes diferentes: Brazil (país) e Brazilian (nacionalidade).",
                "Em inglês, países e nacionalidades sempre começam com letra maiúscula.",
                "Para dizer de onde você é: “I’m from Brazil” ou “I’m Brazilian”.",
                "Alguns países levam “the”, como the United States e the United Kingdom.",
            ]}
            related={[
                {
                    label: "Countries Game",
                    href: "/countries-game",
                    description: "Pratique os nomes dos países em inglês e a ortografia, jogando no celular.",
                },
                {
                    label: "Your Name and Basic Information",
                    href: `${HUB}/basic-information`,
                    description: "Revise como dizer sua origem, onde mora e sua idade.",
                },
                {
                    label: "Welcome to Your First English Introduction",
                    href: `${HUB}/welcome`,
                    description: "Monte uma apresentação completa com o que você aprendeu.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">País x Nacionalidade</h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Em inglês, o nome do país e a nacionalidade quase nunca são iguais.
                    Dizemos <strong>Brazil</strong> para o país, mas <strong>Brazilian</strong> para a
                    nacionalidade.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Normalmente usamos a nacionalidade para falar sobre pessoas e o país
                    para falar de origem, sempre junto do verbo <strong>to be</strong>.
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
                    Ana está em um curso internacional e conhece Tom. Para iniciar a
                    conversa, ela pergunta: <em>Where are you from?</em>. Em poucos
                    segundos, eles já sabem de que país cada um é.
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
                    Repare que Tom diz <strong>the United States</strong> (o país) e Ana usa{" "}
                    <strong>American</strong> (a nacionalidade) para confirmar de onde ele é.
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! Where are you from?", "Oi! De onde você é?"],
                        ["I am from Brazil.", "Eu sou do Brasil."],
                        ["Nice! I am from the United States.", "Legal! Eu sou dos Estados Unidos."],
                        ["So, you are American?", "Então, você é americano?"],
                        ["Yes, I am.", "Sim, sou."],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Para falar nacionalidade em inglês, não usamos artigo. Dizemos{" "}
                <em>I am Brazilian</em>, e não <em>I am a Brazilian</em> (na maioria dos casos).
            </p>

            {/* Tabela */}
            <section aria-labelledby="paises" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="paises" className="text-2xl font-semibold text-blue-700">
                        Countries and Nationalities
                    </h2>
                </div>

                <LessonTable
                    headers={["Country", "Nationality", "Exemplo"]}
                    rows={[
                        ["Brazil", "Brazilian", "I am Brazilian."],
                        ["United States", "American", "She is American."],
                        ["United Kingdom", "British", "He is British."],
                        ["England", "English", "He is English."],
                        ["Canada", "Canadian", "They are Canadian."],
                        ["France", "French", "She is French."],
                        ["Japan", "Japanese", "He is Japanese."],
                    ]}
                />

                <p className="mt-4 text-gray-700 leading-relaxed">
                    Saber falar países e nacionalidades permite que você se apresente,
                    entenda pessoas de outros lugares e participe de conversas básicas em
                    inglês com muito mais confiança.
                </p>
            </section>

            {/* Terminações */}
            <section aria-labelledby="terminacoes" className="mb-10">
                <h2 id="terminacoes" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como as nacionalidades são formadas
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Muitas nacionalidades seguem terminações comuns. Reconhecer esses padrões ajuda
                    a memorizar mais rápido:
                </p>

                <LessonTable
                    headers={["Terminação", "País", "Nacionalidade"]}
                    rows={[
                        ["-an / -ian", "Mexico, Italy, Canada", "Mexican, Italian, Canadian"],
                        ["-ish", "Spain, England", "Spanish, English"],
                        ["-ese", "Japan, China, Portugal", "Japanese, Chinese, Portuguese"],
                        ["Formas próprias", "France, Germany", "French, German"],
                    ]}
                />
            </section>

            {/* Como dizer */}
            <section aria-labelledby="como-dizer" className="mb-10">
                <h2 id="como-dizer" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como dizer de onde você é
                </h2>

                <LessonTable
                    headers={["Pergunta", "Resposta possível"]}
                    rows={[
                        ["Where are you from?", "I’m from Brazil."],
                        ["What’s your nationality?", "I’m Brazilian."],
                        ["Are you American?", "No, I’m not. I’m Brazilian."],
                    ]}
                />
            </section>

            {/* Maiúsculas e the */}
            <section aria-labelledby="maiusculas-the" className="mb-10">
                <h2 id="maiusculas-the" className="text-2xl font-semibold text-blue-700 mb-3">
                    Letra maiúscula e o uso do &ldquo;the&rdquo;
                </h2>

                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>
                        <strong>Letra maiúscula:</strong> em inglês, países e nacionalidades sempre
                        começam com maiúscula. Em português, escrevemos &ldquo;brasileiro&rdquo; com
                        minúscula, mas em inglês é <strong>Brazilian</strong>.
                    </li>
                    <li>
                        <strong>O uso do &ldquo;the&rdquo;:</strong> a maioria dos países não leva
                        artigo (Brazil, Canada, Japan). Mas alguns levam{" "}
                        <strong>the</strong>, como <strong>the United States</strong>,{" "}
                        <strong>the United Kingdom</strong> e <strong>the Netherlands</strong>.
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
                    Cuidado para não traduzir literalmente do português. Não diga{" "}
                    <em>I am from Brazilian</em>. O correto é <em>I am Brazilian</em> ou{" "}
                    <em>I am from Brazil</em>. Veja outros erros comuns:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["I am from Brazilian.", "I am Brazilian. / I am from Brazil.", "Depois de “from” vem o país. A nacionalidade é usada sem “from”."],
                        ["I am brazilian.", "I am Brazilian.", "Nacionalidades sempre começam com letra maiúscula em inglês."],
                        ["I am from United States.", "I am from the United States.", "Alguns países, como este, levam o artigo “the”."],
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
                    Em contextos internacionais, perguntar <em>Where are you from?</em> é
                    comum e educado. Normalmente isso abre espaço para uma conversa mais
                    longa.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Qual é a nacionalidade de quem é do Japão?",
                        answer: "Japanese. “He is Japanese.”",
                    },
                    {
                        prompt: "Complete: I am from ____ United States.",
                        answer: "the. “I am from the United States.”",
                    },
                    {
                        prompt: "Corrija: “I am brazilian.”",
                        answer: "I am Brazilian. Nacionalidades sempre começam com letra maiúscula.",
                    },
                    {
                        prompt: "Como perguntar a nacionalidade de alguém?",
                        answer: "What’s your nationality? (ou “Where are you from?”, para perguntar a origem)",
                    },
                    {
                        prompt: "Qual é a nacionalidade de quem é do México?",
                        answer: "Mexican. “She is Mexican.”",
                    },
                    {
                        prompt: "Escreva duas formas de dizer que você é brasileiro(a).",
                        answer: "“I’m Brazilian.” e “I’m from Brazil.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}