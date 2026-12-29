import { Briefcase, Cake } from "lucide-react";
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

const HUB = "/basic/family-transportation-daily-life/talking-about-your-family";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "ages-and-jobs";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar da idade e da profissão de familiares em inglês: How old is…?, What does he do?, números, profissões e erros comuns, com exercícios.",
});

const dialogue = [
    { speaker: "Mia", text: "How old is your sister?" },
    { speaker: "Tom", text: "She's twenty-two. She's a university student." },
    { speaker: "Mia", text: "What does your father do?" },
    { speaker: "Tom", text: "He's an engineer. He works for a big company." },
    { speaker: "Mia", text: "And your mother?" },
    { speaker: "Tom", text: "She's a nurse. She works at a hospital." },
];

export default function AgesAndJobsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda a dizer a idade e a profissão das pessoas da sua família e a fazer essas perguntas."
            objectives={[
                "Dizer a idade de um familiar",
                "Usar os números de 1 a 100",
                "Dizer a profissão de um familiar",
                "Perguntar “How old is…?” e “What does he do?”",
            ]}
            takeaways={[
                "Para a idade: “She is twenty-two (years old).”",
                "Para perguntar: “How old is your sister?”.",
                "Para a profissão: “He is an engineer.” (com a ou an).",
                "Para perguntar a profissão: “What does your father do?”.",
            ]}
            related={[
                {
                    label: "Your Name and Basic Information",
                    href: `${PREV_TOPIC}/basic-information`,
                    description: "Revise a idade com to be: “I’m 20 years old”.",
                },
                {
                    label: "Introducing Yourself: Job and Hobbies",
                    href: `${SC}/introducing-yourself`,
                    description: "Revise as profissões e o uso de a e an.",
                },
            ]}
        >
            <IntroCard title="Idade e profissão da família">
                <p>
                    Quando falamos da família, é comum dizer quantos anos as pessoas têm e o que elas
                    fazem: &ldquo;Meu pai é engenheiro&rdquo;, &ldquo;Minha irmã tem 22 anos&rdquo;.
                </p>
                <p>
                    Nesta lição, você vai aprender a falar disso em inglês e a fazer as perguntas
                    correspondentes.
                </p>
            </IntroCard>

            <StorySection>
                Mia e Tom se conhecem melhor e começam a falar das famílias. Ela pergunta a idade da irmã
                dele e o que os pais fazem. Cada resposta traz uma informação nova e gera mais uma
                pergunta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How old is your sister?", "Quantos anos tem a sua irmã?"],
                    ["She’s twenty-two. She’s a university student.", "Ela tem vinte e dois anos. Ela é estudante universitária."],
                    ["What does your father do?", "O que o seu pai faz? (qual é a profissão dele?)"],
                    ["He’s an engineer. He works for a big company.", "Ele é engenheiro. Ele trabalha em uma empresa grande."],
                    ["And your mother?", "E a sua mãe?"],
                    ["She’s a nurse. She works at a hospital.", "Ela é enfermeira. Ela trabalha em um hospital."],
                ]}
            >
                Repare que a idade usa o verbo to be (&ldquo;She&rsquo;s twenty-two&rdquo;) e que a profissão
                leva o artigo <strong>a</strong> ou <strong>an</strong> (&ldquo;a nurse&rdquo;, &ldquo;an
                engineer&rdquo;).
            </DialogueSection>

            <Observation>
                💡 Para perguntar a profissão de outra pessoa, use <strong>does</strong>: &ldquo;What does
                your father do?&rdquo;. Com você, usamos <strong>do</strong>: &ldquo;What do you do?&rdquo;.
            </Observation>

            <LessonSection id="numeros" title="Números de 1 a 100" icon={Cake}>
                <LessonTable
                    headers={["Números", "Em inglês"]}
                    rows={[
                        ["1 a 10", "one, two, three, four, five, six, seven, eight, nine, ten"],
                        ["11 a 19", "eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen"],
                        ["20, 30, 40…", "twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety"],
                        ["21, 35, 48…", "twenty-one, thirty-five, forty-eight"],
                        ["100", "one hundred"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Atenção a números parecidos: <strong>thirteen</strong> (13) e <strong>thirty</strong>{" "}
                    (30). No primeiro, a força da voz fica no final: thir<strong>TEEN</strong>.
                </p>
            </LessonSection>

            <LessonSection id="idade" title="Falando da idade">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How old is your sister?", "Quantos anos tem a sua irmã?"],
                        ["She’s twenty-two.", "Ela tem vinte e dois anos."],
                        ["He’s forty-five years old.", "Ele tem quarenta e cinco anos."],
                        ["She’s in her thirties.", "Ela está na casa dos trinta anos."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="profissoes" title="Profissões" icon={Briefcase}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["teacher", "professor(a)"],
                        ["doctor", "médico(a)"],
                        ["nurse", "enfermeiro(a)"],
                        ["engineer", "engenheiro(a)"],
                        ["lawyer", "advogado(a)"],
                        ["accountant", "contador(a)"],
                        ["driver", "motorista"],
                        ["student", "estudante"],
                        ["retired", "aposentado(a)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="onde-trabalha" title="Falando do trabalho">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["What does your father do?", "Qual é a profissão do seu pai?"],
                        ["He’s an engineer.", "Ele é engenheiro."],
                        ["She works at a hospital.", "Ela trabalha em um hospital."],
                        ["He works for a big company.", "Ele trabalha para uma empresa grande."],
                        ["She studies at a university.", "Ela estuda em uma universidade."],
                        ["He’s retired.", "Ele está aposentado."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “tem 22 anos” usa o verbo ter. Em inglês, a idade usa o verbo to be. Veja erros comuns:"
                rows={[
                    ["She has twenty-two years.", "She is twenty-two years old.", "A idade usa to be (is), e não have."],
                    ["She is nurse.", "She is a nurse.", "Com profissões, use o artigo a ou an."],
                    ["What is your father?", "What does your father do?", "Para perguntar a profissão, use “What does… do?”."],
                    ["He works in a engineer.", "He is an engineer.", "Para a profissão, use “is a/an”. “Works” fala do lugar de trabalho."],
                ]}
            />

            <CulturalNote>
                Perguntar a idade de adultos que você acabou de conhecer pode ser considerado
                indelicado em muitos países de língua inglesa. Já falar da idade de familiares é
                natural, principalmente de crianças. Perguntar &ldquo;What do you do?&rdquo; sobre o
                trabalho é uma pergunta muito comum.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar a idade da sua irmã em inglês?",
                        answer: "How old is your sister?",
                    },
                    {
                        prompt: "Corrija: “She has twenty-two years.”",
                        answer: "She is twenty-two years old. (ou “She’s twenty-two.”)",
                    },
                    {
                        prompt: "Corrija: “She is nurse.”",
                        answer: "She is a nurse.",
                    },
                    {
                        prompt: "Como perguntar “Qual é a profissão do seu pai?”",
                        answer: "What does your father do?",
                    },
                    {
                        prompt: "Complete com a ou an: “He is ____ engineer.”",
                        answer: "an. “He is an engineer.”",
                    },
                    {
                        prompt: "Escreva duas frases dizendo a idade e a profissão de alguém da sua família.",
                        answer: "Resposta pessoal. Um exemplo: “My father is fifty. He is a driver.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}