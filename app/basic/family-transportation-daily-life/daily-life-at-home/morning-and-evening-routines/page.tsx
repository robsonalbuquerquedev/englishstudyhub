import { Moon, Sunrise } from "lucide-react";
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

const HUB = "/basic/family-transportation-daily-life/daily-life-at-home";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const SLUG = "morning-and-evening-routines";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar da sua rotina da manhã e da noite em inglês: wake up, get dressed, have breakfast, go to bed, in the morning e at night, com exercícios.",
});

const dialogue = [
    { speaker: "Ben", text: "What's your morning routine like?" },
    { speaker: "Marta", text: "I wake up at six, then I take a shower and get dressed." },
    { speaker: "Ben", text: "Do you have breakfast at home?" },
    { speaker: "Marta", text: "Yes, I have coffee and toast. Then I leave home at seven." },
    { speaker: "Ben", text: "And in the evening?" },
    { speaker: "Marta", text: "I have dinner, watch TV and go to bed at ten." },
];

export default function MorningAndEveningRoutinesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda a contar o que você faz da hora em que acorda até a hora em que vai dormir."
            objectives={[
                "Usar os verbos da rotina da manhã e da noite",
                "Organizar a rotina com first, then, after that e finally",
                "Usar in the morning, in the evening e at night corretamente",
                "Usar before e after para ligar as ações",
            ]}
            takeaways={[
                "Manhã: wake up, get up, take a shower, brush my teeth, get dressed e have breakfast.",
                "Noite: have dinner, relax, watch TV e go to bed.",
                "Use “in the morning / in the afternoon / in the evening”, mas “at night”.",
                "Para refeições, use “have”: “I have breakfast at seven.”",
            ]}
            related={[
                {
                    label: "Telling the Time and Schedules",
                    href: `${GAC}/times-and-schedules`,
                    description: "Revise as horas e o uso de at, como em “at seven o’clock”.",
                },
                {
                    label: "Giving Simple Directions",
                    href: `${AFD}/giving-simple-directions`,
                    description: "Veja como first, then, after that e finally organizam uma sequência.",
                },
            ]}
        >
            <IntroCard title="Da manhã à noite">
                <p>
                    Contar a rotina é um dos assuntos mais comuns em qualquer conversa: a que horas você
                    acorda, o que faz de manhã, como termina o dia. Para isso, você precisa de alguns
                    verbos muito usados e de palavras que organizam a sequência.
                </p>
                <p>
                    Nesta lição, você vai aprender a contar a sua rotina do começo ao fim do dia.
                </p>
            </IntroCard>

            <StorySection>
                Marta explica a rotina dela a um colega. Ela fala em ordem: acorda, toma banho, se veste,
                toma café e sai de casa. À noite, jantar, TV e cama. A sequência clara facilita a
                compreensão de quem escuta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What’s your morning routine like?", "Como é a sua rotina da manhã?"],
                    ["I wake up at six, then I take a shower and get dressed.", "Eu acordo às seis, depois tomo banho e me visto."],
                    ["Do you have breakfast at home?", "Você toma café da manhã em casa?"],
                    ["Yes, I have coffee and toast. Then I leave home at seven.", "Sim, eu tomo café com torrada. Depois saio de casa às sete."],
                    ["And in the evening?", "E à noite?"],
                    ["I have dinner, watch TV and go to bed at ten.", "Eu janto, assisto à TV e vou dormir às dez."],
                ]}
            >
                Repare em &ldquo;<strong>have</strong> breakfast&rdquo; e &ldquo;<strong>have</strong> dinner&rdquo;: em inglês, usamos <em>have</em> com refeições. Repare também em &ldquo;
                <strong>then</strong>&rdquo;, que liga as ações na ordem.
            </DialogueSection>

            <Observation>
                💡 <strong>Wake up</strong> é parar de dormir (acordar). <strong>Get up</strong> é sair da
                cama (levantar). Você pode acordar às seis e se levantar às seis e meia.
            </Observation>

            <LessonSection id="manha" title="Rotina da manhã" icon={Sunrise}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["wake up", "acordar"],
                        ["get up", "levantar da cama"],
                        ["take a shower", "tomar banho"],
                        ["brush my teeth", "escovar os dentes"],
                        ["get dressed", "se vestir"],
                        ["have breakfast", "tomar café da manhã"],
                        ["leave home", "sair de casa"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="noite" title="Rotina da noite" icon={Moon}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["get home", "chegar em casa"],
                        ["have dinner", "jantar"],
                        ["watch TV", "assistir à TV"],
                        ["relax", "relaxar"],
                        ["read a book", "ler um livro"],
                        ["go to bed", "ir para a cama, ir dormir"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="periodos" title="Partes do dia e sequência">
                <LessonTable
                    headers={["Expressão", "Em português", "Exemplo"]}
                    rows={[
                        ["in the morning", "de manhã", "I run in the morning."],
                        ["in the afternoon", "à tarde", "I work in the afternoon."],
                        ["in the evening", "à noite (começo)", "I cook in the evening."],
                        ["at night", "à noite (tarde)", "I read at night."],
                        ["before / after", "antes de / depois de", "I brush my teeth after breakfast."],
                        ["first, then, after that, finally", "primeiro, depois, depois disso, por fim", "First, I wake up. Then I take a shower."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “tomar café”, “dormir” e “em” funcionam de forma diferente do inglês. Veja erros comuns:"
                rows={[
                    ["I take breakfast.", "I have breakfast.", "Para refeições, usamos “have”: have breakfast, have dinner."],
                    ["I sleep at ten p.m.", "I go to bed at ten p.m.", "“Sleep” é dormir. Para a hora de ir para a cama, use “go to bed”."],
                    ["I wake up in 6 o’clock.", "I wake up at 6 o’clock.", "Para a hora exata, use “at”."],
                    ["I study in the night.", "I study at night.", "Com “night”, usamos “at”: at night."],
                ]}
            />

            <CulturalNote>
                A rotina muda muito de pessoa para pessoa e de cultura para cultura. Em muitos países de
                língua inglesa, é comum tomar um café da manhã rápido e jantar mais cedo do que no
                Brasil. Falar da rotina é uma ótima forma de conhecer o dia a dia de quem vive em outro
                lugar.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “tomar café da manhã” em inglês?",
                        answer: "Have breakfast.",
                    },
                    {
                        prompt: "Corrija: “I take breakfast at seven.”",
                        answer: "I have breakfast at seven.",
                    },
                    {
                        prompt: "Corrija: “I study in the night.”",
                        answer: "I study at night.",
                    },
                    {
                        prompt: "Qual é a diferença entre wake up e get up?",
                        answer: "“Wake up” é acordar. “Get up” é levantar da cama.",
                    },
                    {
                        prompt: "Como dizer “Eu vou dormir às dez” em inglês?",
                        answer: "I go to bed at ten.",
                    },
                    {
                        prompt: "Escreva uma sequência de quatro frases sobre a sua manhã, com first, then, after that e finally.",
                        answer: "Resposta pessoal. Um exemplo: “First, I wake up at six. Then I take a shower. After that, I have breakfast. Finally, I leave home.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}