import { Handshake, ListChecks } from "lucide-react";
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
const SLUG = "would-like-and-can-i-have";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a usar would like e Can I have…? em inglês: I’d like…, Would you like…?, Could I have…? e a diferença entre Would you like e Do you like, com exercícios.",
});

const dialogue = [
    { speaker: "Barista", text: "Hi! What would you like?" },
    { speaker: "Zoe", text: "Can I have a cappuccino, please?" },
    { speaker: "Barista", text: "Sure. Would you like it small, medium or large?" },
    { speaker: "Zoe", text: "Medium, please. And I'd like a slice of chocolate cake." },
    { speaker: "Barista", text: "Would you like anything else?" },
    { speaker: "Zoe", text: "No, that's all. Thanks!" },
];

export default function WouldLikeAndCanIHavePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda as duas estruturas mais usadas para pedir e oferecer em inglês: would like e Can I have…?"
            objectives={[
                "Usar I’d like e Would you like para pedir e oferecer",
                "Usar Can I have…? e Could I have…? para fazer pedidos",
                "Diferenciar Would you like de Do you like",
                "Usar I’d like to + verbo para dizer o que você quer fazer",
            ]}
            takeaways={[
                "“I’d like…” é uma forma educada de dizer o que você quer.",
                "“Would you like…?” é para oferecer. “Do you like…?” pergunta sobre gostos em geral.",
                "“Can I have…?” e “Could I have…?” servem para pedir. “Could” é um pouco mais educado.",
                "“I’d like to order” e “I’d like to book a table” usam to + verbo.",
            ]}
            related={[
                {
                    label: "Some, Any, Much and Many",
                    href: `${FAG}/some-any-much-many`,
                    description: "Veja por que oferecemos com some: “Would you like some water?”",
                },
                {
                    label: "Common Expressions for Friendly Talks",
                    href: `${SC}/common-friendly-expressions`,
                    description: "Revise I’d love to e outras respostas a convites.",
                },
            ]}
        >
            <IntroCard title="Would like: a forma educada de pedir">
                <p>
                    Em inglês, dizer &ldquo;I want&rdquo; para pedir algo funciona, mas pode soar direto
                    demais. Para ser educado, usamos <strong>would like</strong> e perguntas com{" "}
                    <strong>can</strong> ou <strong>could</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender a usar essas estruturas em restaurantes, cafés e em
                    qualquer situação em que precise pedir ou oferecer algo.
                </p>
            </IntroCard>

            <StorySection>
                Zoe entra em uma cafeteria e faz o pedido com duas estruturas diferentes: primeiro pergunta
                se pode ter um cappuccino, depois diz que gostaria de um pedaço de bolo. O atendente, por sua
                vez, pergunta o que ela gostaria e se quer mais alguma coisa.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi! What would you like?", "Oi! O que você gostaria?"],
                    ["Can I have a cappuccino, please?", "Posso tomar um cappuccino, por favor?"],
                    ["Sure. Would you like it small, medium or large?", "Claro. Você gostaria pequeno, médio ou grande?"],
                    ["Medium, please. And I’d like a slice of chocolate cake.", "Médio, por favor. E eu gostaria de uma fatia de bolo de chocolate."],
                    ["Would you like anything else?", "Você gostaria de mais alguma coisa?"],
                    ["No, that’s all. Thanks!", "Não, é só isso. Obrigada!"],
                ]}
            >
                Repare em quem usa cada estrutura: o atendente oferece com <strong>Would you like…?</strong>, e
                a cliente pede com <strong>Can I have…?</strong> e <strong>I&rsquo;d like…</strong>.
            </DialogueSection>

            <Observation>
                💡 <strong>I&rsquo;d like</strong> é a forma curta de <strong>I would like</strong>. Na fala,
                quase sempre usamos a forma curta.
            </Observation>

            <LessonSection id="would-like" title="Would like: pedir e oferecer" icon={Handshake}>
                <LessonTable
                    headers={["Estrutura", "Exemplo", "Em português"]}
                    rows={[
                        ["I’d like + substantivo", "I’d like a coffee, please.", "Eu gostaria de um café, por favor."],
                        ["I’d like to + verbo", "I’d like to order, please.", "Eu gostaria de fazer o pedido, por favor."],
                        ["Would you like + substantivo?", "Would you like some water?", "Você gostaria de um pouco de água?"],
                        ["Would you like to + verbo?", "Would you like to see the menu?", "Você gostaria de ver o cardápio?"],
                        ["What would you like?", "What would you like to drink?", "O que você gostaria de beber?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="can-i-have" title="Can I have…? e Could I have…?" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português", "Tom"]}
                    rows={[
                        ["Can I have the menu, please?", "Posso ver o cardápio, por favor?", "Comum e educado"],
                        ["Could I have some water, please?", "Poderia me dar um pouco de água, por favor?", "Um pouco mais educado"],
                        ["Can we have the bill, please?", "Podemos ter a conta, por favor?", "Comum e educado"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="would-like-vs-do-you-like" title="Would you like ou Do you like?">
                <LessonTable
                    headers={["Pergunta", "O que pergunta", "Resposta possível"]}
                    rows={[
                        ["Would you like a coffee?", "Uma oferta: você quer agora?", "Yes, please. / No, thank you."],
                        ["Do you like coffee?", "Gosto em geral", "Yes, I do. / No, I don’t."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “você gosta?” e “você gostaria?” são parecidos, mas em inglês têm funções diferentes. Veja erros comuns:"
                rows={[
                    ["Do you like a coffee? (para oferecer)", "Would you like a coffee?", "Para oferecer, use “Would you like…?”. “Do you like…?” pergunta sobre gosto geral."],
                    ["Would you like come?", "Would you like to come?", "Depois de “would like”, use “to” antes do verbo."],
                    ["I’d like that you bring me the menu.", "Could you bring me the menu, please?", "Em inglês, use “Could you…?”, e não “I’d like that you…”."],
                ]}
            />

            <CulturalNote>
                Para aceitar uma oferta, diga &ldquo;Yes, please.&rdquo;. Para recusar com educação, diga
                &ldquo;No, thank you.&rdquo;. Responder só &ldquo;No&rdquo; ou &ldquo;Yes&rdquo; pode soar
                seco. Em inglês, &ldquo;please&rdquo; e &ldquo;thank you&rdquo; fazem parte da resposta, mesmo
                em situações rápidas.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como oferecer café a um convidado, com educação?",
                        answer: "Would you like a coffee?",
                    },
                    {
                        prompt: "Corrija: “Do you like a coffee?” (para oferecer)",
                        answer: "Would you like a coffee?",
                    },
                    {
                        prompt: "Corrija: “Would you like come?”",
                        answer: "Would you like to come?",
                    },
                    {
                        prompt: "Corrija: “I’d like that you bring me the menu.”",
                        answer: "Could you bring me the menu, please?",
                    },
                    {
                        prompt: "Como dizer “Eu gostaria de fazer o pedido” em inglês?",
                        answer: "I’d like to order, please.",
                    },
                    {
                        prompt: "Escreva um pedido com “Can I have…?” e uma oferta com “Would you like…?”.",
                        answer: "Resposta pessoal. Um exemplo: “Can I have a glass of water, please?” e “Would you like some more bread?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}