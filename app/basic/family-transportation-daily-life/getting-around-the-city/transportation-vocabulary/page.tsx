import { Bus, ListChecks } from "lucide-react";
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
const SLUG = "transportation-vocabulary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário de transporte em inglês: bus, train, subway, taxi e bike, os verbos take, ride, drive e catch, e como dizer como você chega ao trabalho.",
});

const dialogue = [
    { speaker: "Sofia", text: "How do you get to work, Daniel?" },
    { speaker: "Daniel", text: "I take the bus. And you?" },
    { speaker: "Sofia", text: "I ride my bike. It's faster." },
    { speaker: "Daniel", text: "Really? That's great exercise!" },
    { speaker: "Sofia", text: "Yes! It's cheap and healthy." },
];

export default function TransportationVocabularyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Antes de usar o transporte público em inglês, você precisa conhecer as palavras. Aprenda os meios de transporte e os verbos que usamos com eles."
            objectives={[
                "Conhecer os principais meios de transporte em inglês",
                "Usar os verbos take, drive, ride, walk e catch",
                "Dizer como você chega ao trabalho ou à escola",
                "Evitar erros comuns com “by” e com os verbos de transporte",
            ]}
            takeaways={[
                "Os meios de transporte mais comuns: bus, train, subway, taxi, car, bike e plane.",
                "Com transporte público, usamos “take”: “I take the bus”.",
                "Usamos “drive” com carro e “ride” com bicicleta e moto.",
                "Com “by”, não há artigo: “by bus”, e não “by the bus”.",
            ]}
            related={[
                {
                    label: "Talking About Distance and Routes",
                    href: `${AFD}/talking-about-distance-and-routes`,
                    description: "Veja by bus, on foot e como falar de tempo de deslocamento.",
                },
                {
                    label: "Places Around the City",
                    href: `${AFD}/places-around-the-city`,
                    description: "Aprenda os nomes de pontos de ônibus, estações e outros lugares.",
                },
            ]}
        >
            <IntroCard title="As palavras do dia a dia na rua">
                <p>
                    Todo dia usamos algum tipo de transporte, e falar sobre ele é um dos assuntos mais
                    comuns em qualquer conversa: &ldquo;Como você vem para o trabalho?&rdquo;.
                </p>
                <p>
                    Nesta lição, você vai aprender o nome dos meios de transporte e os verbos certos para
                    cada um.
                </p>
            </IntroCard>

            <StorySection>
                Sofia e Daniel são colegas de trabalho e se encontram na entrada do escritório. Como
                chegaram ali? Daniel pegou o ônibus, e Sofia veio de bicicleta. Essa pequena conversa usa
                exatamente o vocabulário desta aula.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How do you get to work, Daniel?", "Como você chega ao trabalho, Daniel?"],
                    ["I take the bus. And you?", "Eu pego o ônibus. E você?"],
                    ["I ride my bike. It’s faster.", "Eu vou de bicicleta. É mais rápido."],
                    ["Really? That’s great exercise!", "Sério? É um ótimo exercício!"],
                    ["Yes! It’s cheap and healthy.", "Sim! É barato e saudável."],
                ]}
            >
                Repare nos verbos: Daniel usa <strong>take</strong> com o ônibus, e Sofia usa{" "}
                <strong>ride</strong> com a bicicleta. A escolha do verbo depende do meio de transporte.
            </DialogueSection>

            <Observation>
                💡 &ldquo;How do you get to work?&rdquo; é uma pergunta muito comum. &ldquo;Get to&rdquo;
                significa &ldquo;chegar a&rdquo;.
            </Observation>

            <LessonSection id="meios" title="Meios de transporte" icon={Bus}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["bus", "ônibus"],
                        ["train", "trem"],
                        ["subway / underground", "metrô"],
                        ["tram / streetcar", "bonde"],
                        ["taxi / cab", "táxi"],
                        ["car", "carro"],
                        ["bike", "bicicleta"],
                        ["motorcycle", "moto"],
                        ["plane", "avião"],
                        ["ferry", "balsa"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pessoas-e-lugares" title="Pessoas e lugares">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["driver", "motorista"],
                        ["passenger", "passageiro(a)"],
                        ["bus stop", "ponto de ônibus"],
                        ["train station", "estação de trem"],
                        ["platform", "plataforma"],
                        ["ticket office", "bilheteria"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="verbos" title="Verbos com meios de transporte" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português", "Verbo"]}
                    rows={[
                        ["I take the bus.", "Eu pego o ônibus.", "take: transporte público ou táxi"],
                        ["I drive a car.", "Eu dirijo um carro.", "drive: carro, caminhão"],
                        ["I ride a bike.", "Eu ando de bicicleta.", "ride: bicicleta, moto, cavalo"],
                        ["I walk to school.", "Eu vou a pé para a escola.", "walk: andar"],
                        ["I catch the 8 o’clock train.", "Eu pego o trem das 8.", "catch: pegar um transporte com horário"],
                    ]}
                />

                <p className="mt-4 text-gray-700 leading-relaxed">
                    Você também pode usar <strong>go by</strong>: &ldquo;I go to work{" "}
                    <strong>by bus</strong>&rdquo; (Eu vou ao trabalho de ônibus).
                </p>
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “pegar” e “ir de” para quase tudo. Em inglês, o verbo muda conforme o transporte. Veja erros comuns:"
                rows={[
                    ["I go by the bus.", "I go by bus.", "Depois de “by”, não usamos artigo: by bus, by train, by car."],
                    ["I drive a bike.", "I ride a bike.", "Com bicicleta e moto, usamos “ride”. “Drive” é para carro."],
                    ["I go to work with the bus.", "I go to work by bus.", "Para o meio de transporte, use “by”, e não “with”."],
                ]}
            />

            <CulturalNote>
                Algumas palavras variam entre os países: o metrô é <strong>subway</strong> nos Estados
                Unidos e <strong>underground</strong> (ou <strong>tube</strong>, em Londres) no Reino
                Unido. O táxi pode ser <strong>taxi</strong> ou <strong>cab</strong>. Todas são
                corretas, e muita gente reconhece as duas formas.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Qual verbo você usa com “bus”: take, drive ou ride?",
                        answer: "Take. “I take the bus.”",
                    },
                    {
                        prompt: "Corrija: “I drive a bike.”",
                        answer: "I ride a bike. Com bicicleta, usamos “ride”.",
                    },
                    {
                        prompt: "Corrija: “I go by the bus.”",
                        answer: "I go by bus. Depois de “by”, não usamos artigo.",
                    },
                    {
                        prompt: "Como perguntar “Como você chega ao trabalho?” em inglês?",
                        answer: "How do you get to work?",
                    },
                    {
                        prompt: "Como se diz “ponto de ônibus” em inglês?",
                        answer: "Bus stop.",
                    },
                    {
                        prompt: "Escreva uma frase dizendo como você chega ao trabalho ou à escola.",
                        answer: "Resposta pessoal. Um exemplo: “I take the bus to work.” ou “I walk to school.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}