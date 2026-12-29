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

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "prepositions-of-place";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda as preposições de lugar em inglês: next to, between, in front of, across from, near, in, on e at, com exemplos de direções e exercícios.",
});

const dialogue = [
    { speaker: "Ana", text: "Where is the café?" },
    { speaker: "Jack", text: "It's next to the bank." },
    { speaker: "Ana", text: "Next to the bank?" },
    { speaker: "Jack", text: "Yes, between the bank and the bookstore." },
    { speaker: "Ana", text: "Oh, I see it! It's across from the park." },
    { speaker: "Jack", text: "That's right." },
];

export default function PrepositionsOfPlacePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Preposições de lugar dizem onde algo está em relação a outra coisa. Elas são a base para entender e dar qualquer direção."
            objectives={[
                "Usar next to, between, in front of, behind, across from e near",
                "Diferenciar in, on e at",
                "Descrever a posição de um lugar em relação a outro",
                "Evitar erros comuns com preposições",
            ]}
            takeaways={[
                "“Next to” é ao lado de, “between” é entre, “in front of” é em frente a e “behind” é atrás de.",
                "“Across from” (ou “opposite”) é do outro lado da rua.",
                "Use “on” com o nome da rua (on Green Street) e “at” com o endereço (at 25 Green Street).",
                "“Near” não leva “of”: “near the bank”.",
            ]}
            related={[
                {
                    label: "Talking About Where You Are From",
                    href: `${SC}/talking-about-origins`,
                    description: "Veja in, on e a posição de cidades e regiões.",
                },
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“It is next to the bank” usa o verbo to be.",
                },
            ]}
        >
            <IntroCard title="Onde as coisas estão">
                <p>
                    As preposições de lugar são pequenas palavras que mostram a posição de algo em relação
                    a outra coisa: ao lado, entre, em frente, atrás. Sem elas, é difícil dar ou entender
                    uma direção.
                </p>
                <p>
                    Nesta lição, você vai aprender as mais usadas e ver como aplicá-las ao descrever a
                    localização de um lugar.
                </p>
            </IntroCard>

            <StorySection>
                Ana procura um café e pergunta a um amigo onde fica. Ele responde com preposições:
                &ldquo;next to the bank&rdquo;, &ldquo;between the bank and the bookstore&rdquo;. Com
                poucas palavras, ela consegue imaginar o lugar e encontrá-lo.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Where is the café?", "Onde fica o café?"],
                    ["It’s next to the bank.", "Fica ao lado do banco."],
                    ["Next to the bank?", "Ao lado do banco?"],
                    ["Yes, between the bank and the bookstore.", "Sim, entre o banco e a livraria."],
                    ["Oh, I see it! It’s across from the park.", "Ah, eu estou vendo! Fica do outro lado do parque."],
                    ["That’s right.", "Isso mesmo."],
                ]}
            >
                Repare que Jack usa duas preposições para ser mais preciso: &ldquo;next to&rdquo; e
                &ldquo;between&rdquo;. Quanto mais exata a preposição, mais fácil é achar o lugar.
            </DialogueSection>

            <Observation>
                💡 &ldquo;In front of&rdquo; significa diante de algo, no mesmo lado. Já &ldquo;across
                from&rdquo; (ou &ldquo;opposite&rdquo;) significa do outro lado da rua.
            </Observation>

            <LessonSection id="preposicoes" title="Preposições de lugar mais comuns" icon={ListChecks}>
                <LessonTable
                    headers={["Preposição", "Significado", "Exemplo"]}
                    rows={[
                        ["next to", "ao lado de", "The bank is next to the café."],
                        ["between", "entre", "The café is between the bank and the bookstore."],
                        ["in front of", "em frente a", "The hotel is in front of the park."],
                        ["behind", "atrás de", "The parking lot is behind the hotel."],
                        ["across from / opposite", "do outro lado de", "The school is across from the park."],
                        ["near", "perto de", "The station is near here."],
                        ["on the corner", "na esquina", "The pharmacy is on the corner."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="in-on-at" title="In, on e at" icon={MapPin}>
                <LessonTable
                    headers={["Preposição", "Quando usar", "Exemplo"]}
                    rows={[
                        ["in", "Dentro de um espaço, uma cidade ou um país", "I’m in the park. She lives in Brazil."],
                        ["on", "Sobre uma superfície ou o nome de uma rua", "The book is on the table. The bank is on Green Street."],
                        ["at", "Um ponto específico ou um endereço", "I’m at the station. The shop is at 25 Green Street."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “perto de” e “na rua” parecem mais simples. Em inglês, cada preposição tem a sua forma. Veja erros comuns:"
                rows={[
                    ["The bank is in the street Green.", "The bank is on Green Street.", "Em inglês, o nome da rua vem antes de “Street”, e usamos “on”."],
                    ["The café is in front the bank.", "The café is in front of the bank.", "Não esqueça o “of”: in front of."],
                    ["The café is near of the bank.", "The café is near the bank.", "“Near” não leva “of”."],
                ]}
            />

            <CulturalNote>
                Em inglês, é comum descrever um lugar usando pontos de referência conhecidos, como um
                banco, um parque ou uma esquina. Em vez de dizer só o nome da rua, diga &ldquo;next to the
                bank&rdquo; ou &ldquo;across from the park&rdquo;: costuma ser mais fácil de entender.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: The café is ____ the bank and the bookstore. (entre)",
                        answer: "between.",
                    },
                    {
                        prompt: "Corrija: “The café is near of the bank.”",
                        answer: "The café is near the bank.",
                    },
                    {
                        prompt: "Corrija: “The hotel is in front the park.”",
                        answer: "The hotel is in front of the park.",
                    },
                    {
                        prompt: "Corrija: “The bank is in the street Green.”",
                        answer: "The bank is on Green Street.",
                    },
                    {
                        prompt: "Como dizer “do outro lado da rua” em inglês?",
                        answer: "Across from (ou “opposite”). Exemplo: “It’s across from the park.”",
                    },
                    {
                        prompt: "Escreva uma frase dizendo onde fica a sua casa ou o seu trabalho, usando uma preposição de lugar.",
                        answer: "Resposta pessoal. Um exemplo: “My house is next to a bakery.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}