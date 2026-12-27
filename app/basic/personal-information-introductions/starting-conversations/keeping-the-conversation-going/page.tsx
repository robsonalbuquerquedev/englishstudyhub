import { ListChecks, Repeat } from "lucide-react";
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
const SLUG = "keeping-the-conversation-going";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a manter uma conversa em inglês: responder, acrescentar um detalhe e devolver a pergunta, com reações como Really? e Me too!, e exercícios.",
});

const dialogue = [
    { speaker: "Alex", text: "Do you like music?" },
    { speaker: "Mia", text: "Yes, I do. I love pop music. What about you?" },
    { speaker: "Alex", text: "I like rock. Do you play an instrument?" },
    { speaker: "Mia", text: "Yes, I play the guitar." },
    { speaker: "Alex", text: "Really? That's cool! Tell me more." },
    { speaker: "Mia", text: "Well, I practice every day. It's my favorite hobby." },
];

export default function KeepingTheConversationGoingPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Responder não basta. Aprenda a dar um pouco mais de informação e a devolver a pergunta, para a conversa continuar."
            objectives={[
                "Usar a técnica “responder, acrescentar e perguntar”",
                "Reagir ao que a outra pessoa diz com Really?, That’s great! e Me too!",
                "Pedir mais detalhes com Tell me more",
                "Evitar respostas de uma palavra só",
            ]}
            takeaways={[
                "Para manter a conversa, responda, acrescente um detalhe e devolva a pergunta.",
                "Reações curtas, como “Really?” e “That’s interesting!”, mostram interesse.",
                "“Me too!” serve para dizer que você tem algo em comum.",
                "Em inglês, “That’s interesting” precisa do sujeito: não diga “Is interesting”.",
            ]}
            related={[
                {
                    label: "Asking Simple Questions",
                    href: `${HUB}/asking-simple-questions`,
                    description: "Revise as perguntas para manter o assunto vivo.",
                },
                {
                    label: "Your Name and Basic Information",
                    href: `${PREV_TOPIC}/basic-information`,
                    description: "Revise as informações básicas que você pode acrescentar às suas respostas.",
                },
            ]}
        >
            <IntroCard title="Responder não basta">
                <p>
                    Muita gente responde à pergunta e para por aí. Mas uma conversa precisa de dois
                    lados: quem responde, acrescenta e também pergunta.
                </p>
                <p>
                    Nesta lição, você vai aprender uma técnica simples para a conversa continuar e as
                    reações que mostram interesse.
                </p>
            </IntroCard>

            <StorySection>
                Mia responde que gosta de música. Se ela parasse aí, a conversa morreria. Mas ela
                acrescenta que ama pop e pergunta &ldquo;What about you?&rdquo;. Esse pequeno gesto
                mantém a conversa viva.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Do you like music?", "Você gosta de música?"],
                    ["Yes, I do. I love pop music. What about you?", "Sim, gosto. Eu adoro música pop. E você?"],
                    ["I like rock. Do you play an instrument?", "Eu gosto de rock. Você toca algum instrumento?"],
                    ["Yes, I play the guitar.", "Sim, eu toco violão."],
                    ["Really? That’s cool! Tell me more.", "Sério? Que legal! Conte-me mais."],
                    ["Well, I practice every day. It’s my favorite hobby.", "Bem, eu pratico todos os dias. É o meu hobby favorito."],
                ]}
            >
                Repare que Mia nunca responde só &ldquo;Yes&rdquo;. Ela sempre acrescenta algo e devolve a
                pergunta, e Alex reage com &ldquo;Really?&rdquo; e pede mais detalhes.
            </DialogueSection>

            <Observation>
                💡 Não existe número certo de perguntas. Observe se a outra pessoa também está
                participando e ajuste o ritmo.
            </Observation>

            <LessonSection id="tecnica" title="Responder, acrescentar e perguntar" icon={Repeat}>
                <LessonTable
                    headers={["Passo", "O que fazer", "Exemplo"]}
                    rows={[
                        ["1", "Responda à pergunta", "Yes, I do."],
                        ["2", "Acrescente um detalhe", "I love pop music."],
                        ["3", "Devolva a pergunta", "What about you?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="reacoes" title="Reações que mostram interesse" icon={ListChecks}>
                <LessonTable
                    headers={["Expressão", "Quando usar", "Em português"]}
                    rows={[
                        ["Really?", "Para mostrar surpresa ou interesse", "Sério? / É mesmo?"],
                        ["That’s great!", "Quando a notícia é boa", "Que ótimo!"],
                        ["That’s interesting!", "Para mostrar interesse", "Que interessante!"],
                        ["Me too!", "Quando você tem algo em comum", "Eu também!"],
                        ["Tell me more.", "Para pedir mais detalhes", "Conte-me mais."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas-de-continuacao" title="Perguntas para continuar">
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["What about you?", "E você?"],
                        ["Why do you like it?", "Por que você gosta disso?"],
                        ["Do you do it often?", "Você faz isso com frequência?"],
                        ["Can you tell me more?", "Você pode me contar mais?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Respostas muito curtas e frases sem sujeito deixam a conversa travada. Veja erros comuns:"
                rows={[
                    ["Yes. (e mais nada)", "Yes, I do. What about you?", "Respostas de uma palavra deixam a conversa parar. Acrescente um detalhe e devolva a pergunta."],
                    ["Is interesting.", "That’s interesting.", "O inglês precisa de um sujeito: that is → that’s."],
                    ["I too like music.", "Me too! / I like music too.", "No dia a dia, “Me too” é mais natural."],
                ]}
            />

            <CulturalNote>
                Em muitos contextos de língua inglesa, pequenas reações como &ldquo;Really?&rdquo; e
                &ldquo;Wow!&rdquo; são vistas como sinal de atenção e educação. Ficar em silêncio, sem
                reagir, pode parecer desinteresse.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como melhorar a resposta “Yes.” para a pergunta “Do you like music?”",
                        answer: "Por exemplo: “Yes, I do. I love pop music. What about you?”",
                    },
                    {
                        prompt: "O que dizer quando alguém conta algo de que você também gosta?",
                        answer: "Me too!",
                    },
                    {
                        prompt: "Corrija: “Is interesting.”",
                        answer: "That’s interesting. Precisamos do sujeito that.",
                    },
                    {
                        prompt: "Como pedir que a pessoa conte mais?",
                        answer: "Tell me more. (ou “Can you tell me more?”)",
                    },
                    {
                        prompt: "Complete: Do you like music? Yes, I ____.",
                        answer: "do. “Yes, I do.”",
                    },
                    {
                        prompt: "Escreva uma resposta completa, com três partes, para: “Do you like movies?”",
                        answer: "Resposta pessoal. Um exemplo: “Yes, I do. I love comedies. What about you?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}