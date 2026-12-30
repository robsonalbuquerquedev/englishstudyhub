import { CalendarDays, ListChecks } from "lucide-react";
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
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "days-and-times";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os dias da semana e as partes do dia em inglês: Monday a Sunday, morning, afternoon, evening e night, weekdays e weekend, com exercícios.",
});

const dialogue = [
    { speaker: "Lara", text: "What do you do on Mondays?" },
    { speaker: "Pedro", text: "On Mondays, I work in the morning and study in the evening." },
    { speaker: "Lara", text: "And on weekends?" },
    { speaker: "Pedro", text: "I relax on Saturdays. On Sundays, I visit my family." },
    { speaker: "Lara", text: "Are you free on Fridays?" },
    { speaker: "Pedro", text: "Yes, I'm free after six." },
];

export default function DaysAndTimesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda os dias da semana, as partes do dia e como falar do que você faz em cada momento."
            objectives={[
                "Conhecer os dias da semana em inglês",
                "Usar morning, afternoon, evening e night",
                "Diferenciar weekdays e weekend",
                "Falar de hábitos semanais: on Mondays, every Friday",
            ]}
            takeaways={[
                "Os dias da semana e os meses sempre começam com letra maiúscula: Monday, Friday.",
                "As partes do dia: morning, afternoon, evening e night.",
                "“On Mondays” fala de um hábito toda segunda-feira. “On Monday” fala de uma segunda específica.",
                "Weekdays são os dias úteis, e weekend é o fim de semana.",
            ]}
            related={[
                {
                    label: "Telling the Time and Schedules",
                    href: `${GAC}/times-and-schedules`,
                    description: "Revise as horas, a.m. e p.m. e o uso de at e every.",
                },
                {
                    label: "Morning and Evening Routines",
                    href: `${DLH}/morning-and-evening-routines`,
                    description: "Revise as partes do dia e os verbos da rotina.",
                },
            ]}
        >
            <IntroCard title="Dias e momentos do dia">
                <p>
                    Para falar da rotina, a gente precisa dizer quando as coisas acontecem: em que dia da
                    semana e em que parte do dia. Em inglês, esse vocabulário aparece o tempo todo.
                </p>
                <p>
                    Nesta lição, você vai aprender os dias da semana, as partes do dia e como falar de
                    hábitos semanais.
                </p>
            </IntroCard>

            <StorySection>
                Lara quer marcar um encontro com Pedro e pergunta como é a semana dele. Pedro responde dia
                por dia: de segunda trabalha e estuda, no sábado descansa, no domingo visita a família, e na
                sexta está livre depois das seis. Com essas informações, o encontro é combinado.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What do you do on Mondays?", "O que você faz às segundas-feiras?"],
                    ["On Mondays, I work in the morning and study in the evening.", "Às segundas, eu trabalho de manhã e estudo à noite."],
                    ["And on weekends?", "E nos fins de semana?"],
                    ["I relax on Saturdays. On Sundays, I visit my family.", "Eu descanso aos sábados. Aos domingos, eu visito a minha família."],
                    ["Are you free on Fridays?", "Você está livre às sextas?"],
                    ["Yes, I’m free after six.", "Sim, estou livre depois das seis."],
                ]}
            >
                Repare em <strong>on Mondays</strong>, que fala de um hábito (toda segunda), e em{" "}
                <strong>in the morning</strong> / <strong>in the evening</strong> para as partes do dia.
            </DialogueSection>

            <Observation>
                💡 &ldquo;Free&rdquo; significa &ldquo;livre&rdquo;: &ldquo;I&rsquo;m free on Fridays&rdquo; quer
                dizer que você não tem compromisso às sextas.
            </Observation>

            <LessonSection id="dias" title="Dias da semana" icon={CalendarDays}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Monday", "segunda-feira"],
                        ["Tuesday", "terça-feira"],
                        ["Wednesday", "quarta-feira"],
                        ["Thursday", "quinta-feira"],
                        ["Friday", "sexta-feira"],
                        ["Saturday", "sábado"],
                        ["Sunday", "domingo"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Em inglês, os dias da semana são escritos com <strong>letra maiúscula</strong>.
                </p>
            </LessonSection>

            <LessonSection id="partes-do-dia" title="Partes do dia" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["morning", "manhã"],
                        ["noon", "meio-dia"],
                        ["afternoon", "tarde"],
                        ["evening", "noite (do fim da tarde até a hora de dormir)"],
                        ["night", "noite (mais tarde)"],
                        ["midnight", "meia-noite"],
                        ["weekdays", "dias úteis (segunda a sexta)"],
                        ["weekend", "fim de semana"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="expressoes" title="Falando de hábitos semanais">
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["on Mondays", "às segundas-feiras (toda segunda)"],
                        ["every Friday", "toda sexta-feira"],
                        ["from Monday to Friday", "de segunda a sexta"],
                        ["on weekends", "nos fins de semana"],
                        ["today / tomorrow", "hoje / amanhã"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, os dias da semana usam letra minúscula. Em inglês, não. Veja erros comuns:"
                rows={[
                    ["I work on monday.", "I work on Monday.", "Dias da semana começam com letra maiúscula em inglês."],
                    ["I work in Mondays.", "I work on Mondays.", "Com dias da semana, usamos “on”."],
                    ["I study at the morning.", "I study in the morning.", "Com partes do dia, usamos “in”: in the morning, in the afternoon, in the evening."],
                ]}
            />

            <CulturalNote>
                Em inglês americano, diz-se &ldquo;on the weekend&rdquo; ou &ldquo;on weekends&rdquo;. No
                britânico, é comum &ldquo;at the weekend&rdquo;. Em muitos países de língua inglesa, a
                semana começa no domingo nos calendários, mas muita gente pensa nela como começando na
                segunda. Se alguém falar de horários e dias, confirme com calma.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se escreve “sexta-feira” em inglês?",
                        answer: "Friday, com F maiúsculo.",
                    },
                    {
                        prompt: "Corrija: “I work on monday.”",
                        answer: "I work on Monday.",
                    },
                    {
                        prompt: "Corrija: “I work in Mondays.”",
                        answer: "I work on Mondays.",
                    },
                    {
                        prompt: "Corrija: “I study at the morning.”",
                        answer: "I study in the morning.",
                    },
                    {
                        prompt: "Como dizer “de segunda a sexta” em inglês?",
                        answer: "From Monday to Friday.",
                    },
                    {
                        prompt: "Escreva duas frases sobre o que você faz às segundas e nos fins de semana.",
                        answer: "Resposta pessoal. Um exemplo: “On Mondays, I work in the morning. On weekends, I visit my family.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}