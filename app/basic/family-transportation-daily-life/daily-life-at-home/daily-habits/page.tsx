import { ListChecks, Repeat } from "lucide-react";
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
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "daily-habits";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o Present Simple em inglês para falar de hábitos: she works, don’t e doesn’t, Do you…? e respostas curtas, com regras do -s, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Gabi", text: "What time do you wake up?" },
    { speaker: "Theo", text: "I wake up at six. And you?" },
    { speaker: "Gabi", text: "I wake up at seven. My brother wakes up at eight." },
    { speaker: "Theo", text: "Does he work?" },
    { speaker: "Gabi", text: "No, he doesn't. He studies at home." },
    { speaker: "Theo", text: "I don't study in the morning." },
];

export default function DailyHabitsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda o tempo verbal que usamos para falar de hábitos e rotinas: o Present Simple."
            objectives={[
                "Entender quando usar o Present Simple",
                "Formar frases afirmativas, com o -s da terceira pessoa",
                "Formar frases negativas com don’t e doesn’t",
                "Fazer perguntas com do e does e dar respostas curtas",
            ]}
            takeaways={[
                "O Present Simple fala de hábitos, rotinas e fatos: “I wake up at six.”",
                "Com he, she e it, o verbo ganha -s ou -es: “She works.”",
                "Para negar: “I don’t…” e “He doesn’t…”. Para perguntar: “Do you…?” e “Does he…?”.",
                "Depois de does e doesn’t, o verbo fica na forma base: “Does she work?”.",
            ]}
            related={[
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${PREV_TOPIC}/subject-pronouns`,
                    description: "Revise I, you, he, she, it, we e they, que definem a forma do verbo.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Você já viu Do you like…? como frase pronta. Agora entenda a regra.",
                },
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "Compare: o verbo to be tem regras diferentes das de verbos de ação.",
                },
            ]}
        >
            <IntroCard title="O tempo verbal dos hábitos">
                <p>
                    Para falar de rotina, a gente usa o <strong>Present Simple</strong>: o tempo do que
                    acontece sempre ou com frequência. &ldquo;Eu acordo às seis&rdquo;, &ldquo;Ela
                    trabalha em um hospital&rdquo;.
                </p>
                <p>
                    Você já usou frases assim em aulas anteriores, como &ldquo;Do you like coffee?&rdquo;.
                    Agora vai entender a regra por trás delas.
                </p>
            </IntroCard>

            <StorySection>
                Gabi e Theo falam sobre a hora de acordar e sobre o que as pessoas da família fazem durante
                o dia. As frases usam sempre o mesmo tempo verbal, com pequenas mudanças: um <em>-s</em>{" "}
                aqui, um <em>doesn&rsquo;t</em> ali.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What time do you wake up?", "A que horas você acorda?"],
                    ["I wake up at six. And you?", "Eu acordo às seis. E você?"],
                    ["I wake up at seven. My brother wakes up at eight.", "Eu acordo às sete. O meu irmão acorda às oito."],
                    ["Does he work?", "Ele trabalha?"],
                    ["No, he doesn’t. He studies at home.", "Não, não trabalha. Ele estuda em casa."],
                    ["I don’t study in the morning.", "Eu não estudo de manhã."],
                ]}
            >
                Repare em &ldquo;<strong>I</strong> wake up&rdquo; e &ldquo;my brother <strong>wakes</strong> up&rdquo;: com <em>he/she/it</em>, o verbo ganha <strong>-s</strong>. Na pergunta e na
                negativa, o verbo volta à forma base: &ldquo;Does he <strong>work</strong>?&rdquo;.
            </DialogueSection>

            <Observation>
                💡 <strong>Wake up</strong> é &ldquo;acordar&rdquo;. O verbo é <em>wake</em>, e{" "}
                <em>up</em> faz parte da expressão: &ldquo;She wakes up at seven.&rdquo;
            </Observation>

            <LessonSection id="afirmativa" title="Frases afirmativas" icon={Repeat}>
                <LessonTable
                    headers={["Sujeito", "Verbo", "Exemplo"]}
                    rows={[
                        ["I / you / we / they", "forma base", "I work. They live here."],
                        ["he / she / it", "verbo + -s / -es", "She works. He lives here."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="regra-do-s" title="Como escrever o -s" icon={ListChecks}>
                <LessonTable
                    headers={["Terminação do verbo", "Regra", "Exemplo"]}
                    rows={[
                        ["A maioria dos verbos", "acrescente -s", "work → works, live → lives"],
                        ["-ch, -sh, -s, -x, -o", "acrescente -es", "watch → watches, wash → washes, go → goes"],
                        ["consoante + y", "troque y por -ies", "study → studies"],
                        ["vogal + y", "acrescente -s", "play → plays"],
                        ["have", "forma irregular", "have → has"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="negativa-e-pergunta" title="Negativa, pergunta e resposta curta">
                <LessonTable
                    headers={["Tipo", "Estrutura", "Exemplo"]}
                    rows={[
                        ["Negativa", "don’t / doesn’t + verbo base", "I don’t work. She doesn’t work."],
                        ["Pergunta", "Do / Does + sujeito + verbo base", "Do you work? Does she work?"],
                        ["Resposta curta (sim)", "Yes, + pronome + do / does", "Yes, I do. Yes, she does."],
                        ["Resposta curta (não)", "No, + pronome + don’t / doesn’t", "No, I don’t. No, she doesn’t."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="quando-usar" title="Palavras que acompanham o Present Simple">
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["every day", "todos os dias"],
                        ["on Mondays", "às segundas-feiras"],
                        ["at six o’clock", "às seis horas"],
                        ["in the morning", "de manhã"],
                        ["on weekends", "nos fins de semana"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, o verbo muda de acordo com a pessoa. Em inglês, só a terceira pessoa muda. Veja erros comuns:"
                rows={[
                    ["She work in a hospital.", "She works in a hospital.", "Com he, she e it, o verbo ganha -s ou -es."],
                    ["He don’t like coffee.", "He doesn’t like coffee.", "Com he, she e it, a negativa é “doesn’t”."],
                    ["Does she works here?", "Does she work here?", "Depois de does, o verbo fica na forma base, sem -s."],
                    ["I am wake up at six.", "I wake up at six.", "Não use “am” com um verbo de ação."],
                ]}
            />

            <CulturalNote>
                Os horários de rotina variam entre os países. Em muitos lugares de língua inglesa, o jantar
                costuma ser mais cedo do que no Brasil. Por isso, vale perguntar com naturalidade:
                &ldquo;What time do you have dinner?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: She ____ (work) in a hospital.",
                        answer: "works. “She works in a hospital.”",
                    },
                    {
                        prompt: "Escreva a forma de “study” com he.",
                        answer: "studies. “He studies English.”",
                    },
                    {
                        prompt: "Corrija: “He don’t like coffee.”",
                        answer: "He doesn’t like coffee.",
                    },
                    {
                        prompt: "Corrija: “Does she works here?”",
                        answer: "Does she work here?",
                    },
                    {
                        prompt: "Responda “não” a: “Does your brother work?”",
                        answer: "No, he doesn’t.",
                    },
                    {
                        prompt: "Escreva três frases sobre a sua rotina com o Present Simple.",
                        answer: "Resposta pessoal. Um exemplo: “I wake up at six. I have breakfast at seven. I don’t work on Sundays.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}