import { Dumbbell, ListChecks } from "lucide-react";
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
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "outside-activities";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar das atividades do dia fora de casa em inglês: go shopping, work out, meet friends, run errands e go for a walk, com exercícios.",
});

const dialogue = [
    { speaker: "Sara", text: "What do you do after work?" },
    { speaker: "Mike", text: "I usually go to the gym. Sometimes I meet friends." },
    { speaker: "Sara", text: "Do you go shopping on weekends?" },
    { speaker: "Mike", text: "Yes, I go shopping on Saturdays." },
    { speaker: "Sara", text: "And on Sundays?" },
    { speaker: "Mike", text: "I go for a walk in the park." },
];

export default function OutsideActivitiesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda a falar do que você faz fora de casa: compras, exercícios, encontros com amigos e passeios."
            objectives={[
                "Conhecer verbos e expressões de atividades fora de casa",
                "Usar go + -ing, como go shopping e go running",
                "Falar do que você faz depois do trabalho e nos fins de semana",
                "Combinar atividades com advérbios de frequência",
            ]}
            takeaways={[
                "Use “go + -ing” para atividades: go shopping, go running, go swimming.",
                "Para exercício: “do exercise” ou “work out”. Para passear: “go for a walk”.",
                "“Visit” não leva “to”: “I visit my friends.”",
                "Combine as atividades com “usually”, “sometimes” e “on Saturdays”.",
            ]}
            related={[
                {
                    label: "Adverbs of Frequency",
                    href: `${DLH}/adverbs-of-frequency`,
                    description: "Revise always, usually, sometimes e never.",
                },
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${DLH}/daily-habits`,
                    description: "Revise o Present Simple, usado em todas as frases desta aula.",
                },
            ]}
        >
            <IntroCard title="O que você faz fora de casa?">
                <p>
                    Depois do trabalho ou dos estudos, a vida continua: academia, compras, encontros com
                    amigos, passeios. Contar essas atividades em inglês é o jeito mais natural de falar da
                    sua rotina.
                </p>
                <p>
                    Nesta lição, você vai aprender os verbos e as expressões mais comuns para isso.
                </p>
            </IntroCard>

            <StorySection>
                Sara e Mike conversam no fim do expediente. Ela quer saber o que ele faz depois do
                trabalho e nos fins de semana. Mike conta a rotina: academia, amigos, compras e passeio no
                parque. Cada resposta combina uma atividade com um momento.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What do you do after work?", "O que você faz depois do trabalho?"],
                    ["I usually go to the gym. Sometimes I meet friends.", "Eu geralmente vou à academia. Às vezes, encontro amigos."],
                    ["Do you go shopping on weekends?", "Você vai às compras nos fins de semana?"],
                    ["Yes, I go shopping on Saturdays.", "Sim, eu vou às compras aos sábados."],
                    ["And on Sundays?", "E aos domingos?"],
                    ["I go for a walk in the park.", "Eu vou passear a pé no parque."],
                ]}
            >
                Repare em &ldquo;go shopping&rdquo; (sem &ldquo;to&rdquo;) e em &ldquo;go for a walk&rdquo;, e
                no uso de <strong>usually</strong> e <strong>sometimes</strong> antes do verbo.
            </DialogueSection>

            <Observation>
                💡 Com atividades que terminam em <strong>-ing</strong>, o verbo é <strong>go</strong>:
                go shopping, go running, go swimming, go dancing.
            </Observation>

            <LessonSection id="trabalho-e-estudo" title="Durante o dia" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["go to work / go to school", "ir ao trabalho / ir à escola"],
                        ["take the bus", "pegar o ônibus"],
                        ["have a meeting", "ter uma reunião"],
                        ["attend a class", "assistir a uma aula"],
                        ["have lunch", "almoçar"],
                        ["pick up the kids", "buscar as crianças"],
                        ["run errands", "resolver pendências, fazer pequenas tarefas na rua"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="depois-do-trabalho" title="Depois do trabalho e nos fins de semana" icon={Dumbbell}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["go to the gym / work out", "ir à academia / malhar"],
                        ["go shopping", "ir às compras"],
                        ["go for a walk", "dar uma caminhada, passear"],
                        ["go running", "correr"],
                        ["meet friends", "encontrar amigos"],
                        ["have a coffee", "tomar um café"],
                        ["go to the movies", "ir ao cinema"],
                        ["visit my family", "visitar a minha família"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “ir às compras” e “fazer exercício” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["I go to shopping on Saturdays.", "I go shopping on Saturdays.", "Com atividades em -ing, use “go + -ing”, sem “to”."],
                    ["I make exercise every day.", "I do exercise every day. / I work out every day.", "Com exercício, usamos “do” ou “work out”."],
                    ["I visit to my friends on Sundays.", "I visit my friends on Sundays.", "O verbo “visit” não leva “to”."],
                ]}
            />

            <CulturalNote>
                Em alguns países de língua inglesa, como o Reino Unido, é comum encontrar colegas depois do
                trabalho, em um bar ou café. Em outros, o mais comum é ir direto para casa ou para a
                academia. Perguntar &ldquo;What do you do after work?&rdquo; é uma forma amigável de
                conhecer os hábitos locais.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu vou às compras aos sábados” em inglês?",
                        answer: "I go shopping on Saturdays.",
                    },
                    {
                        prompt: "Corrija: “I go to shopping on Saturdays.”",
                        answer: "I go shopping on Saturdays.",
                    },
                    {
                        prompt: "Corrija: “I make exercise every day.”",
                        answer: "I do exercise every day. (ou “I work out every day.”)",
                    },
                    {
                        prompt: "Corrija: “I visit to my friends on Sundays.”",
                        answer: "I visit my friends on Sundays.",
                    },
                    {
                        prompt: "Como perguntar “O que você faz depois do trabalho?” em inglês?",
                        answer: "What do you do after work?",
                    },
                    {
                        prompt: "Escreva três frases sobre o que você faz depois do trabalho ou dos estudos.",
                        answer: "Resposta pessoal. Um exemplo: “I usually go to the gym. I sometimes meet friends. On Sundays, I go for a walk.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}