import { Car, ListChecks } from "lucide-react";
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
const SLUG = "taxis-and-rides";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a pegar um táxi ou uma carona em inglês: To the airport, please, How long does it take?, Can I pay by card? e Keep the change, com exercícios.",
});

const dialogue = [
    { speaker: "Driver", text: "Where to?" },
    { speaker: "Rita", text: "To the airport, please." },
    { speaker: "Driver", text: "Sure. Do you have any luggage?" },
    { speaker: "Rita", text: "Yes, one suitcase. How long does it take?" },
    { speaker: "Driver", text: "About thirty minutes, with no traffic." },
    { speaker: "Rita", text: "Great. Can I pay by card?" },
    { speaker: "Driver", text: "Yes, you can." },
];

export default function TaxisAndRidesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Aprenda a pegar um táxi ou uma carona por aplicativo em inglês: dizer o destino, perguntar o tempo e pagar."
            objectives={[
                "Dizer o destino ao motorista com educação",
                "Perguntar quanto tempo leva e quanto custa",
                "Pedir para parar, esperar ou deixar você em um lugar",
                "Pagar, pedir recibo e usar “Keep the change”",
            ]}
            takeaways={[
                "Para dizer o destino: “To the airport, please.”",
                "Para o tempo: “How long does it take?”. Para o preço: “How much is it?”.",
                "Para parar: “Please stop here.” ou “You can drop me off here.”",
                "“Keep the change” significa “fique com o troco”.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please e thank you, que fazem diferença em qualquer corrida.",
                },
                {
                    label: "Giving Simple Directions",
                    href: `${AFD}/giving-simple-directions`,
                    description: "Aprenda a dar direções ao motorista: turn left, go straight e stop here.",
                },
            ]}
        >
            <IntroCard title="Pegar um táxi ou uma carona">
                <p>
                    Táxis e aplicativos de transporte são uma opção prática em qualquer cidade. A conversa
                    com o motorista costuma ser curta: destino, tempo, preço e pagamento.
                </p>
                <p>
                    Nesta lição, você vai aprender as frases mais usadas, do embarque ao pagamento.
                </p>
            </IntroCard>

            <StorySection>
                Rita está atrasada para o voo e precisa chegar rápido ao aeroporto. Ela entra no táxi,
                diz o destino, pergunta quanto tempo leva e confirma que pode pagar no cartão. Tudo isso
                em poucas frases simples.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Where to?", "Para onde?"],
                    ["To the airport, please.", "Para o aeroporto, por favor."],
                    ["Sure. Do you have any luggage?", "Claro. Você tem alguma bagagem?"],
                    ["Yes, one suitcase. How long does it take?", "Sim, uma mala. Quanto tempo leva?"],
                    ["About thirty minutes, with no traffic.", "Cerca de trinta minutos, sem trânsito."],
                    ["Great. Can I pay by card?", "Ótimo. Posso pagar no cartão?"],
                    ["Yes, you can.", "Sim, pode."],
                ]}
            >
                Repare que o motorista pergunta &ldquo;Where to?&rdquo;, uma forma curta de &ldquo;Where do
                you want to go?&rdquo;. Rita responde só com o destino e o &ldquo;please&rdquo;.
            </DialogueSection>

            <Observation>
                💡 <strong>Luggage</strong> é a bagagem em geral, e é um substantivo sem plural. Dizemos
                &ldquo;one suitcase&rdquo; ou &ldquo;two bags&rdquo;, mas não &ldquo;luggages&rdquo;.
            </Observation>

            <LessonSection id="passageiro" title="O que dizer como passageiro" icon={Car}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["To the airport, please.", "Para o aeroporto, por favor."],
                        ["Could you take me to this address, please?", "Você poderia me levar a este endereço, por favor?"],
                        ["How much is it to the station?", "Quanto custa até a estação?"],
                        ["How long does it take?", "Quanto tempo leva?"],
                        ["Please stop here.", "Por favor, pare aqui."],
                        ["You can drop me off here.", "Você pode me deixar aqui."],
                        ["Could you wait here, please?", "Você poderia esperar aqui, por favor?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pagamento" title="Pagamento e recibo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Can I pay by card?", "Posso pagar no cartão?"],
                        ["Here you are.", "Aqui está."],
                        ["Keep the change.", "Fique com o troco."],
                        ["Can I have a receipt, please?", "Posso ter um recibo, por favor?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="aplicativo" title="Carona por aplicativo">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Are you Lucas?", "Você é o Lucas? (o motorista confirma o passageiro)"],
                        ["Yes, that’s me.", "Sim, sou eu."],
                        ["Is this my ride?", "Esta é a minha corrida?"],
                        ["Your driver is arriving.", "Seu motorista está chegando."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Pedir uma corrida exige um tom educado e uma estrutura clara. Veja erros comuns:"
                rows={[
                    ["Take me to the airport.", "To the airport, please. / Could you take me to the airport, please?", "Pedidos diretos, sem “please”, podem soar ríspidos."],
                    ["How much is the price?", "How much is it? / What’s the fare?", "“How much” já pergunta o preço, então não repita “price”."],
                    ["I want go to the airport.", "I want to go to the airport.", "Use “to” antes do verbo: want to go."],
                ]}
            />

            <CulturalNote>
                Nos Estados Unidos, é comum dar gorjeta ao motorista de táxi, geralmente uma porcentagem do
                valor da corrida. Em outros países, a gorjeta não é esperada. Na dúvida, pergunte ou
                observe os costumes locais. Ao usar aplicativos, confirme sempre o nome do motorista e a
                placa do carro antes de entrar.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer, com educação, que você quer ir ao aeroporto?",
                        answer: "To the airport, please. (ou “Could you take me to the airport, please?”)",
                    },
                    {
                        prompt: "Corrija: “How much is the price?”",
                        answer: "How much is it? (ou “What’s the fare?”)",
                    },
                    {
                        prompt: "Corrija: “I want go to the airport.”",
                        answer: "I want to go to the airport.",
                    },
                    {
                        prompt: "Como pedir ao motorista que pare?",
                        answer: "Please stop here.",
                    },
                    {
                        prompt: "O que significa “Keep the change”?",
                        answer: "Fique com o troco.",
                    },
                    {
                        prompt: "Escreva uma pergunta para saber quanto tempo leva uma corrida até o centro.",
                        answer: "How long does it take to get downtown? (ou “How long does it take?”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}