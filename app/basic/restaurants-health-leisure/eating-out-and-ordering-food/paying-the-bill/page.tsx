import { ListChecks, Receipt } from "lucide-react";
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
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const CAS = "/basic/daily-routine-food-clothing/clothes-and-shopping";
const SLUG = "paying-the-bill";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a pagar a conta em um restaurante em inglês: Can we have the check?, together or separate, Is the tip included?, split the bill e It’s on me, com exercícios.",
});

const dialogue = [
    { speaker: "Rui", text: "Excuse me, can we have the check, please?" },
    { speaker: "Server", text: "Sure. Together or separate?" },
    { speaker: "Rui", text: "Together, please." },
    { speaker: "Server", text: "Here you are. The total is sixty-two dollars." },
    { speaker: "Rui", text: "Is the tip included?" },
    { speaker: "Server", text: "No, it isn't." },
    { speaker: "Rui", text: "OK. Can I pay by card?" },
    { speaker: "Server", text: "Of course." },
];

export default function PayingTheBillPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda a pedir a conta, a dividir o valor, a perguntar sobre a gorjeta e a pagar."
            objectives={[
                "Pedir a conta com educação",
                "Dizer se a conta é junta ou separada",
                "Perguntar se a gorjeta está incluída",
                "Dividir a conta e dizer que você paga",
            ]}
            takeaways={[
                "Para pedir a conta: “Can we have the check, please?” (EUA) ou “the bill” (Reino Unido).",
                "Para o pagamento: “Together or separate?”.",
                "Para a gorjeta: “Is the tip included?” ou “Is service included?”.",
                "Para dizer que você paga: “It’s on me.” ou “My treat.”",
            ]}
            related={[
                {
                    label: "Buying Tickets and Paying the Fare",
                    href: `${GAC}/tickets-and-fares`,
                    description: "Revise “Can I pay by card?” e “Keep the change”.",
                },
                {
                    label: "Asking for Prices and Sizes",
                    href: `${CAS}/prices-and-sizes`,
                    description: "Revise os números e como dizer preços.",
                },
            ]}
        >
            <IntroCard title="No fim da refeição">
                <p>
                    Terminada a refeição, é hora de pedir a conta. Em inglês, isso envolve decidir se a conta
                    é junta ou separada, ver se a gorjeta está incluída e escolher a forma de pagamento.
                </p>
                <p>
                    Nesta lição, você vai aprender as frases para resolver tudo isso com tranquilidade.
                </p>
            </IntroCard>

            <StorySection>
                Rui e os amigos terminaram de comer. Ele chama o garçom, pede a conta e decide que será
                uma só para a mesa. Antes de pagar, pergunta se a gorjeta está incluída. Como não está, ele a
                soma ao valor e paga no cartão.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, can we have the check, please?", "Com licença, podemos ter a conta, por favor?"],
                    ["Sure. Together or separate?", "Claro. Junta ou separada?"],
                    ["Together, please.", "Junta, por favor."],
                    ["Here you are. The total is sixty-two dollars.", "Aqui está. O total é sessenta e dois dólares."],
                    ["Is the tip included?", "A gorjeta está incluída?"],
                    ["No, it isn’t.", "Não, não está."],
                    ["OK. Can I pay by card?", "Certo. Posso pagar no cartão?"],
                    ["Of course.", "Claro."],
                ]}
            >
                Repare em &ldquo;<strong>Together or separate?</strong>&rdquo; (junta ou separada) e em
                &ldquo;<strong>Is the tip included?</strong>&rdquo;. Essas duas perguntas aparecem quase sempre
                no fim da refeição.
            </DialogueSection>

            <Observation>
                💡 <strong>Tip</strong> é a gorjeta. Em alguns lugares, há também o{" "}
                <strong>service charge</strong>, que é uma taxa de serviço já somada na conta.
            </Observation>

            <LessonSection id="pedindo-a-conta" title="Pedindo a conta" icon={Receipt}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Can we have the check, please?", "Podemos ter a conta, por favor? (EUA)"],
                        ["Can we have the bill, please?", "Podemos ter a conta, por favor? (Reino Unido)"],
                        ["Together or separate?", "Junta ou separada?"],
                        ["The total is sixty-two dollars.", "O total é sessenta e dois dólares."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pagando" title="Pagando e dividindo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Can I pay by card?", "Posso pagar no cartão?"],
                        ["Can we split the bill?", "Podemos dividir a conta?"],
                        ["We’re paying separately.", "Nós vamos pagar separado."],
                        ["It’s on me. / My treat.", "Eu pago. / É por minha conta."],
                        ["Keep the change.", "Fique com o troco."],
                        ["Can I have a receipt, please?", "Posso ter o recibo, por favor?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="gorjeta" title="Falando da gorjeta">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Is the tip included?", "A gorjeta está incluída?"],
                        ["Is service included?", "O serviço está incluído?"],
                        ["Is there a service charge?", "Tem taxa de serviço?"],
                        ["I’ll leave a tip.", "Eu vou deixar uma gorjeta."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “eu convido” e “a conta é separada” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["We pay separated.", "We’re paying separately.", "Use o advérbio “separately”, e não o adjetivo “separated”."],
                    ["The tip is included?", "Is the tip included?", "Na pergunta, o verbo “is” vem antes do sujeito."],
                    ["I invite you.", "It’s on me. / My treat.", "“Invite” não é usado para dizer que você paga a conta."],
                ]}
            />

            <CulturalNote>
                A gorjeta varia muito entre os países. Nos Estados Unidos, é esperada, e costuma ficar entre
                15% e 20% do valor da conta, porque os garçons dependem dela. No Reino Unido, muitos
                restaurantes já somam uma taxa de serviço (muitas vezes cerca de 10% a 12,5%), então vale
                olhar a conta. Em alguns países, como o Japão, a gorjeta geralmente não é esperada. Em
                dúvida, pergunte: &ldquo;Is service included?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como pedir a conta em um restaurante nos EUA?",
                        answer: "Can we have the check, please?",
                    },
                    {
                        prompt: "Corrija: “We pay separated.”",
                        answer: "We’re paying separately.",
                    },
                    {
                        prompt: "Corrija: “The tip is included?”",
                        answer: "Is the tip included?",
                    },
                    {
                        prompt: "Como dizer “Eu pago a conta” de forma natural?",
                        answer: "It’s on me. (ou “My treat.”)",
                    },
                    {
                        prompt: "O que significa “Keep the change”?",
                        answer: "Fique com o troco.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você pede a conta, escolhe conta junta ou separada e pergunta da gorjeta.",
                        answer: "Resposta pessoal. Um exemplo: “Can we have the bill, please?” / “Together or separate?” / “Separate, please. Is service included?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}