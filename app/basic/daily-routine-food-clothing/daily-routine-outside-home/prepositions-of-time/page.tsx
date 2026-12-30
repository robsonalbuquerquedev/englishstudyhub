import { CalendarClock, ListChecks } from "lucide-react";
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
const SLUG = "prepositions-of-time";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda as preposições de tempo em inglês: at, on e in, com horas, dias, datas, meses e partes do dia, e quando não usar preposição. Com exercícios.",
});

const dialogue = [
    { speaker: "Rui", text: "When is the meeting?" },
    { speaker: "Ana", text: "It's on Thursday at ten o'clock." },
    { speaker: "Rui", text: "In the morning?" },
    { speaker: "Ana", text: "Yes. And the next one is in May." },
    { speaker: "Rui", text: "OK. I'm free on Thursday morning." },
    { speaker: "Ana", text: "Perfect." },
];

export default function PrepositionsOfTimePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda a escolher entre at, on e in para falar de horas, dias, datas, meses e partes do dia."
            objectives={[
                "Usar at com horas e em expressões como at night",
                "Usar on com dias e datas",
                "Usar in com partes do dia, meses, estações e anos",
                "Saber quando não usar preposição de tempo",
            ]}
            takeaways={[
                "AT: horas e momentos exatos (at ten o’clock, at night, at noon).",
                "ON: dias e datas (on Monday, on July 10th, on my birthday).",
                "IN: partes do dia, meses, estações e anos (in the morning, in May, in 2026).",
                "Sem preposição: every day, next week, this morning, tomorrow, today.",
            ]}
            related={[
                {
                    label: "Telling the Time and Schedules",
                    href: `${GAC}/times-and-schedules`,
                    description: "Revise at e in com horários de transporte: “at 8:15” e “in ten minutes”.",
                },
                {
                    label: "Talking About Distance and Routes",
                    href: `${AFD}/talking-about-distance-and-routes`,
                    description: "Veja “It takes ten minutes” e “every ten minutes”.",
                },
            ]}
        >
            <IntroCard title="At, on ou in?">
                <p>
                    As preposições de tempo são pequenas, mas confundem muita gente. Em português,
                    usamos &ldquo;às&rdquo;, &ldquo;em&rdquo; e &ldquo;no&rdquo; de formas variadas. Em
                    inglês, cada situação tem uma preposição: <strong>at</strong>, <strong>on</strong> ou{" "}
                    <strong>in</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender uma regra simples para cada uma, com exemplos do dia a
                    dia.
                </p>
            </IntroCard>

            <StorySection>
                Rui precisa marcar uma reunião e pergunta quando ela acontece. Ana responde com uma
                sequência de preposições: &ldquo;on Thursday&rdquo;, &ldquo;at ten o&rsquo;clock&rdquo;,
                &ldquo;in the morning&rdquo;, &ldquo;in May&rdquo;. Cada uma indica um tipo diferente de
                tempo.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["When is the meeting?", "Quando é a reunião?"],
                    ["It’s on Thursday at ten o’clock.", "É na quinta-feira, às dez horas."],
                    ["In the morning?", "De manhã?"],
                    ["Yes. And the next one is in May.", "Sim. E a próxima é em maio."],
                    ["OK. I’m free on Thursday morning.", "Certo. Eu estou livre na quinta de manhã."],
                    ["Perfect.", "Perfeito."],
                ]}
            >
                Repare nas três preposições: <strong>on</strong> Thursday (dia), <strong>at</strong> ten
                o&rsquo;clock (hora) e <strong>in</strong> May (mês). Note também que com &ldquo;Thursday
                morning&rdquo; a preposição é <strong>on</strong>.
            </DialogueSection>

            <Observation>
                💡 Uma imagem ajuda: <strong>AT</strong> é um ponto exato (hora), <strong>ON</strong> é uma
                superfície, como um dia no calendário, e <strong>IN</strong> é um espaço maior, como um mês
                ou uma parte do dia.
            </Observation>

            <LessonSection id="at-on-in" title="At, on e in" icon={CalendarClock}>
                <LessonTable
                    headers={["Preposição", "Usada com", "Exemplos"]}
                    rows={[
                        ["at", "horas e momentos exatos", "at 7 a.m., at noon, at midnight, at night"],
                        ["on", "dias e datas", "on Monday, on Mondays, on July 10th, on my birthday"],
                        ["in", "partes do dia, meses, estações e anos", "in the morning, in May, in summer, in 2026"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="exemplos" title="Frases de exemplo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I wake up at six.", "Eu acordo às seis."],
                        ["I have a class on Tuesday.", "Eu tenho aula na terça."],
                        ["My birthday is on June 5th.", "O meu aniversário é em 5 de junho."],
                        ["I work in the afternoon.", "Eu trabalho à tarde."],
                        ["It’s hot in summer.", "Faz calor no verão."],
                        ["I study on Monday morning.", "Eu estudo na segunda de manhã."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="sem-preposicao" title="Quando não usar preposição">
                <LessonTable
                    headers={["Expressão", "Em português", "Exemplo"]}
                    rows={[
                        ["every day / every Monday", "todo dia / toda segunda", "I work every day."],
                        ["next week / last week", "semana que vem / semana passada", "I travel next week."],
                        ["this morning", "esta manhã", "I run this morning."],
                        ["today / tomorrow", "hoje / amanhã", "I work tomorrow."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “em” e “às” servem para quase tudo. Em inglês, é preciso escolher. Veja erros comuns:"
                rows={[
                    ["I wake up in 6 a.m.", "I wake up at 6 a.m.", "Para horas exatas, use “at”."],
                    ["I have class at Monday.", "I have class on Monday.", "Para dias da semana e datas, use “on”."],
                    ["My birthday is on July.", "My birthday is in July.", "Para meses, use “in”. Para uma data completa, use “on”: on July 10th."],
                    ["I work in every Monday.", "I work every Monday.", "Com “every”, “next” e “this”, não usamos preposição."],
                ]}
            />

            <CulturalNote>
                As datas são escritas de formas diferentes: nos Estados Unidos, o mês vem primeiro
                (04/05/2026 é 5 de abril), enquanto no Reino Unido e no Brasil o dia vem primeiro
                (04/05/2026 é 4 de maio). Para evitar confusão, escreva o mês por extenso: &ldquo;May 4th&rdquo;
                ou &ldquo;4 May&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: I wake up ____ six o’clock. (at, on ou in)",
                        answer: "at. “I wake up at six o’clock.”",
                    },
                    {
                        prompt: "Complete: My class is ____ Thursday. (at, on ou in)",
                        answer: "on. “My class is on Thursday.”",
                    },
                    {
                        prompt: "Complete: It’s very cold ____ winter. (at, on ou in)",
                        answer: "in. “It’s very cold in winter.”",
                    },
                    {
                        prompt: "Corrija: “My birthday is on July.”",
                        answer: "My birthday is in July.",
                    },
                    {
                        prompt: "Corrija: “I work in every Monday.”",
                        answer: "I work every Monday.",
                    },
                    {
                        prompt: "Escreva duas frases com at, on ou in sobre a sua rotina.",
                        answer: "Resposta pessoal. Um exemplo: “I wake up at six. I have a class on Tuesdays.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}