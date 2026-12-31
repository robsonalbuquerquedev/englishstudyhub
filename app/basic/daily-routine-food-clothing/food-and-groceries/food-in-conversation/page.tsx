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

const HUB = "/basic/daily-routine-food-clothing/food-and-groceries";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "food-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre comida em inglês: Help yourself, Would you like some more?, I’m allergic to…, It smells good, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Marco", text: "Dinner is ready! Please, help yourself." },
    { speaker: "Nina", text: "Thank you! It smells great." },
    { speaker: "Marco", text: "Would you like some more rice?" },
    { speaker: "Nina", text: "Just a little, please. I'm almost full." },
    { speaker: "Marco", text: "Do you like spicy food?" },
    { speaker: "Nina", text: "Yes, but I'm allergic to nuts." },
    { speaker: "Marco", text: "No problem. There are no nuts in this dish." },
];

export default function FoodInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Junte tudo o que você aprendeu: conversas reais sobre comida, em casa, com convidados, com amigos."
            objectives={[
                "Oferecer e aceitar comida com educação",
                "Elogiar uma refeição: It smells great, It’s delicious",
                "Falar de alergias e restrições alimentares",
                "Pedir algo à mesa com Could you pass…?",
            ]}
            takeaways={[
                "Para oferecer: “Would you like some more rice?”. Para aceitar: “Yes, please.” ou “Just a little.”",
                "Para elogiar: “It smells great.” e “It’s delicious.”",
                "Para alergia: “I’m allergic to nuts.”",
                "Depois de smell e taste, use adjetivo: “It smells good.”, e não “It smells well.”",
            ]}
            related={[
                {
                    label: "Meals of the Day",
                    href: `${HUB}/meals-of-the-day`,
                    description: "Revise as refeições e o uso de have, for breakfast e for dinner.",
                },
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre comida">
                <p>
                    Comer junto é uma das melhores situações para conversar. Você oferece comida, elogia o
                    prato, conta o que gosta e avisa o que não pode comer. Tudo isso exige frases simples,
                    mas educadas.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas do tópico em conversas
                    reais.
                </p>
            </IntroCard>

            <StorySection>
                Marco recebe uma colega para jantar. Ele convida para se servir, oferece mais arroz e
                pergunta se ela gosta de comida picante. Ela elogia o cheiro, recusa um pouco e avisa que
                tem alergia a nozes. A conversa mostra educação dos dois lados.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Dinner is ready! Please, help yourself.", "O jantar está pronto! Por favor, sirva-se."],
                    ["Thank you! It smells great.", "Obrigada! O cheiro está ótimo."],
                    ["Would you like some more rice?", "Você gostaria de mais arroz?"],
                    ["Just a little, please. I’m almost full.", "Só um pouco, por favor. Eu estou quase satisfeita."],
                    ["Do you like spicy food?", "Você gosta de comida picante?"],
                    ["Yes, but I’m allergic to nuts.", "Sim, mas eu sou alérgica a nozes."],
                    ["No problem. There are no nuts in this dish.", "Sem problema. Não há nozes neste prato."],
                ]}
            >
                Repare em &ldquo;<strong>some</strong> more rice&rdquo; (oferta), &ldquo;<strong>a
                little</strong>&rdquo; (incontável) e em &ldquo;<strong>help yourself</strong>&rdquo; (sirva-se).
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Help yourself</strong>&rdquo; é um convite para a pessoa se servir sozinha,
                sem cerimônia. Muito usado em casa, com amigos e convidados.
            </Observation>

            <LessonSection id="oferecendo" title="Oferecendo e aceitando" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Would you like some more?", "Você gostaria de mais?"],
                        ["Help yourself.", "Sirva-se."],
                        ["Yes, please.", "Sim, por favor."],
                        ["Just a little, please.", "Só um pouco, por favor."],
                        ["No, thank you. I’m full.", "Não, obrigado(a). Estou satisfeito(a)."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="elogios" title="Elogiando a comida" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["It smells great.", "O cheiro está ótimo."],
                        ["It tastes delicious.", "O sabor está delicioso."],
                        ["This is really good.", "Isto está muito bom."],
                        ["Can I have the recipe?", "Posso ficar com a receita?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="alergias" title="Alergias e restrições">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’m allergic to nuts.", "Eu sou alérgico(a) a nozes."],
                        ["I’m vegetarian.", "Eu sou vegetariano(a)."],
                        ["I don’t eat meat.", "Eu não como carne."],
                        ["Is there any milk in this dish?", "Tem leite neste prato?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="a-mesa" title="À mesa">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Could you pass the salt, please?", "Você poderia passar o sal, por favor?"],
                        ["Can I have some water, please?", "Posso ter um pouco de água, por favor?"],
                        ["Thank you for dinner.", "Obrigado(a) pelo jantar."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas estruturas de comida do português mudam em inglês. Veja erros comuns:"
                rows={[
                    ["It smells well.", "It smells good.", "Depois de smell e taste, use adjetivo (good, great), e não advérbio (well)."],
                    ["I’m allergic of nuts.", "I’m allergic to nuts.", "A preposição é “to”: allergic to."],
                    ["Pass me the salt.", "Could you pass the salt, please?", "Pedidos diretos, sem “please”, podem soar ríspidos."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, é comum perguntar sobre alergias e preferências antes de servir
                uma refeição. Também é bem recebido elogiar a comida e agradecer ao anfitrião. Em alguns
                encontros, como o <em>potluck</em> (cada convidado leva um prato), cada um contribui com uma
                receita.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como oferecer mais arroz a um convidado, com educação?",
                        answer: "Would you like some more rice?",
                    },
                    {
                        prompt: "Corrija: “It smells well.”",
                        answer: "It smells good.",
                    },
                    {
                        prompt: "Corrija: “I’m allergic of nuts.”",
                        answer: "I’m allergic to nuts.",
                    },
                    {
                        prompt: "Como pedir educadamente que passem o sal?",
                        answer: "Could you pass the salt, please?",
                    },
                    {
                        prompt: "O que significa “Help yourself”?",
                        answer: "Sirva-se, fique à vontade para se servir.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você oferece comida a um convidado e ele recusa com educação.",
                        answer: "Resposta pessoal. Um exemplo: “Would you like some more?” / “No, thank you. I’m full, but it’s delicious.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}