import { ListChecks, MessageCircle } from "lucide-react";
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
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "ordering-food-and-drinks";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a pedir comida e bebidas em inglês: Are you ready to order?, I’d like…, I’ll have…, a glass of water, That’s all e What do you recommend?, com exercícios.",
});

const dialogue = [
    { speaker: "Waiter", text: "Are you ready to order?" },
    { speaker: "Tom", text: "Yes. I'd like the grilled chicken, please." },
    { speaker: "Waiter", text: "Would you like anything to drink?" },
    { speaker: "Tom", text: "A glass of water and an orange juice, please." },
    { speaker: "Waiter", text: "And for you, ma'am?" },
    { speaker: "Ana", text: "I'll have the vegetable soup. Can I have it with bread?" },
    { speaker: "Waiter", text: "Of course. Anything else?" },
    { speaker: "Ana", text: "No, thank you. That's all." },
];

export default function OrderingFoodAndDrinksPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda a fazer o pedido completo em um restaurante: pratos, bebidas e o que dizer ao final."
            objectives={[
                "Entender as perguntas do garçom",
                "Pedir um prato e uma bebida com educação",
                "Pedir recomendação",
                "Finalizar o pedido com That’s all",
            ]}
            takeaways={[
                "O garçom pergunta: “Are you ready to order?” e “Anything to drink?”.",
                "Para pedir: “I’d like the chicken, please.” ou “I’ll have the soup.”",
                "Para bebidas: “a glass of water”, “a cup of coffee”, “a bottle of beer”.",
                "Para finalizar: “That’s all, thank you.”",
            ]}
            related={[
                {
                    label: "Meals of the Day",
                    href: `${FAG}/meals-of-the-day`,
                    description: "Revise as refeições e as frases com have e for breakfast.",
                },
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please e thank you, essenciais ao pedir.",
                },
            ]}
        >
            <IntroCard title="Fazendo o pedido">
                <p>
                    Pedir comida em inglês segue uma ordem quase sempre igual: o garçom pergunta se você já
                    escolheu, você diz o prato, depois a bebida, e ele confirma se é tudo. As frases são
                    curtas, mas precisam ser educadas.
                </p>
                <p>
                    Nesta lição, você vai aprender as frases mais usadas, do ponto de vista do cliente e do
                    garçom.
                </p>
            </IntroCard>

            <StorySection>
                Tom e Ana escolheram o que vão comer. O garçom volta à mesa, e cada um faz o pedido: ele
                pede frango grelhado e bebidas, e ela pede sopa com pão. No fim, os dois dizem que é tudo.
                Em menos de um minuto, o pedido está completo.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Are you ready to order?", "Vocês já escolheram?"],
                    ["Yes. I’d like the grilled chicken, please.", "Sim. Eu gostaria do frango grelhado, por favor."],
                    ["Would you like anything to drink?", "Vocês gostariam de alguma bebida?"],
                    ["A glass of water and an orange juice, please.", "Um copo de água e um suco de laranja, por favor."],
                    ["And for you, ma’am?", "E para a senhora?"],
                    ["I’ll have the vegetable soup. Can I have it with bread?", "Eu vou querer a sopa de legumes. Posso ter com pão?"],
                    ["Of course. Anything else?", "Claro. Mais alguma coisa?"],
                    ["No, thank you. That’s all.", "Não, obrigada. É só isso."],
                ]}
            >
                Repare em duas formas de pedir: &ldquo;<strong>I&rsquo;d like</strong>&rdquo; e &ldquo;
                <strong>I&rsquo;ll have</strong>&rdquo;. As duas são educadas e muito comuns. E note o final:
                &ldquo;That&rsquo;s all&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Ma&rsquo;am</strong>&rdquo; e &ldquo;<strong>sir</strong>&rdquo; são formas
                educadas de tratar quem você não conhece, principalmente nos Estados Unidos.
            </Observation>

            <LessonSection id="garcom" title="O que o garçom pergunta" icon={MessageCircle}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Are you ready to order?", "Vocês já escolheram?"],
                        ["Would you like anything to drink?", "Vocês gostariam de alguma bebida?"],
                        ["Still or sparkling water?", "Água sem gás ou com gás?"],
                        ["Anything else?", "Mais alguma coisa?"],
                        ["How is everything?", "Está tudo bem?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="cliente" title="O que você pode dizer" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’d like the chicken, please.", "Eu gostaria do frango, por favor."],
                        ["I’ll have the soup.", "Eu vou querer a sopa."],
                        ["Can I have a coffee, please?", "Posso tomar um café, por favor?"],
                        ["What do you recommend?", "O que você recomenda?"],
                        ["That’s all, thank you.", "É só isso, obrigado(a)."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="bebidas" title="Pedindo bebidas">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["a glass of water", "um copo de água"],
                        ["a cup of coffee / tea", "uma xícara de café / chá"],
                        ["a bottle of beer", "uma garrafa de cerveja"],
                        ["an orange juice", "um suco de laranja"],
                        ["a soda", "um refrigerante"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, pedir comida é direto. Em inglês, a estrutura e o tom importam. Veja erros comuns:"
                rows={[
                    ["I want the chicken.", "I’d like the chicken, please.", "“I want” soa direto demais. “I’d like” e “please” são mais educados."],
                    ["A glass of the water.", "A glass of water.", "“Water” é incontável, e não leva “the” nesse tipo de pedido."],
                    ["I take the soup.", "I’ll have the soup.", "Para pedir, use “have”, e não “take”."],
                ]}
            />

            <CulturalNote>
                Em muitos restaurantes de países de língua inglesa, o garçom volta à mesa pouco depois de
                servir a comida e pergunta &ldquo;How is everything?&rdquo;. A resposta esperada é curta:
                &ldquo;Everything is great, thank you.&rdquo; Se algo não estiver bem, é o melhor momento para
                avisar com educação.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como pedir educadamente o frango grelhado?",
                        answer: "I’d like the grilled chicken, please. (ou “I’ll have the grilled chicken.”)",
                    },
                    {
                        prompt: "Corrija: “I want the chicken.”",
                        answer: "I’d like the chicken, please.",
                    },
                    {
                        prompt: "Corrija: “A glass of the water.”",
                        answer: "A glass of water.",
                    },
                    {
                        prompt: "Corrija: “I take the soup.”",
                        answer: "I’ll have the soup.",
                    },
                    {
                        prompt: "O que significa “That’s all”?",
                        answer: "É só isso. É uma forma de dizer que o pedido terminou.",
                    },
                    {
                        prompt: "Escreva um pedido completo com um prato, uma bebida e “That’s all”.",
                        answer: "Resposta pessoal. Um exemplo: “I’d like the pasta, please. And a glass of water. That’s all, thank you.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}