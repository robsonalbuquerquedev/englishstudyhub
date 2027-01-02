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

const HUB = "/basic/restaurants-health-leisure/talking-about-health-and-feelings";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SLUG = "healthy-habits";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de hábitos saudáveis em inglês: exercise, eat healthy food, sleep, stay active, How often…? e junk food, com advérbios de frequência e exercícios.",
});

const dialogue = [
    { speaker: "Caio", text: "You look fit! What's your routine?" },
    { speaker: "Dora", text: "I exercise three times a week. I usually go running in the morning." },
    { speaker: "Caio", text: "Do you eat healthy food?" },
    { speaker: "Dora", text: "I try to. I eat a lot of fruit and vegetables, and I rarely eat fast food." },
    { speaker: "Caio", text: "And how much do you sleep?" },
    { speaker: "Dora", text: "About eight hours. Sleep is important." },
    { speaker: "Caio", text: "I should do the same!" },
];

export default function HealthyHabitsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda a falar dos seus hábitos de saúde: alimentação, exercício, sono e descanso."
            objectives={[
                "Falar de exercício, alimentação e sono",
                "Usar advérbios e expressões de frequência com hábitos",
                "Perguntar How often…? e How much…? sobre a rotina de saúde",
                "Diferenciar healthy food de eat healthily",
            ]}
            takeaways={[
                "Para exercício: “I exercise three times a week.” ou “I work out.”",
                "Para alimentação: “I eat a lot of fruit and vegetables.”, “I rarely eat fast food.”",
                "Para frequência: “How often do you exercise?”. Para quantidade: “How much water do you drink?”",
                "“Healthy” é adjetivo: “healthy food”. O advérbio é “healthily”.",
            ]}
            related={[
                {
                    label: "Adverbs of Frequency",
                    href: `${DLH}/adverbs-of-frequency`,
                    description: "Revise always, usually, sometimes, rarely e never.",
                },
                {
                    label: "Some, Any, Much and Many",
                    href: `${FAG}/some-any-much-many`,
                    description: "Revise much e many em “How much water?” e “How many hours?”.",
                },
            ]}
        >
            <IntroCard title="Hábitos que fazem bem">
                <p>
                    Falar de saúde não é só falar de doenças: também é falar do que fazemos para nos cuidar.
                    Exercício, alimentação e sono aparecem em muitas conversas do dia a dia.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário de saúde com o Present Simple e os advérbios
                    de frequência que já conhece. Os exemplos servem para praticar inglês e não substituem a
                    orientação de um profissional.
                </p>
            </IntroCard>

            <StorySection>
                Caio encontra uma amiga com ótima aparência e pergunta qual é a rotina dela. Dora conta que
                se exercita, come bem e dorme o suficiente. Caio reconhece que deveria fazer o mesmo.
                Perguntas sobre hábitos rendem boas conversas.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["You look fit! What’s your routine?", "Você parece em forma! Qual é a sua rotina?"],
                    ["I exercise three times a week. I usually go running in the morning.", "Eu me exercito três vezes por semana. Geralmente eu corro de manhã."],
                    ["Do you eat healthy food?", "Você come comida saudável?"],
                    ["I try to. I eat a lot of fruit and vegetables, and I rarely eat fast food.", "Eu tento. Eu como muita fruta e legumes, e raramente como fast food."],
                    ["And how much do you sleep?", "E quanto você dorme?"],
                    ["About eight hours. Sleep is important.", "Cerca de oito horas. O sono é importante."],
                    ["I should do the same!", "Eu deveria fazer o mesmo!"],
                ]}
            >
                Repare em &ldquo;<strong>three times a week</strong>&rdquo; (frequência), em &ldquo;
                <strong>usually</strong>&rdquo; e &ldquo;<strong>rarely</strong>&rdquo; (advérbios) e em &ldquo;
                <strong>I should</strong> do the same&rdquo; (conselho para si mesmo).
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>I try to</strong>&rdquo; significa &ldquo;eu tento&rdquo;. É uma resposta
                muito natural quando você faz algo na medida do possível.
            </Observation>

            <LessonSection id="habitos" title="Hábitos saudáveis" icon={Dumbbell}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["exercise / work out", "se exercitar / malhar"],
                        ["go for a walk / go running", "caminhar / correr"],
                        ["eat healthy food", "comer comida saudável"],
                        ["eat fruit and vegetables", "comer frutas e legumes"],
                        ["drink enough water", "beber água suficiente"],
                        ["get enough sleep", "dormir o suficiente"],
                        ["stretch / relax", "alongar / relaxar"],
                        ["stay active", "manter-se ativo(a)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="nao-saudaveis" title="O que evitar">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["junk food / fast food", "comida industrializada / fast food"],
                        ["sugary drinks", "bebidas açucaradas"],
                        ["too much sugar / salt", "açúcar / sal demais"],
                        ["stay up late", "dormir tarde, ficar acordado até tarde"],
                        ["skip meals", "pular refeições"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas sobre hábitos" icon={ListChecks}>
                <LessonTable
                    headers={["Pergunta", "Resposta possível"]}
                    rows={[
                        ["How often do you exercise?", "Three times a week."],
                        ["How many hours do you sleep?", "About eight hours."],
                        ["How much water do you drink?", "About two liters a day."],
                        ["Do you eat healthy food?", "I try to. I eat a lot of vegetables."],
                        ["What do you do to stay active?", "I usually go for a walk."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “comer saudável” e “fazer exercício” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["I eat healthy.", "I eat healthy food. / I eat healthily.", "“Healthy” é adjetivo: use “healthy food”. O advérbio é “healthily”."],
                    ["I make exercise every day.", "I do exercise every day. / I work out every day.", "Com exercício, usamos “do” ou “work out”."],
                    ["I practice sports.", "I play sports. / I do sports.", "O mais natural é “play sports” ou “do sports”."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, falar de exercício e alimentação é um assunto comum, mas
                comentar sobre o peso ou o corpo de alguém é considerado indelicado. Prefira falar dos
                seus próprios hábitos ou perguntar sobre a rotina, como fez Caio. Para orientações pessoais,
                um profissional de saúde é quem deve ajudar.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu me exercito três vezes por semana” em inglês?",
                        answer: "I exercise three times a week.",
                    },
                    {
                        prompt: "Corrija: “I eat healthy.”",
                        answer: "I eat healthy food. (ou “I eat healthily.”)",
                    },
                    {
                        prompt: "Corrija: “I make exercise every day.”",
                        answer: "I do exercise every day. (ou “I work out every day.”)",
                    },
                    {
                        prompt: "Como perguntar a frequência com que alguém se exercita?",
                        answer: "How often do you exercise?",
                    },
                    {
                        prompt: "Como perguntar quantas horas alguém dorme?",
                        answer: "How many hours do you sleep?",
                    },
                    {
                        prompt: "Escreva três frases sobre os seus hábitos de saúde, com um advérbio de frequência.",
                        answer: "Resposta pessoal. Um exemplo: “I usually go for a walk. I rarely eat fast food. I drink a lot of water.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}