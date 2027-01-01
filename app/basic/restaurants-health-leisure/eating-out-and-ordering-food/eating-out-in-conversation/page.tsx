import { ListChecks, MessagesSquare } from "lucide-react";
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

const HUB = "/basic/restaurants-health-leisure/eating-out-and-ordering-food";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "eating-out-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais em restaurantes em inglês: Let’s share…, How’s your pasta?, The soup is cold, This isn’t what I ordered e elogios, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Ana", text: "Let's share an appetizer. What do you think?" },
    { speaker: "Leo", text: "Good idea. The nachos look great." },
    { speaker: "Ana", text: "Excuse me, the soup is cold. Could you heat it up, please?" },
    { speaker: "Waiter", text: "I'm so sorry. I'll bring another one." },
    { speaker: "Leo", text: "How's your pasta?" },
    { speaker: "Ana", text: "Delicious! Do you want to try some?" },
    { speaker: "Leo", text: "Yes, please. Thanks!" },
];

export default function EatingOutInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Junte tudo o que você aprendeu: conversas reais em um restaurante, entre amigos e com o garçom."
            objectives={[
                "Sugerir pratos e dividir comida com amigos",
                "Fazer uma reclamação educada",
                "Elogiar a comida e o atendimento",
                "Conversar à mesa com simpatia",
            ]}
            takeaways={[
                "Para sugerir: “Let’s share an appetizer.” e “What do you recommend?”",
                "Para reclamar com educação: “Excuse me, the soup is cold. Could you heat it up, please?”",
                "Para elogiar: “It’s delicious.” e “Everything was great.”",
                "Para pedir as sobras para levar: “Can I have a box for the leftovers?”",
            ]}
            related={[
                {
                    label: "Food and Groceries in Real Conversations",
                    href: `${FAG}/food-in-conversation`,
                    description: "Veja conversas sobre comida em casa, com convidados.",
                },
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
            ]}
        >
            <IntroCard title="Conversando no restaurante">
                <p>
                    Um restaurante é um ótimo lugar para praticar inglês: você conversa com o garçom e com
                    quem está à mesa, sugere pratos, elogia a comida e, se preciso, reclama com educação.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas do tópico em conversas
                    naturais.
                </p>
            </IntroCard>

            <StorySection>
                Ana e Leo jantam juntos. Eles combinam de dividir uma entrada, e, quando a sopa chega fria,
                Ana avisa o garçom com educação. O problema é resolvido, e os dois voltam à conversa,
                elogiando o prato e provando a comida um do outro.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Let’s share an appetizer. What do you think?", "Vamos dividir uma entrada. O que você acha?"],
                    ["Good idea. The nachos look great.", "Boa ideia. Os nachos parecem ótimos."],
                    ["Excuse me, the soup is cold. Could you heat it up, please?", "Com licença, a sopa está fria. Você poderia esquentá-la, por favor?"],
                    ["I’m so sorry. I’ll bring another one.", "Sinto muito. Vou trazer outra."],
                    ["How’s your pasta?", "Como está o seu macarrão?"],
                    ["Delicious! Do you want to try some?", "Delicioso! Você quer provar um pouco?"],
                    ["Yes, please. Thanks!", "Sim, por favor. Obrigado!"],
                ]}
            >
                Repare na reclamação: Ana começa com &ldquo;Excuse me&rdquo;, diz o problema (&ldquo;the soup is
                cold&rdquo;) e faz um pedido com &ldquo;Could you…?&rdquo;. Essa ordem é educada e eficaz.
            </DialogueSection>

            <Observation>
                💡 Uma reclamação educada tem três partes: chamar a atenção, dizer o problema e pedir uma
                solução. Tom calmo e &ldquo;please&rdquo; fazem toda a diferença.
            </Observation>

            <LessonSection id="a-mesa" title="Conversando à mesa" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Let’s share an appetizer.", "Vamos dividir uma entrada."],
                        ["What do you recommend?", "O que você recomenda?"],
                        ["How’s your pasta?", "Como está o seu macarrão?"],
                        ["Do you want to try some?", "Você quer provar um pouco?"],
                        ["Can you pass the salt, please?", "Você pode passar o sal, por favor?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="reclamando" title="Reclamando com educação" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Excuse me, the soup is cold.", "Com licença, a sopa está fria."],
                        ["This isn’t what I ordered.", "Isto não é o que eu pedi."],
                        ["Could you heat it up, please?", "Você poderia esquentar, por favor?"],
                        ["Sorry to bother you, but…", "Desculpe incomodar, mas…"],
                        ["I’m sorry, we’re still waiting for our food.", "Desculpe, ainda estamos esperando a nossa comida."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="elogios" title="Elogios e despedida">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["The food is delicious.", "A comida está deliciosa."],
                        ["Everything was great, thank you.", "Tudo estava ótimo, obrigado(a)."],
                        ["Compliments to the chef!", "Meus elogios ao chef!"],
                        ["Can I have a box for the leftovers?", "Posso ter uma embalagem para levar as sobras?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Reclamar e elogiar em inglês exige algumas frases prontas. Veja erros comuns:"
                rows={[
                    ["The soup is cold, bring another.", "Excuse me, the soup is cold. Could you heat it up, please?", "Uma ordem direta soa ríspida. Use “Excuse me” e “Could you…?”."],
                    ["This is not what I asked.", "This isn’t what I ordered.", "O verbo do restaurante é “order”, e não “ask”."],
                    ["How is your food? — Is very good.", "It’s very good.", "Falta o sujeito it: it’s very good."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, é aceitável, e esperado, avisar o garçom quando algo não está
                certo. Muitos restaurantes trocam o prato sem problema. Levar as sobras para casa também é
                comum: pedir &ldquo;a box&rdquo; (ou &ldquo;a doggy bag&rdquo;, em linguagem informal) não é
                constrangedor.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como sugerir dividir uma entrada com um amigo?",
                        answer: "Let’s share an appetizer.",
                    },
                    {
                        prompt: "Corrija: “This is not what I asked.”",
                        answer: "This isn’t what I ordered.",
                    },
                    {
                        prompt: "Corrija: “The soup is cold, bring another.”",
                        answer: "Excuse me, the soup is cold. Could you heat it up, please?",
                    },
                    {
                        prompt: "Corrija: “How is your food? — Is very good.”",
                        answer: "It’s very good.",
                    },
                    {
                        prompt: "Como pedir uma embalagem para levar as sobras?",
                        answer: "Can I have a box for the leftovers?",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você avisa o garçom de um problema e recebe uma solução.",
                        answer: "Resposta pessoal. Um exemplo: “Excuse me, this isn’t what I ordered.” / “I’m so sorry. I’ll bring the right dish.” / “Thank you.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}