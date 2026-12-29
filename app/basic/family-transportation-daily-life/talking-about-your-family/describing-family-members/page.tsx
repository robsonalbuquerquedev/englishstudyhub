import { ListChecks, Smile } from "lucide-react";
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
const SLUG = "describing-family-members";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a descrever pessoas da família em inglês: tall, kind, funny, has brown hair e looks like, com ordem das palavras, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Emma", text: "Who is that man?" },
    { speaker: "Noah", text: "That's my father. He's tall and he has a beard." },
    { speaker: "Emma", text: "He looks kind." },
    { speaker: "Noah", text: "He is! He's very funny, too." },
    { speaker: "Emma", text: "And you look like him." },
    { speaker: "Noah", text: "Thanks! Everyone says that." },
];

export default function DescribingFamilyMembersPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda a descrever como as pessoas da sua família são, por fora e por dentro."
            objectives={[
                "Descrever a aparência: tall, short, young, old, long hair, blue eyes",
                "Descrever a personalidade: kind, funny, shy, friendly",
                "Usar is e has de forma correta ao descrever",
                "Dizer com quem alguém se parece: looks like",
            ]}
            takeaways={[
                "Para características gerais, use o verbo to be: “He is tall.”",
                "Para cabelo, olhos e barba, use have/has: “She has long hair.”",
                "O adjetivo vem antes do substantivo: “a very tall man”.",
                "Para dizer com quem alguém se parece: “She looks like her mother.”",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "“He is tall” e “She is kind” usam o verbo to be.",
                },
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${PREV_TOPIC}/subject-pronouns`,
                    description: "Revise he, she e they ao descrever pessoas.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Describing Cities and Places",
                    href: "/basic/adjectives-travel-experiences/describing-cities-and-places",
                    description: "Use adjetivos também para descrever cidades e lugares.",
                },
            ]}
        >
            <IntroCard title="Como é a sua família?">
                <p>
                    Falar da família inclui dizer como as pessoas são: se são altas, simpáticas,
                    engraçadas. Para isso, usamos adjetivos e dois verbos muito comuns: <em>to be</em> e{" "}
                    <em>to have</em>.
                </p>
                <p>
                    Nesta lição, você vai aprender os adjetivos mais usados e a escolher entre{" "}
                    <strong>is</strong> e <strong>has</strong>.
                </p>
            </IntroCard>

            <StorySection>
                Noah mostra uma foto do pai a uma amiga. Ela pergunta quem é, e ele descreve: alto, de
                barba, gentil e engraçado. A amiga completa dizendo que Noah se parece com ele. Uma
                descrição simples já deixa a conversa viva.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Who is that man?", "Quem é aquele homem?"],
                    ["That’s my father. He’s tall and he has a beard.", "Aquele é o meu pai. Ele é alto e tem barba."],
                    ["He looks kind.", "Ele parece gentil."],
                    ["He is! He’s very funny, too.", "Ele é! Ele também é muito engraçado."],
                    ["And you look like him.", "E você se parece com ele."],
                    ["Thanks! Everyone says that.", "Obrigado! Todo mundo diz isso."],
                ]}
            >
                Repare em dois verbos: <strong>is</strong> para características (&ldquo;He&rsquo;s tall&rdquo;)
                e <strong>has</strong> para o que a pessoa tem (&ldquo;he has a beard&rdquo;).
            </DialogueSection>

            <Observation>
                💡 Para cabelo, olhos, barba e óculos, usamos <strong>have/has</strong>: &ldquo;She has
                brown eyes.&rdquo; Para a altura e a personalidade, usamos <strong>to be</strong>.
            </Observation>

            <LessonSection id="aparencia" title="Aparência" icon={Smile}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["tall", "alto(a)"],
                        ["short", "baixo(a)"],
                        ["young", "jovem"],
                        ["old", "idoso(a), velho(a)"],
                        ["slim", "magro(a), esbelto(a)"],
                        ["long hair / short hair", "cabelo comprido / curto"],
                        ["brown eyes / blue eyes", "olhos castanhos / azuis"],
                        ["a beard", "barba"],
                        ["glasses", "óculos"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="personalidade" title="Personalidade">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["kind", "gentil, bondoso(a)"],
                        ["funny", "engraçado(a)"],
                        ["friendly", "simpático(a)"],
                        ["shy", "tímido(a)"],
                        ["serious", "sério(a)"],
                        ["generous", "generoso(a)"],
                        ["hard-working", "trabalhador(a)"],
                        ["quiet", "calado(a), tranquilo(a)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="is-has" title="Is ou has?" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português", "Verbo"]}
                    rows={[
                        ["He is tall.", "Ele é alto.", "to be: característica"],
                        ["She is very kind.", "Ela é muito gentil.", "to be: personalidade"],
                        ["She has long hair.", "Ela tem cabelo comprido.", "have/has: o que a pessoa tem"],
                        ["He has blue eyes.", "Ele tem olhos azuis.", "have/has: o que a pessoa tem"],
                        ["I have a beard.", "Eu tenho barba.", "have: com I, you, we e they"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="looks-like" title="Com quem se parece">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["She looks like her mother.", "Ela se parece com a mãe."],
                        ["I look like my father.", "Eu me pareço com o meu pai."],
                        ["He looks kind.", "Ele parece gentil."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, o adjetivo costuma vir depois do substantivo. Em inglês, vem antes. Veja erros comuns:"
                rows={[
                    ["He is a man very tall.", "He is a very tall man.", "Em inglês, o adjetivo vem antes do substantivo."],
                    ["She has hair long.", "She has long hair.", "O adjetivo vem antes: long hair."],
                    ["She is have brown eyes.", "She has brown eyes.", "Não misture “is” com “have”. Use só “has”."],
                    ["He have a beard.", "He has a beard.", "Com he, she e it, o verbo have vira has."],
                ]}
            />

            <CulturalNote>
                Ao descrever pessoas, em geral é melhor usar palavras positivas ou neutras. Evite comentários
                sobre peso, idade ou aparência que possam ofender. Por exemplo, &ldquo;slim&rdquo; costuma
                soar mais positivo que &ldquo;thin&rdquo;. Em dúvida, prefira falar da personalidade:
                &ldquo;She is very kind.&rdquo;
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: She ____ long hair. (is ou has)",
                        answer: "has. “She has long hair.”",
                    },
                    {
                        prompt: "Complete: He ____ tall. (is ou has)",
                        answer: "is. “He is tall.”",
                    },
                    {
                        prompt: "Corrija: “She has hair long.”",
                        answer: "She has long hair.",
                    },
                    {
                        prompt: "Corrija: “He is a man very tall.”",
                        answer: "He is a very tall man.",
                    },
                    {
                        prompt: "Como dizer “Ela se parece com a mãe” em inglês?",
                        answer: "She looks like her mother.",
                    },
                    {
                        prompt: "Escreva duas frases descrevendo alguém da sua família: uma sobre a aparência e outra sobre a personalidade.",
                        answer: "Resposta pessoal. Um exemplo: “My sister has long black hair. She is very funny.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}