import { ListChecks, Route } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { LessonTable } from "@/components/lesson/LessonBlocks";
import {
    CulturalNote,
    DialogueSection,
    IntroCard,
    LessonSection,
    MindTheGap,
    Observation,
    StorySection,
} from "@/components/lesson/LessonSections";

const HUB = "/basic/personal-information-introductions/starting-conversations";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "breaking-the-ice";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda frases para quebrar o gelo em inglês e começar uma conversa com desconhecidos: Is this seat taken?, Are you new here? e mais, com exercícios.",
});

const dialogue = [
    { speaker: "Chloe", text: "Hi! Is this seat taken?" },
    { speaker: "Ben", text: "No, go ahead." },
    { speaker: "Chloe", text: "Thanks! I'm Chloe." },
    { speaker: "Ben", text: "I'm Ben. Are you new here?" },
    { speaker: "Chloe", text: "Yes, it's my first day." },
    { speaker: "Ben", text: "Welcome! It's a great class." },
];

export default function BreakingTheIcePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Aprenda frases simples para dar o primeiro passo e começar uma conversa em inglês, mesmo com pessoas que você acabou de conhecer."
            objectives={[
                "Conhecer frases prontas para quebrar o gelo",
                "Começar uma conversa em situações comuns, como aula, café ou evento",
                "Usar três passos simples para iniciar um diálogo",
                "Evitar erros comuns ao abordar alguém em inglês",
            ]}
            takeaways={[
                "Quebrar o gelo (break the ice) não exige frases complicadas: cumprimento, comentário e pergunta já bastam.",
                "“Is this seat taken?” e “Are you new here?” funcionam em muitas situações.",
                "“Sit” é o verbo sentar. “Seat” é o assento.",
                "Comece pelo seu nome e evite perguntas muito pessoais, como a idade.",
            ]}
            related={[
                {
                    label: "Saying Hello: Common Greetings",
                    href: `${PREV_TOPIC}/common-greetings`,
                    description: "Revise os cumprimentos mais comuns antes de puxar assunto.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${HUB}/asking-simple-questions`,
                    description: "Aprenda a fazer perguntas simples para manter a conversa.",
                },
            ]}
        >
            <IntroCard title="Por que é difícil começar uma conversa?">
                <p>
                    Muita gente sabe frases em inglês, mas trava na hora de dar o primeiro passo.
                    A boa notícia é que quebrar o gelo (<em>break the ice</em>) não exige frases
                    complicadas: um cumprimento, um comentário simples e uma pergunta já bastam.
                </p>
                <p>
                    Nesta lição, você vai aprender frases prontas para começar uma conversa em
                    situações comuns, como numa aula, numa festa ou na fila do café.
                </p>
            </IntroCard>

            <StorySection>
                Imagine que você chega ao primeiro dia de um curso. A sala está cheia de pessoas
                que ainda não se conhecem. Você respira fundo, sorri e faz uma pergunta simples
                para a pessoa ao lado. Pronto: o gelo foi quebrado, e a conversa começa.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi! Is this seat taken?", "Oi! Este lugar está ocupado?"],
                    ["No, go ahead.", "Não, pode sentar."],
                    ["Thanks! I’m Chloe.", "Obrigada! Eu sou a Chloe."],
                    ["I’m Ben. Are you new here?", "Eu sou o Ben. Você é nova aqui?"],
                    ["Yes, it’s my first day.", "Sim, é o meu primeiro dia."],
                    ["Welcome! It’s a great class.", "Bem-vinda! É uma ótima turma."],
                ]}
            >
                Repare no caminho da conversa: Chloe começa com uma pergunta sobre a situação (o
                lugar), se apresenta e, em seguida, Ben continua com outra pergunta simples. Uma
                frase puxa a outra.
            </DialogueSection>

            <Observation>
                💡 O mais importante é começar. Uma frase simples e um sorriso valem mais do que
                uma frase perfeita que você nunca diz.
            </Observation>

            <LessonSection id="frases" title="Frases para quebrar o gelo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Quando usar", "Em português"]}
                    rows={[
                        ["Hi! How’s it going?", "Cumprimento informal com pergunta", "Oi! Como vão as coisas?"],
                        ["Is this seat taken?", "Em aula, café, ônibus ou evento", "Este lugar está ocupado?"],
                        ["Are you new here?", "Na escola, no trabalho ou em um grupo", "Você é novo(a) aqui?"],
                        ["It’s a nice day today!", "Para comentar o clima", "Que dia bonito hoje!"],
                        ["I like your bag!", "Para fazer um elogio simples", "Gostei da sua bolsa!"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="tres-passos" title="Três passos para começar" icon={Route}>
                <LessonTable
                    headers={["Passo", "O que fazer", "Exemplo"]}
                    rows={[
                        ["1", "Sorria e cumprimente", "Hi! / Hello!"],
                        ["2", "Faça um comentário ou um elogio", "It’s a nice day! / I like your bag!"],
                        ["3", "Faça uma pergunta simples", "Are you new here?"],
                    ]}
                />

                <p className="mt-4 mb-2 text-gray-700">Modelo para completar:</p>
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Hi! I like your ______. Are you new here?
                </p>
            </LessonSection>

            <MindTheGap
                intro={
                    <>
                        Em inglês, <strong>sit</strong> é o verbo sentar, e <strong>seat</strong> é o lugar
                        (o assento). Veja erros comuns ao puxar assunto:
                    </>
                }
                rows={[
                    ["Can I seat here?", "Can I sit here?", "“Sit” é o verbo para sentar-se. “Seat” é o assento."],
                    ["Hello. What is your name and your age?", "Hi! I’m Ana. What’s your name?", "Ao conhecer alguém, comece pelo seu nome e evite perguntas muito pessoais, como a idade."],
                    ["Are new here?", "Are you new here?", "O sujeito you não pode faltar na pergunta."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, conversar rapidamente com desconhecidos, em
                filas, cafés ou eventos, é visto como algo simpático (<em>small talk</em>). Não é
                preciso ter um assunto profundo: o objetivo é ser cordial.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Qual frase você pode usar para saber se um lugar está livre?",
                        answer: "Is this seat taken?",
                    },
                    {
                        prompt: "Corrija: “Can I seat here?”",
                        answer: "Can I sit here? “Sit” é o verbo sentar.",
                    },
                    {
                        prompt: "Complete a pergunta: ____ you new here?",
                        answer: "Are. “Are you new here?”",
                    },
                    {
                        prompt: "Escreva um comentário simples sobre o clima.",
                        answer: "Por exemplo: “It’s a nice day today!”. Outra opção: “It’s a hot day!”.",
                    },
                    {
                        prompt: "Quais são os três passos para quebrar o gelo?",
                        answer: "1) Sorrir e cumprimentar. 2) Fazer um comentário ou um elogio. 3) Fazer uma pergunta simples.",
                    },
                    {
                        prompt: "Escreva a frase que você usaria para começar uma conversa com alguém na sua aula de inglês.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! I’m Ana. Are you new here?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}