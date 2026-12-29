import { ListChecks, MapPin } from "lucide-react";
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
const SLUG = "routes-and-stops";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a perguntar sobre rotas e paradas em inglês: Does this bus stop at…?, Which stop should I get off at?, get on, get off e transfer, com exercícios.",
});

const dialogue = [
    { speaker: "Marco", text: "Excuse me, does this bus stop at the museum?" },
    { speaker: "Ms. Green", text: "Yes, it does. It's the fifth stop." },
    { speaker: "Marco", text: "Could you tell me when we get there?" },
    { speaker: "Ms. Green", text: "Sure. It's about ten minutes." },
    { speaker: "Marco", text: "Thank you!" },
];

export default function RoutesAndStopsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Aprenda a perguntar se o ônibus para onde você quer ir, em que parada descer e se precisa fazer baldeação."
            objectives={[
                "Perguntar se um ônibus ou trem para em um lugar",
                "Perguntar em que parada descer",
                "Usar get on, get off e transfer",
                "Pedir que avisem quando chegar a parada",
            ]}
            takeaways={[
                "Para saber se o ônibus para em um lugar: “Does this bus stop at the museum?”.",
                "Para saber onde descer: “Which stop should I get off at?”.",
                "Use “get on / get off” com transporte público e “get in / get out of” com carro e táxi.",
                "Para baldeação, diga “transfer” (EUA) ou “change” (Reino Unido).",
            ]}
            related={[
                {
                    label: "Asking for Directions Politely",
                    href: `${AFD}/asking-for-directions-politely`,
                    description: "Veja como usar “Could you tell me…?” com educação.",
                },
                {
                    label: "Understanding Location Instructions",
                    href: `${AFD}/understanding-location-instructions`,
                    description: "Revise as instruções e como confirmar o que você entendeu.",
                },
            ]}
        >
            <IntroCard title="Rotas e paradas">
                <p>
                    Mesmo sabendo o nome do lugar para onde vai, é importante confirmar se o ônibus certo
                    para lá e em que parada descer. Essas perguntas evitam que você vá longe demais.
                </p>
                <p>
                    Nesta lição, você vai aprender a perguntar tudo isso e a entender as respostas.
                </p>
            </IntroCard>

            <StorySection>
                Marco sobe em um ônibus com destino ao museu, mas não tem certeza de que a rota está
                certa. Em vez de ficar na dúvida, ele pergunta ao motorista se o ônibus para lá e pede que
                o avise na hora de descer.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, does this bus stop at the museum?", "Com licença, este ônibus para no museu?"],
                    ["Yes, it does. It’s the fifth stop.", "Sim, para. É a quinta parada."],
                    ["Could you tell me when we get there?", "Você poderia me avisar quando chegarmos lá?"],
                    ["Sure. It’s about ten minutes.", "Claro. São cerca de dez minutos."],
                    ["Thank you!", "Obrigado!"],
                ]}
            >
                Repare em &ldquo;Could you tell me when we get there?&rdquo;: depois de &ldquo;tell
                me&rdquo;, a frase segue a ordem normal (&ldquo;we get there&rdquo;). É a mesma estrutura de
                &ldquo;Could you tell me where the station is?&rdquo;.
            </DialogueSection>

            <Observation>
                💡 As respostas curtas para perguntas com &ldquo;does&rdquo; repetem o verbo: &ldquo;Yes,
                it does.&rdquo; e &ldquo;No, it doesn’t.&rdquo;
            </Observation>

            <LessonSection id="perguntas" title="Perguntas sobre rotas e paradas" icon={ListChecks}>
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["Does this bus stop at the museum?", "Este ônibus para no museu?"],
                        ["Is this the right bus for the airport?", "Este é o ônibus certo para o aeroporto?"],
                        ["Which stop should I get off at?", "Em que parada eu devo descer?"],
                        ["How many stops is it?", "Quantas paradas são?"],
                        ["Could you tell me when we get there?", "Você poderia me avisar quando chegarmos?"],
                        ["Do I need to transfer?", "Preciso fazer baldeação?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="respostas" title="Respostas comuns">
                <LessonTable
                    headers={["Resposta", "Em português"]}
                    rows={[
                        ["Yes, it does.", "Sim, para."],
                        ["No, it doesn’t. Take bus number 12.", "Não, não para. Pegue o ônibus número 12."],
                        ["It’s the third stop.", "É a terceira parada."],
                        ["Get off at Central Station.", "Desça na Estação Central."],
                        ["You need to transfer at Main Street.", "Você precisa fazer baldeação na Main Street."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="get-on-off" title="Get on, get off, get in e get out" icon={MapPin}>
                <LessonTable
                    headers={["Verbo", "Quando usar", "Exemplo"]}
                    rows={[
                        ["get on", "Subir em ônibus, trem, metrô ou avião", "Get on the bus at Main Street."],
                        ["get off", "Descer de ônibus, trem, metrô ou avião", "Get off at Central Station."],
                        ["get in", "Entrar em carro ou táxi", "Get in the taxi, please."],
                        ["get out of", "Sair de carro ou táxi", "I get out of the taxi."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “descer” e “parar” funcionam de forma direta. Em inglês, cada verbo tem a sua forma. Veja erros comuns:"
                rows={[
                    ["This bus stop at the museum?", "Does this bus stop at the museum?", "Com “this bus” (ele/it), a pergunta usa “does”."],
                    ["Which stop I get off?", "Which stop should I get off at?", "Falta o auxiliar “should” e a preposição “at” no final."],
                    ["I descend at Central Station.", "I get off at Central Station.", "“Descer” do ônibus é “get off”, e não “descend”."],
                ]}
            />

            <CulturalNote>
                Em ônibus de muitas cidades, você precisa avisar o motorista de que vai descer, apertando
                um botão ou puxando uma corda. Se estiver em dúvida, peça: &ldquo;Could you tell me when
                we get there?&rdquo;. Quem pergunta costuma receber ajuda.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar se um ônibus para no museu?",
                        answer: "Does this bus stop at the museum?",
                    },
                    {
                        prompt: "Corrija: “I descend at Central Station.”",
                        answer: "I get off at Central Station.",
                    },
                    {
                        prompt: "Corrija: “Which stop I get off?”",
                        answer: "Which stop should I get off at?",
                    },
                    {
                        prompt: "Complete: Get ____ the taxi, please. (entre no táxi)",
                        answer: "in. Com carro e táxi, usamos “get in”.",
                    },
                    {
                        prompt: "Como pedir que avisem quando chegarem à parada?",
                        answer: "Could you tell me when we get there?",
                    },
                    {
                        prompt: "Escreva uma pergunta para saber se precisa fazer baldeação.",
                        answer: "Do I need to transfer? (ou “Do I need to change buses?”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}