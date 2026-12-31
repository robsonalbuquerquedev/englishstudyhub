import { ListChecks, Store } from "lucide-react";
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
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const SLUG = "shopping-for-clothes";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a comprar roupas em inglês: I’m looking for…, Can I try this on?, Do you have it in a larger size?, fitting room e I’ll take it, com exercícios.",
});

const dialogue = [
    { speaker: "Clerk", text: "Hi! Can I help you?" },
    { speaker: "Rita", text: "Yes, I'm looking for a jacket." },
    { speaker: "Clerk", text: "What size do you wear?" },
    { speaker: "Rita", text: "Medium. Can I try this one on?" },
    { speaker: "Clerk", text: "Of course. The fitting room is over there." },
    { speaker: "Rita", text: "It's a little tight. Do you have a large?" },
    { speaker: "Clerk", text: "Let me check." },
];

export default function ShoppingForClothesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda a se virar em uma loja de roupas: dizer o que procura, experimentar e pedir outro tamanho."
            objectives={[
                "Dizer o que você procura e que está só olhando",
                "Pedir para experimentar uma peça",
                "Pedir outro tamanho ou outra cor",
                "Decidir a compra e perguntar sobre trocas",
            ]}
            takeaways={[
                "Para dizer o que procura: “I’m looking for a jacket.”",
                "Para experimentar: “Can I try this on?”, com o pronome no meio de try on.",
                "Para outro tamanho ou cor: “Do you have it in a larger size?”",
                "Para decidir: “I’ll take it.” Para perguntar sobre troca: “Can I return it?”",
            ]}
            related={[
                {
                    label: "At the Supermarket",
                    href: `${FAG}/at-the-supermarket`,
                    description: "Compare: as frases de uma loja de roupas e de um supermercado.",
                },
                {
                    label: "Buying Tickets and Paying the Fare",
                    href: `${GAC}/tickets-and-fares`,
                    description: "Revise “Can I pay by card?” e “How much is it?”.",
                },
            ]}
        >
            <IntroCard title="Na loja de roupas">
                <p>
                    Comprar roupa em outro país é uma situação em que o inglês faz diferença: você precisa
                    dizer o que procura, experimentar, pedir outro tamanho e decidir. As frases se repetem
                    em qualquer loja.
                </p>
                <p>
                    Nesta lição, você vai aprender o roteiro completo, da entrada ao caixa.
                </p>
            </IntroCard>

            <StorySection>
                Rita entra em uma loja procurando uma jaqueta. A atendente oferece ajuda, pergunta o
                tamanho, indica o provador e, quando a peça fica apertada, vai buscar um tamanho maior. Cada
                etapa tem uma frase pronta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi! Can I help you?", "Oi! Posso ajudar?"],
                    ["Yes, I’m looking for a jacket.", "Sim, eu estou procurando uma jaqueta."],
                    ["What size do you wear?", "Que tamanho você usa?"],
                    ["Medium. Can I try this one on?", "Médio. Posso experimentar esta?"],
                    ["Of course. The fitting room is over there.", "Claro. O provador é ali."],
                    ["It’s a little tight. Do you have a large?", "Está um pouco apertada. Vocês têm um G?"],
                    ["Let me check.", "Deixe-me verificar."],
                ]}
            >
                Repare em &ldquo;I&rsquo;m <strong>looking for</strong> a jacket&rdquo;, em &ldquo;try this one{" "}
                <strong>on</strong>&rdquo; e em &ldquo;a <strong>large</strong>&rdquo;: a loja entende o
                tamanho sem repetir a palavra &ldquo;jacket&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Se não quiser ajuda, diga: &ldquo;<strong>I&rsquo;m just looking, thanks.</strong>&rdquo;
                É uma resposta educada e muito comum.
            </Observation>

            <LessonSection id="atendimento" title="Frases do atendimento" icon={Store}>
                <LessonTable
                    headers={["Quem diz", "Frase", "Em português"]}
                    rows={[
                        ["Atendente", "Can I help you?", "Posso ajudar?"],
                        ["Cliente", "I’m looking for a jacket.", "Estou procurando uma jaqueta."],
                        ["Cliente", "I’m just looking, thanks.", "Estou só olhando, obrigado(a)."],
                        ["Atendente", "What size do you wear?", "Que tamanho você usa?"],
                        ["Atendente", "The fitting room is over there.", "O provador é ali."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="cliente" title="O que dizer como cliente" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Can I try this on?", "Posso experimentar isto?"],
                        ["It doesn’t fit.", "Não serve."],
                        ["Do you have it in a larger size?", "Vocês têm em um tamanho maior?"],
                        ["Do you have it in blue?", "Vocês têm na cor azul?"],
                        ["I’ll take it.", "Eu vou levar."],
                        ["Where can I pay?", "Onde eu pago?"],
                        ["Can I return it?", "Posso devolver?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="vocabulario-da-loja" title="Vocabulário da loja">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["store / shop", "loja"],
                        ["mall", "shopping"],
                        ["fitting room / changing room", "provador"],
                        ["cashier / checkout", "caixa"],
                        ["receipt", "recibo, nota"],
                        ["sale", "liquidação, promoção"],
                        ["return / exchange", "devolução / troca"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “experimentar” e “procurar” funcionam de forma direta. Em inglês, os verbos têm partículas. Veja erros comuns:"
                rows={[
                    ["Can I try on it?", "Can I try it on?", "Com o pronome (it, them), ele vai no meio do verbo: try it on."],
                    ["I’m looking a jacket.", "I’m looking for a jacket.", "Para “procurar”, use “look for”."],
                    ["Do you have in blue?", "Do you have it in blue?", "Falta o pronome “it”: have it in blue."],
                ]}
            />

            <CulturalNote>
                O provador é <strong>fitting room</strong> nos Estados Unidos e{" "}
                <strong>changing room</strong> no Reino Unido, e o shopping é <strong>mall</strong> ou{" "}
                <strong>shopping centre</strong>. Em muitas lojas, é possível devolver ou trocar a peça se
                você mantiver o recibo. Vale perguntar a política da loja antes de comprar.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Estou procurando uma jaqueta” em inglês?",
                        answer: "I’m looking for a jacket.",
                    },
                    {
                        prompt: "Corrija: “Can I try on it?”",
                        answer: "Can I try it on?",
                    },
                    {
                        prompt: "Corrija: “Do you have in blue?”",
                        answer: "Do you have it in blue?",
                    },
                    {
                        prompt: "Como dizer, com educação, que você está só olhando?",
                        answer: "I’m just looking, thanks.",
                    },
                    {
                        prompt: "Como perguntar se há um tamanho maior?",
                        answer: "Do you have it in a larger size?",
                    },
                    {
                        prompt: "Escreva uma pequena conversa entre você e um(a) atendente, com a pergunta sobre o tamanho e o pedido para experimentar.",
                        answer: "Resposta pessoal. Um exemplo: “I’m looking for a shirt.” / “What size do you wear?” / “Medium. Can I try it on?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}