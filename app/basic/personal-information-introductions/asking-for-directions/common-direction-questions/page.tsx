import { ListChecks, Ruler } from "lucide-react";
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

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "common-direction-questions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda as perguntas mais comuns sobre direções em inglês: Where is…?, How do I get to…?, Is there…? e How far is it?, com respostas e exercícios.",
});

const dialogue = [
    { speaker: "Lucas", text: "Hi! Is there a supermarket near the hotel?" },
    { speaker: "Rachel", text: "Yes, there is. It's on Green Street." },
    { speaker: "Lucas", text: "Is it far from here?" },
    { speaker: "Rachel", text: "No, it isn't. It's about five minutes on foot." },
    { speaker: "Lucas", text: "How do I get there?" },
    { speaker: "Rachel", text: "Let me show you on the map." },
];

export default function CommonDirectionQuestionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Aprenda as perguntas que mais aparecem quando precisamos de ajuda para nos localizar, perguntar a distância ou saber se algo existe por perto."
            objectives={[
                "Perguntar onde fica um lugar e como chegar até ele",
                "Usar “Is there…?” e “Are there…?” para saber se algo existe por perto",
                "Perguntar e responder sobre distância",
                "Perguntar sobre o transporte para chegar a um lugar",
            ]}
            takeaways={[
                "“Where is…?” pergunta a localização. “How do I get to…?” pergunta o caminho.",
                "“Is there…?” e “Are there…?” perguntam se algo existe por perto.",
                "Para a distância: “Is it far?” e “How far is it?”.",
                "“On foot” significa “a pé”: “It’s five minutes on foot.”",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“Where is…?” e “Is it far?” usam o verbo to be.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise as palavras de pergunta where, how, which e what.",
                },
            ]}
        >
            <IntroCard title="Perguntas para se localizar">
                <p>
                    Na hora de pedir direções, a gente quase sempre faz o mesmo tipo de pergunta: onde
                    fica um lugar, como chegar, se é longe e se existe algo por perto.
                </p>
                <p>
                    Nesta lição, você vai aprender essas perguntas e as respostas mais comuns.
                </p>
            </IntroCard>

            <StorySection>
                Lucas acabou de chegar ao hotel e quer comprar algumas coisas. Na recepção, ele faz uma
                sequência de perguntas simples: tem um mercado por perto? É longe? Como chegar? Com três
                frases, ele já sabe o que fazer.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi! Is there a supermarket near the hotel?", "Oi! Tem um supermercado perto do hotel?"],
                    ["Yes, there is. It’s on Green Street.", "Sim, tem. Fica na Rua Green."],
                    ["Is it far from here?", "Fica longe daqui?"],
                    ["No, it isn’t. It’s about five minutes on foot.", "Não, não fica. São cerca de cinco minutos a pé."],
                    ["How do I get there?", "Como eu chego lá?"],
                    ["Let me show you on the map.", "Deixe-me mostrar no mapa."],
                ]}
            >
                Repare nas três perguntas de Lucas: existência (&ldquo;Is there…?&rdquo;), distância (&ldquo;Is
                it far?&rdquo;) e caminho (&ldquo;How do I get there?&rdquo;). Cada uma tem um tipo de
                resposta.
            </DialogueSection>

            <Observation>
                💡 Um mapa ajuda muito. Se não entender a explicação, você sempre pode pedir: &ldquo;Can you
                show me on the map?&rdquo;
            </Observation>

            <LessonSection id="perguntas" title="Perguntas mais comuns" icon={ListChecks}>
                <LessonTable
                    headers={["Pergunta", "Em português", "Tipo"]}
                    rows={[
                        ["Where is the museum?", "Onde fica o museu?", "Localização"],
                        ["How do I get to the airport?", "Como eu chego ao aeroporto?", "Caminho"],
                        ["Is it far from here?", "Fica longe daqui?", "Distância"],
                        ["How far is the station?", "A que distância fica a estação?", "Distância"],
                        ["Is there a bank near here?", "Tem um banco por aqui?", "Existência"],
                        ["Which bus goes to the beach?", "Qual ônibus vai para a praia?", "Transporte"],
                        ["What’s the nearest subway station?", "Qual é a estação de metrô mais próxima?", "Lugar mais próximo"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="existe" title="&ldquo;Is there…?&rdquo; e &ldquo;Are there…?&rdquo;">
                <p className="text-gray-700 leading-relaxed mb-4">
                    Para perguntar se existe algo, use <strong>Is there</strong> com uma coisa só e{" "}
                    <strong>Are there</strong> com mais de uma. As respostas curtas repetem o verbo.
                </p>

                <LessonTable
                    headers={["Pergunta", "Resposta curta (sim)", "Resposta curta (não)"]}
                    rows={[
                        ["Is there a bank near here?", "Yes, there is.", "No, there isn’t."],
                        ["Are there any restaurants nearby?", "Yes, there are.", "No, there aren’t."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="distancia" title="Respondendo sobre a distância" icon={Ruler}>
                <LessonTable
                    headers={["Resposta", "Em português"]}
                    rows={[
                        ["It’s not far.", "Não é longe."],
                        ["It’s five minutes on foot.", "São cinco minutos a pé."],
                        ["It’s about ten minutes by bus.", "São cerca de dez minutos de ônibus."],
                        ["It’s far from here.", "É longe daqui."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “tem” e “é longe?” funcionam sem sujeito. Em inglês, não. Veja erros comuns:"
                rows={[
                    ["There has a bank near here?", "Is there a bank near here?", "Para perguntar se existe algo, use “Is there…?” ou “Are there…?”, e não “has”."],
                    ["Is far?", "Is it far?", "O sujeito it é obrigatório."],
                    ["It’s five minutes by foot.", "It’s five minutes on foot.", "Em “a pé”, a expressão fixa em inglês é “on foot”."],
                ]}
            />

            <CulturalNote>
                O vocabulário muda um pouco entre os países. O metrô, por exemplo, é{" "}
                <strong>subway</strong> nos Estados Unidos e <strong>underground</strong> (ou{" "}
                <strong>tube</strong>) no Reino Unido. Se alguém usar uma palavra diferente da que você
                conhece, não se preocupe: pergunte &ldquo;What does… mean?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “Tem um banco por aqui?” em inglês?",
                        answer: "Is there a bank near here?",
                    },
                    {
                        prompt: "Corrija: “There has a bank near here?”",
                        answer: "Is there a bank near here? Usamos “Is there…?”, e não “has”.",
                    },
                    {
                        prompt: "Corrija: “Is far?”",
                        answer: "Is it far? O sujeito it é obrigatório.",
                    },
                    {
                        prompt: "Como perguntar “Como eu chego ao aeroporto?”",
                        answer: "How do I get to the airport?",
                    },
                    {
                        prompt: "Responda “não” a: “Is there a pharmacy near here?”",
                        answer: "No, there isn’t.",
                    },
                    {
                        prompt: "Escreva uma resposta dizendo que um lugar fica a dez minutos a pé.",
                        answer: "It’s ten minutes on foot.",
                    },
                ]}
            />
        </LessonLayout>
    );
}