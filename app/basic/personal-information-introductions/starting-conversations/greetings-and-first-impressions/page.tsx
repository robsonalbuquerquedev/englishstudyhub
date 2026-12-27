import { ListChecks, UserCheck } from "lucide-react";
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

const HUB = "/basic/personal-information-introductions/starting-conversations";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "greetings-and-first-impressions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a cumprimentar alguém pela primeira vez em inglês: Nice to meet you, Pleased to meet you, os títulos Mr. e Ms. e como causar uma boa primeira impressão.",
});

const dialogue = [
    { speaker: "Mr. Lee", text: "Good morning. I'm Daniel Lee." },
    { speaker: "Maria", text: "Good morning, Mr. Lee. I'm Maria Santos. Nice to meet you." },
    { speaker: "Mr. Lee", text: "Nice to meet you too, Ms. Santos. Please, call me Daniel." },
    { speaker: "Maria", text: "Thank you, Daniel. Please, call me Maria." },
];

export default function GreetingsAndFirstImpressionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Aprenda a cumprimentar alguém pela primeira vez, em situações informais e formais, e a causar uma boa primeira impressão."
            objectives={[
                "Dizer que foi um prazer conhecer alguém, de forma informal e formal",
                "Usar os títulos Mr. e Ms. antes do sobrenome",
                "Diferenciar “meet” de “see” ao reencontrar alguém",
                "Conhecer atitudes que ajudam na primeira impressão",
            ]}
            takeaways={[
                "“Nice to meet you” serve em qualquer situação. “Pleased to meet you” e “It’s a pleasure to meet you” são mais formais.",
                "Para rever alguém, use “Nice to see you again”, e não “meet”.",
                "Mr. e Ms. vêm antes do sobrenome: Mr. Lee, Ms. Santos.",
                "Olhar nos olhos, sorrir e falar o nome com clareza ajudam na primeira impressão.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Please, thank you, excuse me e sorry para soar educado.",
                },
                {
                    label: "Saying Hello: Common Greetings",
                    href: `${PREV_TOPIC}/common-greetings`,
                    description: "Revise Hi, Hello e Good morning.",
                },
            ]}
        >
            <IntroCard title="A primeira impressão conta">
                <p>
                    Os primeiros segundos de uma conversa dizem muito sobre você. Um cumprimento
                    claro, um sorriso e, em alguns casos, um aperto de mão já passam educação e
                    segurança.
                </p>
                <p>
                    Nesta lição, você vai ver como cumprimentar alguém pela primeira vez em
                    situações informais e formais, e como usar títulos como <strong>Mr.</strong> e{" "}
                    <strong>Ms.</strong>.
                </p>
            </IntroCard>

            <StorySection>
                Você chega a uma reunião de trabalho e encontra uma pessoa nova. Você olha nos
                olhos, sorri, cumprimenta e diz o seu nome. Em poucos segundos, a outra pessoa já
                tem uma boa impressão sua.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Good morning. I’m Daniel Lee.", "Bom dia. Eu sou o Daniel Lee."],
                    ["Good morning, Mr. Lee. I’m Maria Santos. Nice to meet you.", "Bom dia, Sr. Lee. Eu sou a Maria Santos. Prazer em conhecê-lo."],
                    ["Nice to meet you too, Ms. Santos. Please, call me Daniel.", "Prazer em conhecê-la também, Sra. Santos. Por favor, me chame de Daniel."],
                    ["Thank you, Daniel. Please, call me Maria.", "Obrigada, Daniel. Por favor, me chame de Maria."],
                ]}
            >
                Repare que os dois começam de forma mais formal, com o título e o sobrenome. Depois,
                Daniel convida Maria a usar o primeiro nome com &ldquo;Please, call me Daniel&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Na dúvida entre formal e informal, comece de forma um pouco mais formal. A outra
                pessoa pode convidar você a usar o primeiro nome, como Daniel fez.
            </Observation>

            <LessonSection id="prazer" title="Como dizer que foi um prazer conhecer" icon={ListChecks}>
                <LessonTable
                    headers={["Expressão", "Tom", "Em português"]}
                    rows={[
                        ["Nice to meet you.", "Neutro, serve em qualquer situação", "Prazer em conhecer você."],
                        ["Good to meet you.", "Informal", "Bom conhecer você."],
                        ["Pleased to meet you.", "Um pouco mais formal", "Muito prazer."],
                        ["It’s a pleasure to meet you.", "Formal, comum em contextos profissionais", "É um prazer conhecê-lo(a)."],
                        ["Nice to see you again.", "Para quem você já conhece", "Bom ver você de novo."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="titulos" title="Títulos antes do sobrenome">
                <LessonTable
                    headers={["Título", "Quando usar", "Exemplo"]}
                    rows={[
                        ["Mr.", "Homens", "Mr. Lee"],
                        ["Ms.", "Mulheres, sem indicar estado civil (a opção mais usada e segura)", "Ms. Santos"],
                        ["Mrs.", "Mulheres casadas", "Mrs. Brown"],
                        ["Dr.", "Médicos(as) e doutores(as)", "Dr. Silva"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="atitudes" title="O que fazer na primeira vez" icon={UserCheck}>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Olhe nos olhos da pessoa e sorria.</li>
                    <li>Diga o seu nome com clareza, sem pressa.</li>
                    <li>Use a expressão de prazer adequada ao momento: informal ou formal.</li>
                    <li>Em situações formais, um aperto de mão costuma ser bem-vindo em muitos países.</li>
                </ul>
            </LessonSection>

            <MindTheGap
                intro={
                    <>
                        Use <strong>meet</strong> só na primeira vez. Para rever alguém, use{" "}
                        <strong>see</strong>. Veja erros comuns:
                    </>
                }
                rows={[
                    ["Nice to meet you again.", "Nice to see you again.", "“Meet” é para conhecer alguém pela primeira vez. Para rever, use “see”."],
                    ["Hello, Mr. Daniel.", "Hello, Mr. Lee.", "No inglês padrão, Mr. e Ms. vêm antes do sobrenome, e não só do primeiro nome."],
                    ["It’s a pleasure to meet.", "It’s a pleasure to meet you.", "Não esqueça o “you” no final: “to meet you”."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, o aperto de mão firme, com contato visual, é um
                cumprimento comum em primeiros encontros formais. Os costumes variam conforme o país
                e a situação, então observe como a outra pessoa se comporta.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Você conhece um(a) cliente pela primeira vez. Qual expressão formal pode usar?",
                        answer: "“It’s a pleasure to meet you.” ou “Pleased to meet you.”",
                    },
                    {
                        prompt: "Qual é a diferença entre “Nice to meet you” e “Nice to see you again”?",
                        answer: "“Meet” é para a primeira vez. “See you again” é para quem você já conhece.",
                    },
                    {
                        prompt: "Corrija: “Hello, Mr. Daniel.” (o sobrenome é Lee)",
                        answer: "Hello, Mr. Lee.",
                    },
                    {
                        prompt: "Qual título usar para uma mulher, sem indicar estado civil?",
                        answer: "Ms.",
                    },
                    {
                        prompt: "Complete: Nice to ____ you again.",
                        answer: "see. “Nice to see you again.”",
                    },
                    {
                        prompt: "Responda a “Nice to meet you.”",
                        answer: "“Nice to meet you too.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}