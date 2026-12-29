import { ListChecks, Users } from "lucide-react";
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
const SLUG = "family-members";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário da família em inglês: mother, father, brother, sister, grandparents, aunt, uncle e cousin, com This is… e These are…, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Carla", text: "Is this your family?" },
    { speaker: "Ravi", text: "Yes! This is my mother, and this is my father." },
    { speaker: "Carla", text: "And who is this?" },
    { speaker: "Ravi", text: "That's my sister, Priya. She's ten." },
    { speaker: "Carla", text: "And the man with the hat?" },
    { speaker: "Ravi", text: "That's my grandfather. He's seventy-five." },
];

export default function FamilyMembersPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda o nome dos membros da família em inglês e como apresentá-los em uma foto ou em uma conversa."
            objectives={[
                "Conhecer o vocabulário da família próxima e da família estendida",
                "Usar This is… e These are… para apresentar pessoas",
                "Diferenciar singular e plural em palavras como child e children",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Família próxima: mother, father, brother, sister, son e daughter.",
                "Família estendida: grandparents, aunt, uncle e cousin.",
                "Use “This is…” para uma pessoa e “These are…” para várias.",
                "“Child” é singular e “children” é plural. “Siblings” são os irmãos, no geral.",
            ]}
            related={[
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${PREV_TOPIC}/subject-pronouns`,
                    description: "Revise he, she e they, que você vai usar para falar da família.",
                },
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“This is my mother” e “She’s ten” usam o verbo to be.",
                },
            ]}
        >
            <IntroCard title="A família em inglês">
                <p>
                    A família é um dos assuntos mais comuns em qualquer conversa: quem mora com você, se
                    você tem irmãos, como é a sua família. Para falar disso, o primeiro passo é conhecer as
                    palavras.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário da família e a frase básica para apresentar
                    alguém em uma foto.
                </p>
            </IntroCard>

            <StorySection>
                Ravi mostra uma foto de família a uma colega. Ele aponta cada pessoa e diz quem é: a mãe, o
                pai, a irmã e o avô. Com poucas palavras e a frase &ldquo;This is…&rdquo;, ele apresenta a
                família toda.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Is this your family?", "Esta é a sua família?"],
                    ["Yes! This is my mother, and this is my father.", "Sim! Esta é a minha mãe, e este é o meu pai."],
                    ["And who is this?", "E quem é esta?"],
                    ["That’s my sister, Priya. She’s ten.", "Aquela é a minha irmã, Priya. Ela tem dez anos."],
                    ["And the man with the hat?", "E o homem de chapéu?"],
                    ["That’s my grandfather. He’s seventy-five.", "Aquele é o meu avô. Ele tem setenta e cinco anos."],
                ]}
            >
                Repare em &ldquo;this is&rdquo; (algo perto) e &ldquo;that is&rdquo; (algo mais longe), e em
                como a idade usa o verbo to be: &ldquo;She&rsquo;s ten&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Em inglês, a palavra para mãe e pai tem formas informais: <strong>mom</strong> e{" "}
                <strong>dad</strong> (EUA), <strong>mum</strong> e <strong>dad</strong> (Reino Unido).
            </Observation>

            <LessonSection id="familia-proxima" title="Família próxima" icon={Users}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["mother / mom / mum", "mãe"],
                        ["father / dad", "pai"],
                        ["parents", "pais (pai e mãe)"],
                        ["brother", "irmão"],
                        ["sister", "irmã"],
                        ["siblings", "irmãos (irmãos e irmãs)"],
                        ["son", "filho"],
                        ["daughter", "filha"],
                        ["child / children", "filho(a) / filhos(as)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="familia-estendida" title="Família estendida">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["grandmother / grandma", "avó"],
                        ["grandfather / grandpa", "avô"],
                        ["grandparents", "avós"],
                        ["aunt", "tia"],
                        ["uncle", "tio"],
                        ["cousin", "primo(a)"],
                        ["niece", "sobrinha"],
                        ["nephew", "sobrinho"],
                        ["relatives", "parentes"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="por-casamento" title="Parentes por casamento">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["husband", "marido"],
                        ["wife", "esposa"],
                        ["partner", "parceiro(a)"],
                        ["mother-in-law", "sogra"],
                        ["father-in-law", "sogro"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="this-these" title="This is… e These are…" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["This is my mother.", "Esta é a minha mãe."],
                        ["That is my uncle.", "Aquele é o meu tio."],
                        ["These are my cousins.", "Estes são os meus primos."],
                        ["Those are my grandparents.", "Aqueles são os meus avós."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas palavras da família têm formas próprias em inglês. Veja erros comuns:"
                rows={[
                    ["I have two childs.", "I have two children.", "O plural de “child” é irregular: children."],
                    ["She is my mother’s sister. (e eu digo “mother sister”)", "She is my aunt.", "A palavra para tia é “aunt”. Não é preciso dizer “irmã da minha mãe”."],
                    ["These is my cousins.", "These are my cousins.", "Para plural, use “These are…”."],
                ]}
            />

            <CulturalNote>
                Em inglês, a palavra <strong>cousin</strong> serve para primos e primas, e{" "}
                <strong>sibling</strong> é usada para irmãos e irmãs, sem dizer o gênero. Em muitos
                países, as pessoas chamam os avós de <strong>grandma</strong> e <strong>grandpa</strong>{" "}
                no dia a dia. Essas formas informais são muito comuns.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “avó” em inglês?",
                        answer: "Grandmother (ou, informal, grandma).",
                    },
                    {
                        prompt: "Corrija: “I have two childs.”",
                        answer: "I have two children.",
                    },
                    {
                        prompt: "Corrija: “These is my cousins.”",
                        answer: "These are my cousins.",
                    },
                    {
                        prompt: "Como se diz “irmãos e irmãs” de forma geral?",
                        answer: "Siblings.",
                    },
                    {
                        prompt: "Como dizer “Aquele é o meu avô” em inglês?",
                        answer: "That is my grandfather. (ou “That’s my grandfather.”)",
                    },
                    {
                        prompt: "Escreva duas frases dizendo quem são duas pessoas da sua família, usando “This is…”.",
                        answer: "Resposta pessoal. Um exemplo: “This is my mother. This is my brother, Paulo.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}