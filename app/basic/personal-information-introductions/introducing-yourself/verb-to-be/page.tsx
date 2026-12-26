import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "verb-to-be";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o verbo to be (am, is, are): afirmativa, negativa, perguntas e respostas curtas, com diálogo, erros comuns de quem fala português e exercícios.",
});

const dialogue = [
    { speaker: "Lucas", text: "Hi! Are you new here?" },
    { speaker: "Emma", text: "Yes, I am. I am from Canada." },
    { speaker: "Lucas", text: "Nice! I am from Brazil." },
    { speaker: "Emma", text: "Are you a student?" },
    { speaker: "Lucas", text: "Yes, I am." },
];

export default function VerbToBePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="O verbo to be é um dos mais importantes do inglês. Ele aparece logo no início dos estudos porque é usado em situações reais do dia a dia."
            objectives={[
                "Entender o que é o verbo to be",
                "Aprender quando usar am, is e are",
                "Formar frases negativas, perguntas e respostas curtas",
                "Usar o verbo to be em frases reais",
            ]}
            takeaways={[
                "O verbo to be pode significar “ser” ou “estar”, dependendo do contexto.",
                "As formas do presente são: I am, you are, he/she/it is, we are e they are.",
                "Para negar, acrescente not. Para perguntar, coloque o verbo antes do sujeito.",
                "Nas respostas curtas afirmativas, não há contração: “Yes, I am”, e não “Yes, I’m”.",
            ]}
            related={[
                {
                    label: "Your Name and Basic Information",
                    href: `${HUB}/basic-information`,
                    description: "Veja o to be em ação: nome, origem e idade, como em “I’m 20 years old”.",
                },
                {
                    label: "Saying Hello: Common Greetings",
                    href: `${HUB}/common-greetings`,
                    description: "“How are you?” e “I’m fine” usam o verbo to be.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Talking About Your Family",
                    href: "/basic/family-transportation-daily-life/talking-about-your-family",
                    description: "Use is e are para descrever as pessoas da sua família.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">
                    O que significa o verbo To Be?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    O verbo <strong>to be</strong> pode significar <strong>ser</strong> ou{" "}
                    <strong>estar</strong>, dependendo do contexto. Em inglês, não existe um verbo
                    diferente para cada caso, como acontece em português.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    Ele muda de forma de acordo com o sujeito da frase. Por isso, dizemos{" "}
                    <strong>I am</strong>, <strong>she is</strong> e <strong>they are</strong>.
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
                    Lucas está conhecendo pessoas novas em um intercâmbio. Para se
                    apresentar, ele diz: <strong>I am Lucas</strong>. Para falar de sua
                    origem: <strong>I am from Brazil</strong>. O verbo <strong>to be</strong>{" "}
                    aparece o tempo todo.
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
                    Repare nas perguntas &ldquo;Are you new here?&rdquo; e &ldquo;Are you a
                    student?&rdquo;: o verbo <strong>are</strong> vem antes do sujeito{" "}
                    <strong>you</strong>. As respostas são curtas e usam o pronome e o verbo:
                    &ldquo;Yes, I am.&rdquo;
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Hi! Are you new here?", "Oi! Você é novo(a) aqui?"],
                        ["Yes, I am. I am from Canada.", "Sim, sou. Eu sou do Canadá."],
                        ["Nice! I am from Brazil.", "Legal! Eu sou do Brasil."],
                        ["Are you a student?", "Você é estudante?"],
                        ["Yes, I am.", "Sim, sou."],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Em inglês, não é correto dizer apenas <strong>I student</strong>. O verbo{" "}
                <strong>to be</strong> é obrigatório: <strong>I am a student</strong>.
            </p>

            {/* Tabela do presente */}
            <section aria-labelledby="presente" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="presente" className="text-2xl font-semibold text-blue-700">
                        Verb To Be – Presente
                    </h2>
                </div>

                <LessonTable
                    headers={["Subject", "Verb To Be", "Exemplo"]}
                    rows={[
                        ["I", "am", "I am happy."],
                        ["You", "are", "You are my friend."],
                        ["He", "is", "He is a teacher."],
                        ["She", "is", "She is at home."],
                        ["It", "is", "It is cold today."],
                        ["We", "are", "We are ready."],
                        ["They", "are", "They are students."],
                    ]}
                />

                <p className="mt-4 text-gray-700 leading-relaxed">
                    Sempre que você quiser falar quem você é, como você está ou onde você
                    está, provavelmente vai precisar do verbo <strong>to be</strong>. Ele
                    é a base da comunicação em inglês.
                </p>
            </section>

            {/* Ser ou estar */}
            <section aria-labelledby="ser-estar" className="mb-10">
                <h2 id="ser-estar" className="text-2xl font-semibold text-blue-700 mb-3">
                    &ldquo;Ser&rdquo; ou &ldquo;estar&rdquo;?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    O mesmo verbo cobre os dois significados. O contexto da frase mostra qual
                    deles você quer dizer:
                </p>

                <LessonTable
                    headers={["Uso", "Exemplo em inglês", "Em português"]}
                    rows={[
                        ["Identidade ou profissão", "I am a student.", "Eu sou estudante."],
                        ["Origem", "I am from Brazil.", "Eu sou do Brasil."],
                        ["Idade", "I am 20 years old.", "Eu tenho 20 anos."],
                        ["Como você está", "I am tired.", "Eu estou cansado(a)."],
                        ["Onde você está", "She is at home.", "Ela está em casa."],
                        ["Clima", "It is cold today.", "Está frio hoje."],
                    ]}
                />
            </section>

            {/* Formas contraídas */}
            <section aria-labelledby="contracoes" className="mb-10">
                <h2 id="contracoes" className="text-2xl font-semibold text-blue-700 mb-3">
                    Formas contraídas
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Na fala e em textos informais, o verbo costuma aparecer junto do pronome, com
                    apóstrofo. É o que você já viu em &ldquo;I’m from Brazil&rdquo;.
                </p>

                <LessonTable
                    headers={["Forma completa", "Forma contraída", "Exemplo"]}
                    rows={[
                        ["I am", "I’m", "I’m happy."],
                        ["You are", "You’re", "You’re my friend."],
                        ["He is", "He’s", "He’s a teacher."],
                        ["She is", "She’s", "She’s at home."],
                        ["It is", "It’s", "It’s cold today."],
                        ["We are", "We’re", "We’re ready."],
                        ["They are", "They’re", "They’re students."],
                    ]}
                />
            </section>

            {/* Negativa */}
            <section aria-labelledby="negativa" className="mb-10">
                <h2 id="negativa" className="text-2xl font-semibold text-blue-700 mb-3">
                    Frases negativas
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Para negar, acrescente <strong>not</strong> depois do verbo.
                </p>

                <LessonTable
                    headers={["Afirmativa", "Negativa", "Forma curta"]}
                    rows={[
                        ["I am a student.", "I am not a student.", "I’m not a student."],
                        ["You are ready.", "You are not ready.", "You aren’t ready. / You’re not ready."],
                        ["She is at home.", "She is not at home.", "She isn’t at home. / She’s not at home."],
                        ["They are students.", "They are not students.", "They aren’t students. / They’re not students."],
                    ]}
                />
            </section>

            {/* Perguntas */}
            <section aria-labelledby="perguntas" className="mb-10">
                <h2 id="perguntas" className="text-2xl font-semibold text-blue-700 mb-3">
                    Perguntas e respostas curtas
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Para perguntar, coloque o verbo antes do sujeito. A resposta curta usa o
                    pronome e o verbo.
                </p>

                <LessonTable
                    headers={["Pergunta", "Resposta curta (sim)", "Resposta curta (não)"]}
                    rows={[
                        ["Are you a student?", "Yes, I am.", "No, I’m not."],
                        ["Is she at home?", "Yes, she is.", "No, she isn’t."],
                        ["Are they ready?", "Yes, they are.", "No, they aren’t."],
                        ["Am I late?", "Yes, you are.", "No, you aren’t."],
                    ]}
                />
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
                    Nunca use <strong>am</strong> com <strong>you</strong>, <strong>he</strong>,{" "}
                    <strong>she</strong> ou <strong>they</strong>. <strong>Am</strong> só funciona com{" "}
                    <strong>I</strong>. Veja outros erros comuns:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["I student.", "I am a student.", "O verbo to be não pode faltar."],
                        ["She are happy.", "She is happy.", "Com he, she e it, use is."],
                        ["You is my friend.", "You are my friend.", "Com you, use sempre are, até para uma única pessoa."],
                        ["Yes, I’m.", "Yes, I am.", "Na resposta curta afirmativa, não há contração."],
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
                    Em conversas informais, o verbo <strong>to be</strong> costuma aparecer
                    contraído, como <strong>I’m</strong>, <strong>you’re</strong> e{" "}
                    <strong>she’s</strong>. Isso é extremamente comum no inglês real.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Complete: She ____ a teacher.",
                        answer: "is. “She is a teacher.”",
                    },
                    {
                        prompt: "Complete: They ____ at home.",
                        answer: "are. “They are at home.”",
                    },
                    {
                        prompt: "Corrija: “She are happy.”",
                        answer: "She is happy. Com he, she e it, usamos is.",
                    },
                    {
                        prompt: "Transforme em pergunta: “You are ready.”",
                        answer: "Are you ready?",
                    },
                    {
                        prompt: "Transforme em negativa: “She is at home.”",
                        answer: "She is not at home. (ou “She isn’t at home.” / “She’s not at home.”)",
                    },
                    {
                        prompt: "Responda com “sim” em uma resposta curta: “Are you a student?”",
                        answer: "Yes, I am. Na resposta curta afirmativa, não usamos “Yes, I’m.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}