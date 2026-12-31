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

const HUB = "/basic/daily-routine-food-clothing/clothes-and-shopping";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "shopping-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre compras em inglês: online ou na loja, I prefer…, free returns, refund e exchange, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Lu", text: "Where do you usually buy your clothes?" },
    { speaker: "Max", text: "I usually shop online. It's easier." },
    { speaker: "Lu", text: "Really? I prefer stores. I like to try things on." },
    { speaker: "Max", text: "That's true. But online stores have free returns." },
    { speaker: "Lu", text: "Do they? That's good to know." },
    { speaker: "Max", text: "Yes. If it doesn't fit, you can send it back." },
];

export default function ShoppingInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Junte tudo o que você aprendeu: conversas reais sobre compras, na loja e pela internet, e sobre as suas preferências."
            objectives={[
                "Falar dos seus hábitos de compra",
                "Comparar comprar online e na loja, com prefer",
                "Usar vocabulário de compras online: delivery, return, refund, exchange",
                "Combinar uma ida às compras com alguém",
            ]}
            takeaways={[
                "Para hábitos: “I usually shop online.” e “Where do you buy your clothes?”.",
                "Para preferência: “I prefer shopping online.” ou “I prefer to shop online.”",
                "Compras online: delivery, free shipping, return, refund e exchange.",
                "Para convidar: “Do you want to go shopping on Saturday?”",
            ]}
            related={[
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
                {
                    label: "Food and Groceries in Real Conversations",
                    href: `${FAG}/food-in-conversation`,
                    description: "Veja conversas reais sobre comida e supermercado.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre compras">
                <p>
                    Comprar é um assunto que todo mundo tem: onde você compra, o que prefere, o que acha de
                    comprar pela internet. É um tema ótimo para praticar o inglês com amigos e colegas.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas do tópico em conversas
                    naturais.
                </p>
            </IntroCard>

            <StorySection>
                Lu e Max trocam ideias sobre onde comprar roupa. Ele prefere a praticidade da internet, e
                ela gosta de experimentar na loja. Cada um explica o motivo, e um detalhe de troca grátis
                muda a opinião de Lu.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Where do you usually buy your clothes?", "Onde você costuma comprar as suas roupas?"],
                    ["I usually shop online. It’s easier.", "Eu costumo comprar pela internet. É mais fácil."],
                    ["Really? I prefer stores. I like to try things on.", "Sério? Eu prefiro lojas. Eu gosto de experimentar as coisas."],
                    ["That’s true. But online stores have free returns.", "É verdade. Mas as lojas online têm devolução grátis."],
                    ["Do they? That’s good to know.", "Têm? É bom saber."],
                    ["Yes. If it doesn’t fit, you can send it back.", "Sim. Se não servir, você pode devolver."],
                ]}
            >
                Repare em &ldquo;I <strong>prefer</strong> stores&rdquo; (preferência), em &ldquo;I like to try
                things on&rdquo; (gosto) e em &ldquo;If it doesn&rsquo;t fit…&rdquo; (condição simples).
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Do they?</strong>&rdquo; é uma reação curta que mostra interesse. Para
                &ldquo;it&rdquo;, seria &ldquo;Does it?&rdquo;, e, para &ldquo;you&rdquo;, &ldquo;Do
                you?&rdquo;. Ela repete o auxiliar da frase anterior.
            </Observation>

            <LessonSection id="habitos" title="Falando dos seus hábitos de compra" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Where do you buy your clothes?", "Onde você compra as suas roupas?"],
                        ["I usually shop online.", "Eu costumo comprar pela internet."],
                        ["I only buy clothes on sale.", "Eu só compro roupas em promoção."],
                        ["I love shopping.", "Eu adoro fazer compras."],
                        ["I don’t like shopping.", "Eu não gosto de fazer compras."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="preferencias" title="Preferências" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I prefer stores.", "Eu prefiro lojas."],
                        ["I prefer shopping online.", "Eu prefiro comprar pela internet."],
                        ["I prefer to shop in stores.", "Eu prefiro comprar em lojas."],
                        ["I prefer online shopping because it’s easier.", "Eu prefiro comprar online porque é mais fácil."],
                        ["Do you prefer online or in stores?", "Você prefere online ou em lojas?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="online" title="Compras online">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["online store", "loja virtual"],
                        ["delivery / free shipping", "entrega / frete grátis"],
                        ["size chart", "tabela de medidas"],
                        ["return", "devolução"],
                        ["refund", "reembolso"],
                        ["exchange", "troca"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="combinando" title="Combinando uma ida às compras">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Do you want to go shopping on Saturday?", "Você quer ir às compras no sábado?"],
                        ["Sure! What time?", "Claro! A que horas?"],
                        ["Let’s meet at the mall at two.", "Vamos nos encontrar no shopping às duas."],
                        ["Sorry, I’m busy. How about Sunday?", "Desculpe, estou ocupado. Que tal domingo?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “preferir comprar” e “comprar na internet” têm estruturas próprias. Veja erros comuns:"
                rows={[
                    ["I prefer shop online.", "I prefer shopping online. / I prefer to shop online.", "Depois de “prefer”, use -ing ou “to” + verbo."],
                    ["I buy clothes in the internet.", "I buy clothes online. / on the internet.", "Dizemos “online” ou “on the internet”, e não “in”."],
                    ["I like to shopping.", "I like shopping. / I like to shop.", "Com “like to”, use o verbo base. Com “like”, use -ing."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, as políticas de devolução costumam ser flexíveis, mas variam
                muito entre as lojas: leia sempre o prazo e se é preciso manter a etiqueta e o recibo.
                Também há épocas de grandes liquidações, como a <em>Black Friday</em> e as promoções de fim
                de ano. Comparar preços antes de comprar é um hábito comum.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar onde alguém costuma comprar roupas?",
                        answer: "Where do you usually buy your clothes?",
                    },
                    {
                        prompt: "Corrija: “I prefer shop online.”",
                        answer: "I prefer shopping online. (ou “I prefer to shop online.”)",
                    },
                    {
                        prompt: "Corrija: “I buy clothes in the internet.”",
                        answer: "I buy clothes online. (ou “on the internet”)",
                    },
                    {
                        prompt: "Corrija: “I like to shopping.”",
                        answer: "I like shopping. (ou “I like to shop.”)",
                    },
                    {
                        prompt: "Como dizer “Se não servir, você pode devolver” em inglês?",
                        answer: "If it doesn’t fit, you can send it back. (ou “return it”)",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você diz onde compra roupas e por que prefere esse lugar.",
                        answer: "Resposta pessoal. Um exemplo: “I usually shop in stores. I prefer to try things on.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}