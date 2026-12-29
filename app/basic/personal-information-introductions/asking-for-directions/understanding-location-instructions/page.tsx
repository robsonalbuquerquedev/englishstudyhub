import { ListChecks, MessageCircleQuestion } from "lucide-react";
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

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "understanding-location-instructions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a entender instruções de localização em inglês: go straight, turn left, on your right e como confirmar o que você entendeu, com exercícios.",
});

const dialogue = [
    { speaker: "Tom", text: "Go straight for two blocks." },
    { speaker: "Sara", text: "Two blocks. OK." },
    { speaker: "Tom", text: "Then turn right at the traffic light." },
    { speaker: "Sara", text: "Turn right at the traffic light." },
    { speaker: "Tom", text: "The pharmacy is on your left. You can't miss it." },
    { speaker: "Sara", text: "Great, thank you!" },
];

export default function UnderstandingLocationInstructionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Pedir o caminho é só metade do trabalho. Agora aprenda a entender a resposta e a confirmar o que você ouviu."
            objectives={[
                "Entender as instruções mais comuns: go straight, turn left e turn right",
                "Reconhecer expressões como “on your left” e “at the corner”",
                "Confirmar o que você entendeu repetindo as instruções",
                "Pedir que repitam ou mostrem no mapa quando precisar",
            ]}
            takeaways={[
                "As instruções mais comuns são “Go straight”, “Turn left” e “Turn right”.",
                "Use “on your left / on your right” para dizer de que lado algo fica.",
                "Repetir as instruções é uma ótima forma de confirmar que você entendeu.",
                "Se não entender, peça: “Could you repeat that, please?” ou “Can you show me on the map?”.",
            ]}
            related={[
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Veja outras frases para pedir que repitam e falem mais devagar.",
                },
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise Excuse me, please e thank you.",
                },
            ]}
        >
            <IntroCard title="Entender a resposta">
                <p>
                    Muita gente consegue perguntar o caminho em inglês, mas se perde na hora de entender a
                    resposta. A boa notícia é que as instruções mais comuns usam sempre as mesmas poucas
                    palavras.
                </p>
                <p>
                    Nesta lição, você vai aprender a reconhecer essas palavras e a confirmar o que ouviu.
                </p>
            </IntroCard>

            <StorySection>
                Sara pergunta o caminho para a farmácia e ouve uma sequência de instruções. Em vez de
                fingir que entendeu tudo, ela repete cada parte: &ldquo;Two blocks. OK.&rdquo; Assim, ela
                confirma que ouviu certo, e quem explicou sabe que está sendo entendido.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Go straight for two blocks.", "Siga em frente por dois quarteirões."],
                    ["Two blocks. OK.", "Dois quarteirões. Certo."],
                    ["Then turn right at the traffic light.", "Depois, vire à direita no semáforo."],
                    ["Turn right at the traffic light.", "Vire à direita no semáforo."],
                    ["The pharmacy is on your left. You can’t miss it.", "A farmácia fica à sua esquerda. Você não tem como errar."],
                    ["Great, thank you!", "Ótimo, obrigada!"],
                ]}
            >
                Repare que Sara repete as instruções com as mesmas palavras. Essa técnica ajuda a fixar
                o caminho e dá a chance de ser corrigida, se tiver entendido errado.
            </DialogueSection>

            <Observation>
                💡 Um <strong>block</strong> é um quarteirão. Em muitas cidades dos Estados Unidos, as
                distâncias são dadas em quarteirões: &ldquo;two blocks&rdquo;.
            </Observation>

            <LessonSection id="instrucoes" title="Instruções mais comuns" icon={ListChecks}>
                <LessonTable
                    headers={["Instrução", "Em português"]}
                    rows={[
                        ["Go straight.", "Siga em frente."],
                        ["Turn left.", "Vire à esquerda."],
                        ["Turn right.", "Vire à direita."],
                        ["Take the first street on the left.", "Pegue a primeira rua à esquerda."],
                        ["Cross the street.", "Atravesse a rua."],
                        ["Turn right at the traffic light.", "Vire à direita no semáforo."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="onde-fica" title="Dizendo onde algo fica">
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["It’s on your left.", "Fica à sua esquerda."],
                        ["It’s on your right.", "Fica à sua direita."],
                        ["It’s on the corner.", "Fica na esquina."],
                        ["You can’t miss it.", "Você não tem como errar."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="confirmar" title="Confirmando e pedindo ajuda" icon={MessageCircleQuestion}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Did you say left or right?", "Você disse esquerda ou direita?"],
                        ["Could you repeat that, please?", "Você poderia repetir, por favor?"],
                        ["Could you speak more slowly, please?", "Você poderia falar mais devagar, por favor?"],
                        ["Can you show me on the map?", "Você pode me mostrar no mapa?"],
                        ["I don’t understand.", "Eu não entendi."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas preposições do português não são as mesmas em inglês. Veja erros comuns:"
                rows={[
                    ["Turn to left.", "Turn left.", "Depois de “turn”, não se usa “to” antes de left ou right."],
                    ["It is in your left.", "It is on your left.", "Para esquerda e direita, use “on”."],
                    ["I understand not.", "I don’t understand.", "A negativa de understand usa don’t."],
                ]}
            />

            <CulturalNote>
                Os termos para ruas variam. Nos Estados Unidos, é comum ouvir &ldquo;block&rdquo; para
                medir distâncias na cidade. No Reino Unido, é mais comum falar em ruas (&ldquo;the second
                street&rdquo;) e em &ldquo;roundabouts&rdquo; (rotatórias). Ouvir palavras novas faz parte
                do aprendizado.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "O que significa “Turn left at the corner”?",
                        answer: "Vire à esquerda na esquina.",
                    },
                    {
                        prompt: "Corrija: “Turn to left.”",
                        answer: "Turn left.",
                    },
                    {
                        prompt: "Corrija: “It is in your right.”",
                        answer: "It is on your right.",
                    },
                    {
                        prompt: "Como pedir para a pessoa repetir a instrução?",
                        answer: "Could you repeat that, please?",
                    },
                    {
                        prompt: "O que significa “You can’t miss it”?",
                        answer: "Você não tem como errar (é fácil de achar).",
                    },
                    {
                        prompt: "Alguém diz “Go straight for two blocks”. Escreva uma resposta confirmando o que você entendeu.",
                        answer: "Two blocks. OK. (ou “Go straight for two blocks. Thank you!”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}