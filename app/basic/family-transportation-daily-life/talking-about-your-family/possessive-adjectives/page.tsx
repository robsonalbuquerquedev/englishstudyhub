import { ListChecks, User } from "lucide-react";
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
const SLUG = "possessive-adjectives";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda os possessive adjectives em inglês: my, your, his, her, its, our e their, como escolher o certo e o uso do ’s, com exemplos sobre família e exercícios.",
});

const dialogue = [
    { speaker: "Lena", text: "Is that your brother?" },
    { speaker: "Omar", text: "Yes, his name is Karim." },
    { speaker: "Lena", text: "And is that your sister?" },
    { speaker: "Omar", text: "Yes, her name is Salma. Their parents are my parents too!" },
    { speaker: "Lena", text: "Ha! And this is our teacher." },
    { speaker: "Omar", text: "Yes, her class is great." },
];

export default function PossessiveAdjectivesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda as palavras que mostram a quem algo pertence: my, your, his, her, its, our e their."
            objectives={[
                "Conhecer os possessive adjectives: my, your, his, her, its, our e their",
                "Escolher o possessivo certo com base em quem é o dono",
                "Usar o ’s para mostrar posse com pessoas",
                "Evitar erros comuns, como o artigo antes do possessivo",
            ]}
            takeaways={[
                "Os possessive adjectives são: my, your, his, her, its, our e their.",
                "O possessivo concorda com o dono: Mark → his, Ana → her.",
                "Não usamos artigo antes do possessivo: “my mother”, e não “the my mother”.",
                "O ’s mostra posse com pessoas: “Ana’s brother”. “Its” não leva apóstrofo.",
            ]}
            related={[
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${PREV_TOPIC}/subject-pronouns`,
                    description: "Cada pronome (I, you, he…) tem o seu possessivo. Revise os pronomes.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "May I Borrow a Lamp?",
                    href: "/intermediate/weather-sports-personal-skills/may-i-borrow-a-lamp",
                    description: "Veja também os possessive pronouns: mine, yours, his e hers.",
                },
            ]}
        >
            <IntroCard title="De quem é?">
                <p>
                    Quando falamos da família, usamos a toda hora palavras como &ldquo;meu&rdquo;,
                    &ldquo;seu&rdquo; e &ldquo;dela&rdquo;: meu pai, a mãe dele, a casa deles. Em inglês,
                    elas se chamam <strong>possessive adjectives</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender a usá-las e a escolher a certa. Isso evita muita
                    confusão, principalmente com &ldquo;seu&rdquo; e &ldquo;sua&rdquo;, que em português
                    podem ter vários sentidos.
                </p>
            </IntroCard>

            <StorySection>
                Lena e Omar olham um álbum de fotos. Em poucos segundos, eles falam de &ldquo;his
                name&rdquo;, &ldquo;her name&rdquo;, &ldquo;their parents&rdquo; e &ldquo;our teacher&rdquo;.
                Cada possessivo mostra, de forma clara, de quem se fala.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Is that your brother?", "Aquele é o seu irmão?"],
                    ["Yes, his name is Karim.", "Sim, o nome dele é Karim."],
                    ["And is that your sister?", "E aquela é a sua irmã?"],
                    ["Yes, her name is Salma. Their parents are my parents too!", "Sim, o nome dela é Salma. Os pais deles são os meus pais também!"],
                    ["Ha! And this is our teacher.", "Ha! E esta é a nossa professora."],
                    ["Yes, her class is great.", "Sim, a aula dela é ótima."],
                ]}
            >
                Repare que <strong>his</strong> e <strong>her</strong> mudam conforme o dono: Karim é
                homem (his), e Salma é mulher (her). Em português, &ldquo;dele&rdquo; e &ldquo;dela&rdquo;
                fazem a mesma distinção.
            </DialogueSection>

            <Observation>
                💡 O possessivo em inglês concorda com <strong>o dono</strong>, e não com a coisa que
                pertence a ele. Se o dono é Mark (he), usamos <strong>his</strong>, seja &ldquo;his
                mother&rdquo; ou &ldquo;his brothers&rdquo;.
            </Observation>

            <LessonSection id="tabela" title="Possessive adjectives" icon={User}>
                <LessonTable
                    headers={["Pronome", "Possessivo", "Exemplo"]}
                    rows={[
                        ["I", "my", "My mother is a teacher."],
                        ["you", "your", "Your brother is tall."],
                        ["he", "his", "His sister lives in Recife."],
                        ["she", "her", "Her father is a doctor."],
                        ["it", "its", "The dog loves its bed."],
                        ["we", "our", "Our grandparents live here."],
                        ["they", "their", "Their children are young."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="seu-sua" title="O problema do “seu” e do “sua”" icon={ListChecks}>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Em português, &ldquo;seu&rdquo; e &ldquo;sua&rdquo; podem significar &ldquo;seu
                    (de você)&rdquo;, &ldquo;dele&rdquo;, &ldquo;dela&rdquo; ou &ldquo;deles&rdquo;. Em
                    inglês, cada um tem a sua palavra:
                </p>

                <LessonTable
                    headers={["Em português", "Em inglês"]}
                    rows={[
                        ["Seu pai (de você)", "your father"],
                        ["Seu pai (dele)", "his father"],
                        ["Seu pai (dela)", "her father"],
                        ["Seu pai (deles)", "their father"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="posse-com-s" title="O ’s para mostrar posse">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Ana’s brother is a doctor.", "O irmão da Ana é médico."],
                        ["My mother’s sister is my aunt.", "A irmã da minha mãe é a minha tia."],
                        ["My parents’ house is big.", "A casa dos meus pais é grande."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Com palavras no plural que já terminam em <strong>s</strong>, como parents, basta o
                    apóstrofo: <strong>parents’</strong>.
                </p>
            </LessonSection>

            <MindTheGap
                intro="Em português, é comum usar o artigo antes do possessivo (“o meu pai”). Em inglês, não. Veja erros comuns:"
                rows={[
                    ["The my mother is a teacher.", "My mother is a teacher.", "Em inglês, não usamos artigo antes do possessivo."],
                    ["Mark loves her mother.", "Mark loves his mother.", "O possessivo concorda com o dono (Mark = he → his)."],
                    ["I like you house.", "I like your house.", "“You” é o pronome. O possessivo é “your”."],
                    ["The dog loves it’s bed.", "The dog loves its bed.", "“Its” (posse) não leva apóstrofo. “It’s” significa “it is”."],
                ]}
            />

            <CulturalNote>
                Em inglês, falar &ldquo;my family&rdquo; ou &ldquo;my mother&rdquo; é o normal, sem artigo. Em
                conversas informais, as pessoas também usam o nome ou o apelido: &ldquo;Mom is at work&rdquo;
                (a mãe está no trabalho), como se fosse um nome próprio.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: Mark loves ____ mother. (dele)",
                        answer: "his. “Mark loves his mother.”",
                    },
                    {
                        prompt: "Complete: Ana and I love ____ grandparents. (nossos)",
                        answer: "our. “We love our grandparents.”",
                    },
                    {
                        prompt: "Corrija: “The my father is a doctor.”",
                        answer: "My father is a doctor.",
                    },
                    {
                        prompt: "Corrija: “I like you house.”",
                        answer: "I like your house.",
                    },
                    {
                        prompt: "Como dizer “O irmão da Ana é médico” usando ’s?",
                        answer: "Ana’s brother is a doctor.",
                    },
                    {
                        prompt: "Escreva uma frase sobre alguém da sua família usando his ou her.",
                        answer: "Resposta pessoal. Um exemplo: “Her name is Maria. She is my sister.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}