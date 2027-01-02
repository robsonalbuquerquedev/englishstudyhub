import { HeartPulse, Thermometer } from "lucide-react";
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

const HUB = "/basic/restaurants-health-leisure/talking-about-health-and-feelings";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SLUG = "symptoms-and-illnesses";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de sintomas e doenças comuns em inglês: headache, sore throat, cough, cold, flu e fever, com I have e I feel, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Jo", text: "You look tired. Are you OK?" },
    { speaker: "Ravi", text: "Not really. I have a headache and a sore throat." },
    { speaker: "Jo", text: "Oh no. Do you have a fever?" },
    { speaker: "Ravi", text: "I think so. I feel hot and dizzy." },
    { speaker: "Jo", text: "Maybe you have the flu." },
    { speaker: "Ravi", text: "I hope not!" },
];

export default function SymptomsAndIllnessesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda a descrever sintomas e a falar de doenças comuns em inglês, de forma simples e clara."
            objectives={[
                "Conhecer as dores e os sintomas mais comuns",
                "Usar I have + sintoma e I feel + adjetivo",
                "Conhecer doenças comuns, como cold e flu",
                "Evitar erros comuns, como I have flu (sem the)",
            ]}
            takeaways={[
                "Para dores: “I have a headache.”, “I have a stomachache.”, “I have a toothache.”",
                "Para sintomas: “I have a fever.”, “I have a cough.”, “I have a sore throat.”",
                "Use “the” com “flu” (the flu) e “a” com “cold” (a cold).",
                "Para como você se sente: “I feel dizzy.”, “I feel weak.”",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“I’m sick” e “I’m tired” usam o verbo to be.",
                },
                {
                    label: "Meals of the Day",
                    href: `${FAG}/meals-of-the-day`,
                    description: "Revise “I’m hungry”, “I’m thirsty” e outras formas de dizer como você está.",
                },
            ]}
        >
            <IntroCard title="Quando algo não vai bem">
                <p>
                    Tanto para dizer a um colega que você está doente quanto para explicar o que sente a um
                    médico, você precisa de palavras simples para descrever sintomas. Em inglês, a maior
                    parte deles usa uma estrutura com <strong>have</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender os sintomas e as doenças mais comuns e como falar deles.
                </p>
            </IntroCard>

            <StorySection>
                Jo percebe que o colega está com cara de cansado e pergunta se ele está bem. Ravi conta que
                tem dor de cabeça, dor de garganta e se sente tonto. Jo sugere que pode ser gripe. A conversa
                usa exatamente as frases desta lição.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["You look tired. Are you OK?", "Você parece cansado. Está bem?"],
                    ["Not really. I have a headache and a sore throat.", "Na verdade, não. Eu estou com dor de cabeça e dor de garganta."],
                    ["Oh no. Do you have a fever?", "Ah, não. Você está com febre?"],
                    ["I think so. I feel hot and dizzy.", "Acho que sim. Eu sinto calor e tontura."],
                    ["Maybe you have the flu.", "Talvez você esteja com gripe."],
                    ["I hope not!", "Espero que não!"],
                ]}
            >
                Repare que o inglês diz <strong>I have</strong> um sintoma (&ldquo;I have a headache&rdquo;) e{" "}
                <strong>I feel</strong> uma sensação (&ldquo;I feel dizzy&rdquo;). Em português, usamos
                &ldquo;estar com&rdquo; para os dois.
            </DialogueSection>

            <Observation>
                💡 Para dores, o inglês usa a palavra <strong>ache</strong> junto com a parte do corpo:{" "}
                <em>head</em> + <em>ache</em> = <strong>headache</strong>. Também existem{" "}
                <em>stomachache</em>, <em>toothache</em> e <em>backache</em>.
            </Observation>

            <LessonSection id="dores" title="Dores" icon={HeartPulse}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["I have a headache.", "Eu estou com dor de cabeça."],
                        ["I have a stomachache.", "Eu estou com dor de estômago."],
                        ["I have a toothache.", "Eu estou com dor de dente."],
                        ["I have a backache.", "Eu estou com dor nas costas."],
                        ["I have a sore throat.", "Eu estou com dor de garganta."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="sintomas" title="Sintomas e doenças comuns" icon={Thermometer}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["a cough", "tosse"],
                        ["a cold", "resfriado"],
                        ["the flu", "gripe"],
                        ["a fever / a temperature", "febre"],
                        ["a runny nose", "nariz escorrendo"],
                        ["an allergy", "alergia"],
                        ["a rash", "alergia na pele, erupção"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="sensacoes" title="Como você se sente">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["I feel dizzy.", "Eu sinto tontura."],
                        ["I feel weak.", "Eu me sinto fraco(a)."],
                        ["I feel sick.", "Eu me sinto mal, com enjoo."],
                        ["I feel hot / cold.", "Eu sinto calor / frio."],
                        ["I’m tired.", "Eu estou cansado(a)."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “estar com” para quase tudo. Em inglês, cada caso tem a sua estrutura. Veja erros comuns:"
                rows={[
                    ["I have a pain of head.", "I have a headache.", "Para dor de cabeça, use a palavra “headache”."],
                    ["I have flu.", "I have the flu. / I have a cold.", "“Flu” leva “the”, e “cold” leva “a”."],
                    ["I am with fever.", "I have a fever.", "“Estar com febre” é “have a fever”, e não “be with”."],
                    ["My head hurt.", "My head hurts.", "Com uma só cabeça (singular), o verbo leva -s."],
                ]}
            />

            <CulturalNote>
                Em inglês americano, <strong>sick</strong> significa doente. No britânico, a palavra mais
                comum para doente é <strong>ill</strong>, e <strong>sick</strong> costuma significar
                enjoado ou com vontade de vomitar. Esta é uma aula de inglês e não substitui a orientação de
                um profissional de saúde: se os sintomas forem fortes ou durarem, procure atendimento
                médico.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu estou com dor de cabeça” em inglês?",
                        answer: "I have a headache.",
                    },
                    {
                        prompt: "Corrija: “I have flu.”",
                        answer: "I have the flu. (ou “I have a cold.”)",
                    },
                    {
                        prompt: "Corrija: “I am with fever.”",
                        answer: "I have a fever.",
                    },
                    {
                        prompt: "Corrija: “I have a pain of head.”",
                        answer: "I have a headache.",
                    },
                    {
                        prompt: "Como dizer “Eu sinto tontura” em inglês?",
                        answer: "I feel dizzy.",
                    },
                    {
                        prompt: "Escreva duas frases dizendo o que uma pessoa sente quando está resfriada.",
                        answer: "Resposta pessoal. Um exemplo: “I have a cold. I have a runny nose and a cough.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}