import { Clock, ListChecks } from "lucide-react";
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

const HUB = "/basic/daily-routine-food-clothing/food-and-groceries";
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "meals-of-the-day";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda as refeições do dia em inglês: breakfast, lunch, dinner, snack, What do you have for breakfast?, I’m hungry e I’m full, com exercícios.",
});

const dialogue = [
    { speaker: "Tina", text: "What do you usually have for breakfast?" },
    { speaker: "Leo", text: "I have bread, eggs and coffee. And you?" },
    { speaker: "Tina", text: "Just fruit and yogurt. I'm not hungry in the morning." },
    { speaker: "Leo", text: "What time do you have lunch?" },
    { speaker: "Tina", text: "At noon. And dinner is at seven." },
    { speaker: "Leo", text: "That's early for me. I have dinner at nine." },
];

export default function MealsOfTheDayPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda o nome das refeições, como falar do que você come em cada uma e a que horas."
            objectives={[
                "Conhecer as refeições do dia: breakfast, lunch, dinner e snack",
                "Dizer o que você come “for breakfast”, “for lunch” e “for dinner”",
                "Falar de horários das refeições",
                "Dizer se você está com fome, com sede ou satisfeito",
            ]}
            takeaways={[
                "As refeições: breakfast, lunch, dinner e snack.",
                "Para o que você come em cada uma: “I have eggs for breakfast.”",
                "Para refeições, use “have”: “I have lunch at noon.”",
                "Para fome e sede, use to be: “I’m hungry.”, “I’m thirsty.”, “I’m full.”",
            ]}
            related={[
                {
                    label: "Morning and Evening Routines",
                    href: `${DLH}/morning-and-evening-routines`,
                    description: "Revise “have breakfast” e as ações da manhã e da noite.",
                },
                {
                    label: "Telling the Time and Schedules",
                    href: `${GAC}/times-and-schedules`,
                    description: "Revise as horas e o uso de at.",
                },
            ]}
        >
            <IntroCard title="As refeições do dia">
                <p>
                    Cada refeição tem um nome em inglês, e saber qual é qual evita confusões. Também é
                    importante saber dizer o que você costuma comer e a que horas.
                </p>
                <p>
                    Nesta lição, você vai aprender as refeições do dia e as frases para falar delas.
                </p>
            </IntroCard>

            <StorySection>
                Tina e Leo trabalham juntos e descobrem que têm hábitos bem diferentes: ela toma só fruta e
                iogurte de manhã, ele come pão e ovos. E o jantar de Leo é bem mais tarde que o dela.
                Comparar refeições é uma boa forma de conhecer a rotina do outro.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What do you usually have for breakfast?", "O que você costuma comer no café da manhã?"],
                    ["I have bread, eggs and coffee. And you?", "Eu como pão, ovos e café. E você?"],
                    ["Just fruit and yogurt. I’m not hungry in the morning.", "Só fruta e iogurte. Eu não tenho fome de manhã."],
                    ["What time do you have lunch?", "A que horas você almoça?"],
                    ["At noon. And dinner is at seven.", "Ao meio-dia. E o jantar é às sete."],
                    ["That’s early for me. I have dinner at nine.", "É cedo para mim. Eu janto às nove."],
                ]}
            >
                Repare em &ldquo;<strong>for</strong> breakfast&rdquo; (no café da manhã) e em
                &ldquo;<strong>have</strong> lunch&rdquo; (almoçar). Para fome, o inglês usa o verbo{" "}
                <em>to be</em>: &ldquo;I&rsquo;m not hungry&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;What&rsquo;s for dinner?&rdquo; é a pergunta de quem quer saber o que vai ter no
                jantar. É muito comum em casa.
            </Observation>

            <LessonSection id="refeicoes" title="As refeições" icon={Clock}>
                <LessonTable
                    headers={["Em inglês", "Em português", "Quando"]}
                    rows={[
                        ["breakfast", "café da manhã", "Pela manhã"],
                        ["brunch", "café da manhã reforçado, perto do almoço", "No fim da manhã, geralmente nos fins de semana"],
                        ["lunch", "almoço", "Por volta do meio-dia"],
                        ["snack", "lanche", "Entre as refeições"],
                        ["dinner / supper", "jantar", "À noite"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="frases" title="Falando das refeições" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I have eggs for breakfast.", "Eu como ovos no café da manhã."],
                        ["What do you have for lunch?", "O que você come no almoço?"],
                        ["I have lunch at noon.", "Eu almoço ao meio-dia."],
                        ["What’s for dinner?", "O que tem para o jantar?"],
                        ["I cook dinner at home.", "Eu cozinho o jantar em casa."],
                        ["We eat out on Fridays.", "Nós comemos fora às sextas."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="fome-e-sede" title="Fome, sede e satisfação">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["I’m hungry.", "Eu estou com fome."],
                        ["I’m thirsty.", "Eu estou com sede."],
                        ["I’m full.", "Eu estou satisfeito(a), cheio(a)."],
                        ["I’m not hungry.", "Eu não estou com fome."],
                        ["Let’s grab a bite.", "Vamos comer alguma coisa."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “estar com fome” e “tomar café” funcionam de forma diferente do inglês. Veja erros comuns:"
                rows={[
                    ["I eat bread in the breakfast.", "I have bread for breakfast.", "Para dizer o que você come em uma refeição, use “for breakfast”, sem “the”."],
                    ["I take lunch at noon.", "I have lunch at noon.", "Para refeições, usamos “have”, e não “take”."],
                    ["I am with hungry.", "I’m hungry.", "Fome e sede usam to be + adjetivo: I’m hungry, I’m thirsty."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, o jantar acontece mais cedo do que no Brasil, e o almoço
                costuma ser uma refeição mais leve. Em algumas regiões do Reino Unido, &ldquo;tea&rdquo;
                também pode ser o nome da refeição da noite. Se tiver dúvida, pergunte: &ldquo;What time do
                you usually have dinner?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “almoço” em inglês?",
                        answer: "Lunch.",
                    },
                    {
                        prompt: "Corrija: “I take lunch at noon.”",
                        answer: "I have lunch at noon.",
                    },
                    {
                        prompt: "Corrija: “I am with hungry.”",
                        answer: "I’m hungry.",
                    },
                    {
                        prompt: "Complete: I have eggs ____ breakfast. (for, in ou at)",
                        answer: "for. “I have eggs for breakfast.”",
                    },
                    {
                        prompt: "Como perguntar “O que tem para o jantar?”",
                        answer: "What’s for dinner?",
                    },
                    {
                        prompt: "Escreva três frases sobre o que você come no café da manhã, no almoço e no jantar.",
                        answer: "Resposta pessoal. Um exemplo: “I have bread and coffee for breakfast. I have rice and beans for lunch. I have soup for dinner.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}