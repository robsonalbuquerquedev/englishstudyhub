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

const HUB = "/basic/daily-routine-food-clothing/daily-routine-outside-home";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "daily-places";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os lugares da rotina diária em inglês: school, office, gym, library e mais, e a diferença entre go to e be at, como em go home e at work. Com exercícios.",
});

const dialogue = [
    { speaker: "Ivan", text: "Where do you spend your day, Julia?" },
    { speaker: "Julia", text: "I work in an office downtown, and I study at a university at night." },
    { speaker: "Ivan", text: "Wow! Do you go to the gym too?" },
    { speaker: "Julia", text: "Yes, I go to the gym on Tuesdays and Thursdays." },
    { speaker: "Ivan", text: "I usually go to the library after work." },
    { speaker: "Julia", text: "That's a good routine!" },
];

export default function DailyPlacesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda o nome dos lugares que fazem parte da sua rotina fora de casa e as preposições para falar deles."
            objectives={[
                "Conhecer lugares comuns da rotina: school, office, gym, library e outros",
                "Diferenciar “go to” (ir) de “be at” (estar em)",
                "Usar expressões fixas como go to work, go home e at school",
                "Falar de onde você passa o seu dia",
            ]}
            takeaways={[
                "Lugares da rotina: school, university, office, gym, library, supermarket e park.",
                "Para ir: “I go to school / to work”. Para estar: “I’m at school / at work”.",
                "“Home” não leva “to”: “I go home”, mas “I’m at home”.",
                "Em expressões fixas como go to school e go to work, não usamos “the”.",
            ]}
            related={[
                {
                    label: "Places Around the City",
                    href: `${AFD}/places-around-the-city`,
                    description: "Revise o vocabulário de lugares da cidade e There is / There are.",
                },
                {
                    label: "Transportation Vocabulary",
                    href: `${GAC}/transportation-vocabulary`,
                    description: "Veja como falar do transporte que você usa para chegar a esses lugares.",
                },
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${DLH}/daily-habits`,
                    description: "Revise o Present Simple, o tempo verbal da rotina.",
                },
            ]}
        >
            <IntroCard title="Para onde você vai todos os dias?">
                <p>
                    Quando falamos da rotina fora de casa, o primeiro assunto é o lugar: trabalho, escola,
                    academia, biblioteca. Saber o nome desses lugares e as preposições certas é o ponto de
                    partida.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário e a diferença entre falar de ir e de
                    estar em um lugar.
                </p>
            </IntroCard>

            <StorySection>
                Ivan pergunta a Julia onde ela passa o dia, e ela conta: escritório de dia, faculdade à
                noite e academia duas vezes por semana. Em poucas frases, ele já tem uma ideia clara da
                rotina dela.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Where do you spend your day, Julia?", "Onde você passa o seu dia, Julia?"],
                    ["I work in an office downtown, and I study at a university at night.", "Eu trabalho em um escritório no centro, e estudo em uma universidade à noite."],
                    ["Wow! Do you go to the gym too?", "Nossa! Você vai à academia também?"],
                    ["Yes, I go to the gym on Tuesdays and Thursdays.", "Sim, eu vou à academia às terças e quintas."],
                    ["I usually go to the library after work.", "Eu geralmente vou à biblioteca depois do trabalho."],
                    ["That’s a good routine!", "Que boa rotina!"],
                ]}
            >
                Repare no padrão: o Present Simple (&ldquo;I work&rdquo;, &ldquo;I study&rdquo;, &ldquo;I go&rdquo;) com
                a preposição do lugar. Note também &ldquo;in an office&rdquo; e &ldquo;at a university&rdquo;.
            </DialogueSection>

            <Observation>
                💡 <strong>Spend</strong> significa &ldquo;passar&rdquo; (o tempo): &ldquo;Where do you spend
                your day?&rdquo; pergunta onde a pessoa passa o dia.
            </Observation>

            <LessonSection id="lugares" title="Lugares da rotina" icon={MapPin}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["school", "escola"],
                        ["university / college", "universidade, faculdade"],
                        ["office", "escritório"],
                        ["workplace", "local de trabalho"],
                        ["gym", "academia"],
                        ["library", "biblioteca"],
                        ["supermarket", "supermercado"],
                        ["bank", "banco"],
                        ["restaurant / café", "restaurante / café"],
                        ["park", "parque"],
                        ["hospital", "hospital"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="ir-e-estar" title="Ir ou estar?" icon={ListChecks}>
                <LessonTable
                    headers={["Ir (go to)", "Estar (be at)", "Em português"]}
                    rows={[
                        ["I go to school.", "I’m at school.", "Eu vou à escola. / Eu estou na escola."],
                        ["I go to work.", "I’m at work.", "Eu vou ao trabalho. / Eu estou no trabalho."],
                        ["I go home.", "I’m at home.", "Eu vou para casa. / Eu estou em casa."],
                        ["I go to the gym.", "I’m at the gym.", "Eu vou à academia. / Eu estou na academia."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Com <strong>home</strong>, não usamos <strong>to</strong>: &ldquo;go home&rdquo;,
                    &ldquo;come home&rdquo;, &ldquo;get home&rdquo;.
                </p>
            </LessonSection>

            <LessonSection id="onde-trabalha" title="Onde você trabalha e estuda">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I work in an office.", "Eu trabalho em um escritório."],
                        ["I work at a bank.", "Eu trabalho em um banco."],
                        ["I study at a university.", "Eu estudo em uma universidade."],
                        ["I study at the library.", "Eu estudo na biblioteca."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “ir ao” e “estar no” de formas parecidas. Em inglês, há detalhes. Veja erros comuns:"
                rows={[
                    ["I go to home.", "I go home.", "Com “home”, não usamos “to”."],
                    ["I am in the work.", "I am at work.", "“At work” é uma expressão fixa, sem “the”."],
                    ["I go to the school every day. (como aluno)", "I go to school every day.", "Quando falamos da atividade de estudar ou de trabalhar, não usamos “the”: go to school, go to work."],
                ]}
            />

            <CulturalNote>
                Em inglês, &ldquo;college&rdquo; nos Estados Unidos significa faculdade ou universidade. No
                Reino Unido, &ldquo;college&rdquo; costuma ser uma escola de ensino pré-universitário ou
                técnico, e a faculdade é &ldquo;university&rdquo;. Por isso, se tiver dúvida, use
                &ldquo;university&rdquo;, que funciona nos dois.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “academia (de ginástica)” em inglês?",
                        answer: "Gym.",
                    },
                    {
                        prompt: "Corrija: “I go to home.”",
                        answer: "I go home.",
                    },
                    {
                        prompt: "Corrija: “I am in the work.”",
                        answer: "I am at work.",
                    },
                    {
                        prompt: "Complete: I ____ to school every day. (go ou am)",
                        answer: "go. “I go to school every day.”",
                    },
                    {
                        prompt: "Como dizer “Eu estudo na biblioteca” em inglês?",
                        answer: "I study at the library.",
                    },
                    {
                        prompt: "Escreva duas frases sobre os lugares que você frequenta na sua rotina.",
                        answer: "Resposta pessoal. Um exemplo: “I work in an office. I go to the gym on Mondays.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}