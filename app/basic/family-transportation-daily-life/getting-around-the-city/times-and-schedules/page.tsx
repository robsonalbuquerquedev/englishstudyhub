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

const HUB = "/basic/family-transportation-daily-life/getting-around-the-city";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "times-and-schedules";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar as horas e entender horários de transporte em inglês: What time does it leave?, quarter past, every ten minutes, on time e delayed.",
});

const dialogue = [
    { speaker: "Lia", text: "What time does the next bus leave?" },
    { speaker: "Tony", text: "It leaves at a quarter past nine." },
    { speaker: "Lia", text: "And what time does it arrive downtown?" },
    { speaker: "Tony", text: "It arrives at ten o'clock." },
    { speaker: "Lia", text: "How often does it run?" },
    { speaker: "Tony", text: "Every fifteen minutes." },
    { speaker: "Lia", text: "Thank you!" },
];

export default function TimesAndSchedulesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Aprenda a dizer as horas e a entender os horários de ônibus, trens e metrô em inglês."
            objectives={[
                "Dizer as horas em inglês: o’clock, quarter past, half past e quarter to",
                "Perguntar a que horas um transporte sai e chega",
                "Falar da frequência: every ten minutes",
                "Dizer que um transporte está no horário, atrasado ou cancelado",
            ]}
            takeaways={[
                "Para perguntar o horário: “What time does the bus leave?”.",
                "Use “at” para a hora exata (at 8:15) e “in” para daqui a quanto tempo (in ten minutes).",
                "“Every ten minutes” indica a frequência.",
                "“On time” é no horário. “Late” e “delayed” são atrasado. “Canceled” é cancelado.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“It’s nine o’clock” e “The bus is late” usam o verbo to be.",
                },
                {
                    label: "Talking About Distance and Routes",
                    href: `${AFD}/talking-about-distance-and-routes`,
                    description: "Veja “It takes ten minutes” e outras formas de falar de tempo.",
                },
            ]}
        >
            <IntroCard title="Horários do transporte">
                <p>
                    Quase toda viagem de transporte público depende de um horário: a que horas o ônibus
                    sai, quando o trem chega, de quanto em quanto tempo passa. Por isso, é essencial
                    saber falar as horas e entender essas informações.
                </p>
                <p>
                    Nesta lição, você vai aprender a dizer as horas e a conversar sobre horários.
                </p>
            </IntroCard>

            <StorySection>
                Lia está em um ponto de ônibus e quer chegar ao centro da cidade. Ela não sabe se o ônibus
                está perto de passar, então pergunta a um morador a que horas ele sai, a que horas chega
                e de quanto em quanto tempo passa. Em três perguntas, ela organiza o dia.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What time does the next bus leave?", "A que horas sai o próximo ônibus?"],
                    ["It leaves at a quarter past nine.", "Sai às nove e quinze."],
                    ["And what time does it arrive downtown?", "E a que horas ele chega ao centro?"],
                    ["It arrives at ten o’clock.", "Chega às dez horas."],
                    ["How often does it run?", "De quanto em quanto tempo ele passa?"],
                    ["Every fifteen minutes.", "A cada quinze minutos."],
                    ["Thank you!", "Obrigada!"],
                ]}
            >
                Repare no uso de <strong>at</strong> com os horários (&ldquo;at a quarter past nine&rdquo;,
                &ldquo;at ten o&rsquo;clock&rdquo;) e de <strong>every</strong> com a frequência.
            </DialogueSection>

            <Observation>
                💡 &ldquo;What time is it?&rdquo; pergunta a hora que é agora. &ldquo;What time does it
                leave?&rdquo; pergunta a hora em que algo acontece.
            </Observation>

            <LessonSection id="horas" title="Como dizer as horas" icon={Clock}>
                <LessonTable
                    headers={["Horário", "Em inglês", "Outra forma"]}
                    rows={[
                        ["8:00", "It’s eight o’clock.", "It’s eight."],
                        ["8:15", "It’s a quarter past eight.", "It’s eight fifteen."],
                        ["8:30", "It’s half past eight.", "It’s eight thirty."],
                        ["8:45", "It’s a quarter to nine.", "It’s eight forty-five."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Nos Estados Unidos, também se diz &ldquo;a quarter after eight&rdquo;. Para a manhã e a
                    tarde, usamos <strong>a.m.</strong> e <strong>p.m.</strong>: 9 a.m. e 9 p.m.
                </p>
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas e respostas sobre horários" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["What time does the bus leave?", "A que horas o ônibus sai?"],
                        ["It leaves at 8:15.", "Sai às 8h15."],
                        ["What time does it arrive?", "A que horas ele chega?"],
                        ["It leaves in ten minutes.", "Sai daqui a dez minutos."],
                        ["How often does it run?", "De quanto em quanto tempo ele passa?"],
                        ["Every ten minutes.", "A cada dez minutos."],
                        ["The last train is at 11:30 p.m.", "O último trem é às 23h30."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="situacao" title="Situação do transporte">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["on time", "no horário"],
                        ["early", "adiantado"],
                        ["late / delayed", "atrasado"],
                        ["canceled", "cancelado"],
                        ["departure", "partida, saída"],
                        ["arrival", "chegada"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “às” e “em” de formas diferentes. Veja erros comuns:"
                rows={[
                    ["The bus leaves in 8:15.", "The bus leaves at 8:15.", "Para a hora exata, use “at”. Use “in” para daqui a quanto tempo: in ten minutes."],
                    ["What hour does the bus leave?", "What time does the bus leave?", "Para perguntar o horário de algo, use “what time”."],
                    ["The bus is delay.", "The bus is late. / The bus is delayed.", "Para dizer que está atrasado, use “late” ou “delayed”."],
                ]}
            />

            <CulturalNote>
                Em tabelas de horários de muitos países, os horários aparecem no formato de 24 horas
                (por exemplo, 18:30). Nos Estados Unidos, o mais comum é o formato de 12 horas, com
                a.m. e p.m. Em inglês americano, escreve-se &ldquo;canceled&rdquo;, e, no britânico,
                &ldquo;cancelled&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer 8:30 em inglês?",
                        answer: "It’s half past eight. (ou “It’s eight thirty.”)",
                    },
                    {
                        prompt: "Como perguntar a que horas o ônibus sai?",
                        answer: "What time does the bus leave?",
                    },
                    {
                        prompt: "Corrija: “The bus leaves in 8:15.”",
                        answer: "The bus leaves at 8:15.",
                    },
                    {
                        prompt: "Corrija: “The bus is delay.”",
                        answer: "The bus is late. (ou “The bus is delayed.”)",
                    },
                    {
                        prompt: "O que significa “Every ten minutes”?",
                        answer: "A cada dez minutos.",
                    },
                    {
                        prompt: "Escreva uma frase dizendo a que horas o seu ônibus ou transporte costuma sair.",
                        answer: "Resposta pessoal. Um exemplo: “My bus leaves at 7:30 a.m.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}