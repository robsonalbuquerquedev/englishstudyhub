import { HelpCircle, ListChecks } from "lucide-react";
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

const HUB = "/basic/daily-routine-food-clothing/daily-routine-outside-home";
const SC = "/basic/personal-information-introductions/starting-conversations";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "asking-about-routines";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a perguntar sobre a rotina de alguém em inglês: What time do you start work?, Do you work on weekends?, How often…? e Does she…?, com exercícios.",
});

const dialogue = [
    { speaker: "Victor", text: "What time do you start work?" },
    { speaker: "Elena", text: "I start at eight. And you?" },
    { speaker: "Victor", text: "I start at nine. What do you do after work?" },
    { speaker: "Elena", text: "I go to the gym. How often do you exercise?" },
    { speaker: "Victor", text: "Three times a week." },
    { speaker: "Elena", text: "Does your sister go to the gym too?" },
    { speaker: "Victor", text: "No, she doesn't. She prefers to run." },
];

export default function AskingAboutRoutinesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda a perguntar sobre a rotina de outras pessoas e a responder, com do e does."
            objectives={[
                "Perguntar horários, lugares e frequência da rotina",
                "Usar do e does corretamente nas perguntas",
                "Responder com respostas curtas e completas",
                "Manter a conversa com perguntas de volta",
            ]}
            takeaways={[
                "Para perguntar horários: “What time do you start work?”.",
                "Com he, she e it, use does: “Does she work on weekends?”.",
                "Depois de do e does, o verbo fica na forma base: “Where does she work?”.",
                "Para frequência: “How often do you go to the gym?”.",
            ]}
            related={[
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise as palavras de pergunta e as respostas curtas.",
                },
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${DLH}/daily-habits`,
                    description: "Revise a regra do do, does e da forma base do verbo.",
                },
            ]}
        >
            <IntroCard title="Perguntando sobre a rotina dos outros">
                <p>
                    Uma das melhores formas de conversar é perguntar sobre o dia a dia da outra pessoa: a
                    que horas ela acorda, onde trabalha, o que faz depois do expediente. Essas perguntas
                    usam sempre a mesma estrutura.
                </p>
                <p>
                    Nesta lição, você vai aprender a fazer essas perguntas e a responder com naturalidade.
                </p>
            </IntroCard>

            <StorySection>
                Victor e Elena trabalham no mesmo prédio, mas em horários diferentes. Para conhecer melhor
                a rotina um do outro, eles fazem perguntas sobre horários, atividades e frequência, até
                falar da irmã de Victor. Cada resposta abre espaço para uma nova pergunta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What time do you start work?", "A que horas você começa a trabalhar?"],
                    ["I start at eight. And you?", "Eu começo às oito. E você?"],
                    ["I start at nine. What do you do after work?", "Eu começo às nove. O que você faz depois do trabalho?"],
                    ["I go to the gym. How often do you exercise?", "Eu vou à academia. Com que frequência você se exercita?"],
                    ["Three times a week.", "Três vezes por semana."],
                    ["Does your sister go to the gym too?", "A sua irmã também vai à academia?"],
                    ["No, she doesn’t. She prefers to run.", "Não, ela não vai. Ela prefere correr."],
                ]}
            >
                Repare em &ldquo;<strong>Do</strong> you…?&rdquo; com <em>you</em> e em &ldquo;
                <strong>Does</strong> your sister go…?&rdquo; com <em>she</em>. Depois de <em>does</em>, o
                verbo (<em>go</em>) fica sem <em>-s</em>.
            </DialogueSection>

            <Observation>
                💡 A estrutura é sempre a mesma:{" "}
                <strong>palavra de pergunta + do/does + sujeito + verbo base</strong>. Exemplo: &ldquo;What
                time <em>does she</em> <em>start</em> work?&rdquo;
            </Observation>

            <LessonSection id="perguntas" title="Perguntas sobre a rotina" icon={HelpCircle}>
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["What time do you start work?", "A que horas você começa a trabalhar?"],
                        ["Where do you work?", "Onde você trabalha?"],
                        ["Do you work on weekends?", "Você trabalha nos fins de semana?"],
                        ["What do you usually do after work?", "O que você costuma fazer depois do trabalho?"],
                        ["How often do you go to the gym?", "Com que frequência você vai à academia?"],
                        ["Does she study at night?", "Ela estuda à noite?"],
                        ["When does he have lunch?", "Quando ele almoça?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="respostas" title="Respostas possíveis" icon={ListChecks}>
                <LessonTable
                    headers={["Resposta", "Em português"]}
                    rows={[
                        ["I start at eight.", "Eu começo às oito."],
                        ["Yes, I do. / No, I don’t.", "Sim, trabalho. / Não, não trabalho."],
                        ["Yes, she does. / No, she doesn’t.", "Sim, ela estuda. / Não, ela não estuda."],
                        ["Three times a week.", "Três vezes por semana."],
                        ["I usually go to the gym.", "Eu geralmente vou à academia."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, perguntar a rotina não muda a ordem das palavras. Em inglês, muda. Veja erros comuns:"
                rows={[
                    ["What time you start work?", "What time do you start work?", "A pergunta precisa do auxiliar do ou does."],
                    ["Where does she works?", "Where does she work?", "Depois de does, o verbo fica na forma base, sem -s."],
                    ["How often you go to the gym?", "How often do you go to the gym?", "Falta o auxiliar: how often do you…?"],
                    ["What do you do after of work?", "What do you do after work?", "“After” não leva “of”."],
                ]}
            />

            <CulturalNote>
                Perguntar sobre a rotina é amigável, mas é melhor evitar perguntas que invadam a vida
                privada, como salário ou horários de quem acabou de conhecer. Prefira perguntas abertas,
                como &ldquo;What do you usually do on weekends?&rdquo;, que deixam a pessoa livre para
                contar o que quiser.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar a que horas alguém começa a trabalhar?",
                        answer: "What time do you start work?",
                    },
                    {
                        prompt: "Corrija: “Where does she works?”",
                        answer: "Where does she work?",
                    },
                    {
                        prompt: "Corrija: “How often you go to the gym?”",
                        answer: "How often do you go to the gym?",
                    },
                    {
                        prompt: "Responda “não” a: “Does your brother work on weekends?”",
                        answer: "No, he doesn’t.",
                    },
                    {
                        prompt: "Complete: ____ she study at night? (do ou does)",
                        answer: "Does. “Does she study at night?”",
                    },
                    {
                        prompt: "Escreva três perguntas para fazer a um colega sobre a rotina dele.",
                        answer: "Resposta pessoal. Um exemplo: “What time do you start work?”, “Do you work on weekends?” e “What do you do after work?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}