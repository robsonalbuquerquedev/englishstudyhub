import { CreditCard, Ticket } from "lucide-react";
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

const HUB = "/basic/family-transportation-daily-life/getting-around-the-city";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "tickets-and-fares";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a comprar passagens em inglês: one-way, round-trip, How much is it?, Can I pay by card? e como entender o troco, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Ben", text: "Hi. One ticket to Central Station, please." },
    { speaker: "Clerk", text: "One-way or round-trip?" },
    { speaker: "Ben", text: "Round-trip, please. How much is it?" },
    { speaker: "Clerk", text: "It's twelve dollars." },
    { speaker: "Ben", text: "Can I pay by card?" },
    { speaker: "Clerk", text: "Yes, of course. Here's your ticket." },
    { speaker: "Ben", text: "Thank you!" },
];

export default function TicketsAndFaresPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Aprenda a comprar uma passagem, perguntar o preço e escolher a forma de pagamento em inglês."
            objectives={[
                "Pedir uma passagem de ida ou de ida e volta",
                "Perguntar quanto custa",
                "Perguntar e dizer a forma de pagamento",
                "Entender expressões como “Keep the change”",
            ]}
            takeaways={[
                "Para pedir: “One ticket to Central Station, please.”",
                "Tipos de passagem: one-way (ida) e round-trip (ida e volta).",
                "Para o preço: “How much is it?” ou “How much does it cost?”.",
                "Para pagar: “Can I pay by card?” e “in cash”.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please, thank you e outras palavras de cortesia.",
                },
                {
                    label: "Talking About Distance and Routes",
                    href: `${AFD}/talking-about-distance-and-routes`,
                    description: "Veja como falar de tempo de viagem e meios de transporte.",
                },
            ]}
        >
            <IntroCard title="Comprar a passagem">
                <p>
                    Comprar uma passagem é uma situação em que a conversa é curta e previsível. O que
                    você precisa saber é pedir, perguntar o preço e escolher como pagar.
                </p>
                <p>
                    Nesta lição, você vai aprender essas frases e o vocabulário de passagens e tarifas.
                </p>
            </IntroCard>

            <StorySection>
                Ben chega à bilheteria da estação. Ele sabe exatamente o que quer: uma passagem de ida e
                volta para a Estação Central. Com frases curtas e educadas, resolve tudo em menos de um
                minuto.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi. One ticket to Central Station, please.", "Oi. Uma passagem para a Estação Central, por favor."],
                    ["One-way or round-trip?", "Só ida ou ida e volta?"],
                    ["Round-trip, please. How much is it?", "Ida e volta, por favor. Quanto custa?"],
                    ["It’s twelve dollars.", "São doze dólares."],
                    ["Can I pay by card?", "Posso pagar no cartão?"],
                    ["Yes, of course. Here’s your ticket.", "Sim, claro. Aqui está a sua passagem."],
                    ["Thank you!", "Obrigado!"],
                ]}
            >
                Repare na ordem: Ben pede a passagem, escolhe o tipo, pergunta o preço e depois a forma de
                pagamento. Cada pergunta é curta e usa &ldquo;please&rdquo; ou &ldquo;thank you&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;Round-trip&rdquo; é a palavra usada nos Estados Unidos para ida e volta. No
                Reino Unido, é mais comum dizer &ldquo;return ticket&rdquo;.
            </Observation>

            <LessonSection id="tipos" title="Tipos de passagem" icon={Ticket}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["one-way ticket", "passagem só de ida"],
                        ["round-trip / return ticket", "passagem de ida e volta"],
                        ["day pass", "passe de um dia"],
                        ["monthly pass", "passe mensal"],
                        ["student discount", "desconto de estudante"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="preco-e-pagamento" title="Preço e pagamento" icon={CreditCard}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How much is the ticket?", "Quanto custa a passagem?"],
                        ["How much does it cost?", "Quanto custa?"],
                        ["It’s twelve dollars.", "São doze dólares."],
                        ["Can I pay by card?", "Posso pagar no cartão?"],
                        ["Can I pay in cash?", "Posso pagar em dinheiro?"],
                        ["Here’s your change.", "Aqui está o seu troco."],
                        ["Keep the change.", "Fique com o troco."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “quanto custa?” funciona de forma direta. Em inglês, a estrutura precisa de verbo. Veja erros comuns:"
                rows={[
                    ["How much costs the ticket?", "How much is the ticket? / How much does the ticket cost?", "Em inglês, “how much” precisa de “is” ou de “does … cost”."],
                    ["I want one ticket.", "One ticket, please. / I’d like one ticket, please.", "“I want” pode soar direto demais. “I’d like” e “please” são mais educados."],
                    ["I pay in the card.", "I pay by card.", "Para o cartão, usamos “by card” ou “with a card”, e não “in”."],
                ]}
            />

            <CulturalNote>
                Em muitas cidades, é comum comprar um cartão recarregável para usar no transporte
                público, em vez de bilhetes de papel. Em alguns lugares, o pagamento no ônibus é feito
                com o valor exato, em dinheiro, e o motorista não dá troco. Vale perguntar antes:
                &ldquo;Do I need exact change?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como pedir “Uma passagem de ida e volta, por favor” em inglês?",
                        answer: "One round-trip ticket, please. (no Reino Unido: “One return ticket, please.”)",
                    },
                    {
                        prompt: "Corrija: “How much costs the ticket?”",
                        answer: "How much is the ticket? ou How much does the ticket cost?",
                    },
                    {
                        prompt: "Corrija: “I pay in the card.”",
                        answer: "I pay by card.",
                    },
                    {
                        prompt: "O que significa “Keep the change”?",
                        answer: "Fique com o troco.",
                    },
                    {
                        prompt: "Como perguntar se você pode pagar em dinheiro?",
                        answer: "Can I pay in cash?",
                    },
                    {
                        prompt: "Escreva uma conversa curta em que você compra uma passagem e pergunta o preço.",
                        answer: "Resposta pessoal. Um exemplo: “One ticket to the airport, please.” / “That’s ten dollars.” / “Thank you!”",
                    },
                ]}
            />
        </LessonLayout>
    );
}