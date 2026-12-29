import { ListChecks, ListOrdered } from "lucide-react";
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
const SLUG = "giving-simple-directions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a dar direções simples em inglês: go straight, turn left, walk past, first, then e finally, e como responder quando você não sabe, com exercícios.",
});

const dialogue = [
    { speaker: "Hana", text: "Excuse me, how do I get to the train station?" },
    { speaker: "Chris", text: "Go straight for two blocks." },
    { speaker: "Chris", text: "Then turn left at the bank." },
    { speaker: "Hana", text: "Turn left at the bank." },
    { speaker: "Chris", text: "Walk past the park, and the station is on your right." },
    { speaker: "Hana", text: "Thank you very much!" },
    { speaker: "Chris", text: "No problem. Have a nice trip!" },
];

export default function GivingSimpleDirectionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Agora você troca de lado: aprenda a dar direções claras e fáceis de seguir, em poucos passos."
            objectives={[
                "Dar instruções simples com go, turn, walk, take e cross",
                "Usar first, then, after that e finally para organizar os passos",
                "Usar pontos de referência, como um banco ou um parque",
                "Responder com educação quando você não sabe o caminho",
            ]}
            takeaways={[
                "Uma boa direção tem poucos passos, na ordem certa.",
                "Use go, turn, walk, take e cross, com detalhes como “for two blocks” e “at the corner”.",
                "First, then, after that e finally deixam as instruções claras.",
                "Se não souber, diga: “Sorry, I don’t know.” ou “I’m not from here.”",
            ]}
            related={[
                {
                    label: "Asking for Directions Politely",
                    href: `${HUB}/asking-for-directions-politely`,
                    description: "Veja a conversa pelo lado de quem pergunta.",
                },
                {
                    label: "Understanding Location Instructions",
                    href: `${HUB}/understanding-location-instructions`,
                    description: "Revise as instruções mais comuns e como confirmar.",
                },
            ]}
        >
            <IntroCard title="Agora é a sua vez de ajudar">
                <p>
                    Dar direções em inglês parece difícil, mas, na prática, usamos sempre os mesmos
                    verbos e a mesma ordem. O segredo é ser simples: poucos passos, em sequência, com
                    pontos de referência.
                </p>
                <p>
                    Nesta lição, você vai aprender a montar direções claras e a responder, com educação,
                    quando não souber ajudar.
                </p>
            </IntroCard>

            <StorySection>
                Chris está na rua quando uma turista pergunta como chegar à estação. Ele pensa no
                caminho e fala um passo de cada vez, usando o banco e o parque como referência. A turista
                repete a instrução para confirmar e segue tranquila.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, how do I get to the train station?", "Com licença, como eu chego à estação de trem?"],
                    ["Go straight for two blocks.", "Siga em frente por dois quarteirões."],
                    ["Then turn left at the bank.", "Depois, vire à esquerda no banco."],
                    ["Turn left at the bank.", "Vire à esquerda no banco."],
                    ["Walk past the park, and the station is on your right.", "Passe pelo parque, e a estação fica à sua direita."],
                    ["Thank you very much!", "Muito obrigada!"],
                    ["No problem. Have a nice trip!", "Sem problema. Boa viagem!"],
                ]}
            >
                Repare que Chris dá uma informação de cada vez e usa referências visíveis (o banco, o
                parque). Isso torna a direção fácil de seguir.
            </DialogueSection>

            <Observation>
                💡 Prefira poucos passos. Se o caminho for muito longo, diga só o começo e sugira que a
                pessoa pergunte de novo mais adiante.
            </Observation>

            <LessonSection id="partes" title="As partes de uma direção" icon={ListChecks}>
                <LessonTable
                    headers={["Verbo", "Detalhe", "Exemplo"]}
                    rows={[
                        ["Go / Walk", "straight, for two blocks, past the park", "Go straight for two blocks."],
                        ["Turn", "left / right, at the corner, at the traffic light", "Turn left at the traffic light."],
                        ["Take", "the first / second street on the left or right", "Take the second street on the right."],
                        ["Cross", "the street, the bridge", "Cross the bridge."],
                        ["It’s", "on your left / right, next to…", "It’s on your right."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="sequencia" title="Organizando os passos" icon={ListOrdered}>
                <LessonTable
                    headers={["Palavra", "Em português"]}
                    rows={[
                        ["First", "Primeiro"],
                        ["Then", "Depois"],
                        ["After that", "Depois disso"],
                        ["Finally", "Por fim"],
                    ]}
                />

                <p className="mt-4 mb-2 text-gray-700">Um exemplo completo:</p>
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-gray-800 leading-relaxed">
                    <strong>First</strong>, go straight for two blocks. <strong>Then</strong>, turn left at the
                    bank. <strong>After that</strong>, walk past the park. <strong>Finally</strong>, the station
                    is on your right.
                </p>
            </LessonSection>

            <LessonSection id="numeros" title="Primeira, segunda, terceira rua">
                <LessonTable
                    headers={["Em inglês", "Em português", "Exemplo"]}
                    rows={[
                        ["first", "primeiro(a)", "Take the first street on the left."],
                        ["second", "segundo(a)", "Take the second street on the right."],
                        ["third", "terceiro(a)", "It’s the third building on your left."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="nao-sei" title="Quando você não sabe">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Sorry, I don’t know.", "Desculpe, eu não sei."],
                        ["I’m not from here.", "Eu não sou daqui."],
                        ["I’m not sure. Let’s ask someone.", "Não tenho certeza. Vamos perguntar a alguém."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Dar direções exige ordem e clareza. Veja erros comuns:"
                rows={[
                    ["Go straight on two blocks.", "Go straight for two blocks.", "Para dizer por quanto tempo ou distância você segue, use “for”: for two blocks."],
                    ["Take the street second.", "Take the second street.", "O número (ordinal) vem antes do substantivo."],
                    ["Go straight, turn left, walk past the park. (tudo sem conectores)", "First, go straight. Then, turn left. After that, walk past the park.", "Palavras como first, then e after that deixam a instrução clara e fácil de seguir."],
                ]}
            />

            <CulturalNote>
                Ao dar direções, em geral é melhor ser curto e usar referências que a pessoa consiga ver,
                como um banco, uma farmácia ou um semáforo. Evite nomes de ruas difíceis de pronunciar ou
                lembrar. Se a pessoa parecer confusa, repita com calma.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: Go straight ____ two blocks.",
                        answer: "for. “Go straight for two blocks.”",
                    },
                    {
                        prompt: "Corrija: “Take the street second.”",
                        answer: "Take the second street.",
                    },
                    {
                        prompt: "Como dizer “Vire à esquerda no banco” em inglês?",
                        answer: "Turn left at the bank.",
                    },
                    {
                        prompt: "Ordene em passos: “Finally, the station is on your right.” / “First, go straight.” / “Then, turn left.”",
                        answer: "First, go straight. Then, turn left. Finally, the station is on your right.",
                    },
                    {
                        prompt: "Como dizer, com educação, que você não sabe o caminho?",
                        answer: "Sorry, I don’t know. (ou “I’m not from here.”)",
                    },
                    {
                        prompt: "Escreva uma direção de três passos para chegar da sua casa a um lugar perto dela.",
                        answer: "Resposta pessoal. Um exemplo: “First, go straight for one block. Then, turn right at the corner. Finally, the bakery is on your left.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}