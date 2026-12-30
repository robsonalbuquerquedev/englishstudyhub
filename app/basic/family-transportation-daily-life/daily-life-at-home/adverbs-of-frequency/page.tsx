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

const HUB = "/basic/family-transportation-daily-life/daily-life-at-home";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const SLUG = "adverbs-of-frequency";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os adverbs of frequency em inglês: always, usually, often, sometimes, rarely e never, onde colocá-los na frase e How often…?, com exercícios.",
});

const dialogue = [
    { speaker: "Mina", text: "How often do you clean your room?" },
    { speaker: "Joe", text: "I clean it once a week. And you?" },
    { speaker: "Mina", text: "I always clean my room on Sundays." },
    { speaker: "Joe", text: "Do you ever cook?" },
    { speaker: "Mina", text: "Yes, I often cook dinner. My brother rarely cooks." },
    { speaker: "Joe", text: "I never cook!" },
];

export default function AdverbsOfFrequencyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda a dizer com que frequência você faz as coisas: sempre, quase sempre, às vezes, raramente, nunca."
            objectives={[
                "Conhecer os adverbs of frequency: always, usually, often, sometimes, rarely e never",
                "Colocar o advérbio no lugar certo da frase",
                "Perguntar e responder com How often…?",
                "Usar expressões como once a week e twice a month",
            ]}
            takeaways={[
                "Os adverbs of frequency vão de always (sempre) a never (nunca).",
                "O advérbio vem antes do verbo principal: “I always cook.” Mas vem depois do verbo to be: “She is always late.”",
                "Para perguntar: “How often do you clean your room?”.",
                "“Never” já é negativo: não use don’t com ele.",
            ]}
            related={[
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${HUB}/daily-habits`,
                    description: "Revise a estrutura do Present Simple, que combina com estes advérbios.",
                },
                {
                    label: "Talking About Distance and Routes",
                    href: `${AFD}/talking-about-distance-and-routes`,
                    description: "Veja “every ten minutes” e outras formas de falar de frequência.",
                },
            ]}
        >
            <IntroCard title="Com que frequência?">
                <p>
                    Quando falamos de hábitos, quase sempre queremos dizer a frequência: se você faz algo
                    todos os dias, às vezes ou nunca. Em inglês, usamos palavras curtas chamadas{" "}
                    <strong>adverbs of frequency</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender essas palavras, o lugar delas na frase e como perguntar
                    sobre frequência.
                </p>
            </IntroCard>

            <StorySection>
                Mina e Joe conversam sobre quem cuida da casa. Cada resposta traz uma frequência: &ldquo;once
                a week&rdquo;, &ldquo;always&rdquo;, &ldquo;often&rdquo;, &ldquo;rarely&rdquo;,
                &ldquo;never&rdquo;. Em poucas frases, dá para saber a rotina de cada um.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How often do you clean your room?", "Com que frequência você limpa o seu quarto?"],
                    ["I clean it once a week. And you?", "Eu limpo uma vez por semana. E você?"],
                    ["I always clean my room on Sundays.", "Eu sempre limpo o meu quarto aos domingos."],
                    ["Do you ever cook?", "Você cozinha alguma vez?"],
                    ["Yes, I often cook dinner. My brother rarely cooks.", "Sim, eu cozinho o jantar com frequência. O meu irmão raramente cozinha."],
                    ["I never cook!", "Eu nunca cozinho!"],
                ]}
            >
                Repare que o advérbio fica <strong>antes do verbo</strong>: &ldquo;I always clean&rdquo;,
                &ldquo;I often cook&rdquo;, &ldquo;he rarely cooks&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;Do you <strong>ever</strong> cook?&rdquo; pergunta se a pessoa cozinha
                &ldquo;alguma vez&rdquo;. É uma forma suave de perguntar sobre frequência.
            </Observation>

            <LessonSection id="escada" title="Dos mais frequentes aos menos frequentes" icon={Clock}>
                <LessonTable
                    headers={["Advérbio", "Em português", "Frequência aproximada"]}
                    rows={[
                        ["always", "sempre", "100%"],
                        ["usually", "geralmente", "cerca de 90%"],
                        ["often", "com frequência", "cerca de 70%"],
                        ["sometimes", "às vezes", "cerca de 50%"],
                        ["rarely", "raramente", "cerca de 10%"],
                        ["never", "nunca", "0%"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    As porcentagens são só uma referência. O sentido exato varia de pessoa para pessoa.
                </p>
            </LessonSection>

            <LessonSection id="posicao" title="Onde colocar o advérbio" icon={ListChecks}>
                <LessonTable
                    headers={["Posição", "Exemplo", "Em português"]}
                    rows={[
                        ["Antes do verbo principal", "I always wake up at six.", "Eu sempre acordo às seis."],
                        ["Depois do verbo to be", "She is usually at home.", "Ela geralmente está em casa."],
                        ["Com negativa: depois de don’t / doesn’t", "I don’t often cook.", "Eu não cozinho com frequência."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="how-often" title="How often…? e expressões de frequência">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How often do you clean your room?", "Com que frequência você limpa o seu quarto?"],
                        ["Every day.", "Todos os dias."],
                        ["Once a week.", "Uma vez por semana."],
                        ["Twice a month.", "Duas vezes por mês."],
                        ["Three times a year.", "Três vezes por ano."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, o advérbio pode ir em vários lugares da frase. Em inglês, o lugar é mais fixo. Veja erros comuns:"
                rows={[
                    ["I go always to school.", "I always go to school.", "O advérbio vem antes do verbo principal."],
                    ["She always is late.", "She is always late.", "Com o verbo to be, o advérbio vem depois."],
                    ["I never don’t cook.", "I never cook.", "“Never” já é negativo. Não use don’t com ele."],
                    ["One time a week.", "Once a week.", "Para uma vez, usamos “once”; para duas, “twice”."],
                ]}
            />

            <CulturalNote>
                Em inglês, &ldquo;usually&rdquo; e &ldquo;normally&rdquo; têm um sentido muito próximo. Já
                &ldquo;sometimes&rdquo; costuma aparecer no começo ou no meio da frase:
                &ldquo;Sometimes I cook&rdquo; ou &ldquo;I sometimes cook&rdquo;. Essas duas posições
                funcionam.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “nunca” em inglês?",
                        answer: "Never.",
                    },
                    {
                        prompt: "Corrija: “I go always to school.”",
                        answer: "I always go to school.",
                    },
                    {
                        prompt: "Corrija: “She always is late.”",
                        answer: "She is always late.",
                    },
                    {
                        prompt: "Corrija: “I never don’t cook.”",
                        answer: "I never cook.",
                    },
                    {
                        prompt: "Como perguntar “Com que frequência você cozinha?”",
                        answer: "How often do you cook?",
                    },
                    {
                        prompt: "Escreva três frases sobre a sua rotina com advérbios de frequência.",
                        answer: "Resposta pessoal. Um exemplo: “I always have breakfast at home. I sometimes cook dinner. I never wake up late.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}