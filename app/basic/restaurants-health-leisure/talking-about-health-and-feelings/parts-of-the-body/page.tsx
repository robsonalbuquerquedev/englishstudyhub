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

const HUB = "/basic/restaurants-health-leisure/talking-about-health-and-feelings";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "parts-of-the-body";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda as partes do corpo em inglês: head, eyes, arm, hand, back, knee, foot e mais, os plurais irregulares (tooth, teeth) e como dizer que algo dói, com exercícios.",
});

const dialogue = [
    { speaker: "Teacher", text: "Raise your right arm." },
    { speaker: "Student", text: "Like this?" },
    { speaker: "Teacher", text: "Yes. Now bend your knees." },
    { speaker: "Student", text: "Ouch! My back hurts." },
    { speaker: "Teacher", text: "OK. Stop. Sit down and rest." },
];

export default function PartsOfTheBodyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda o nome das partes do corpo em inglês, a base para falar de saúde e sintomas."
            objectives={[
                "Conhecer o nome das principais partes do corpo",
                "Usar os plurais irregulares: tooth → teeth, foot → feet",
                "Dizer que uma parte do corpo dói: My back hurts",
                "Entender instruções simples com partes do corpo",
            ]}
            takeaways={[
                "Cabeça e rosto: head, face, eyes, ears, nose, mouth e teeth.",
                "Com partes do corpo, usamos o possessivo: “My arm hurts.”, e não “The arm hurts.”",
                "Plurais irregulares: tooth → teeth, foot → feet.",
                "“Hurt” não muda no presente com I, you, we e they: “My legs hurt.” Com he, she e it: “hurts”.",
            ]}
            related={[
                {
                    label: "Describing People in Your Family",
                    href: `${TAY}/describing-family-members`,
                    description: "Veja como descrever a aparência de uma pessoa.",
                },
                {
                    label: "Possessive Adjectives: My, Your, His, Her",
                    href: `${TAY}/possessive-adjectives`,
                    description: "Revise my, your, his e her, que acompanham as partes do corpo.",
                },
            ]}
        >
            <IntroCard title="O corpo em inglês">
                <p>
                    Para falar de saúde, o primeiro passo é saber o nome das partes do corpo. Você vai usar
                    essas palavras para dizer onde dói, para entender um médico e até para seguir uma aula de
                    ginástica em inglês.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário básico do corpo e como dizer que algo dói.
                </p>
            </IntroCard>

            <StorySection>
                Em uma aula de alongamento, a professora dá instruções e o aluno tenta acompanhar. Quando
                dobra os joelhos, ele sente dor nas costas e avisa. Com poucas palavras, a professora
                entende e pede que ele pare e descanse.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Raise your right arm.", "Levante o seu braço direito."],
                    ["Like this?", "Assim?"],
                    ["Yes. Now bend your knees.", "Sim. Agora dobre os joelhos."],
                    ["Ouch! My back hurts.", "Ai! As minhas costas doem."],
                    ["OK. Stop. Sit down and rest.", "Certo. Pare. Sente-se e descanse."],
                ]}
            >
                Repare em &ldquo;<strong>your</strong> right arm&rdquo; e &ldquo;<strong>My</strong> back
                hurts&rdquo;: com partes do corpo, o inglês usa o possessivo. E &ldquo;Ouch!&rdquo; é o que
                dizemos quando sentimos uma dor rápida.
            </DialogueSection>

            <Observation>
                💡 <strong>Back</strong> significa &ldquo;costas&rdquo;, e também &ldquo;de volta&rdquo;. O
                contexto mostra qual é: &ldquo;My back hurts&rdquo; fala das costas.
            </Observation>

            <LessonSection id="cabeca" title="Cabeça e rosto" icon={User}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["head", "cabeça"],
                        ["face", "rosto"],
                        ["eye / eyes", "olho / olhos"],
                        ["ear / ears", "orelha / orelhas"],
                        ["nose", "nariz"],
                        ["mouth", "boca"],
                        ["tooth / teeth", "dente / dentes"],
                        ["tongue", "língua"],
                        ["hair", "cabelo"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="tronco" title="Tronco, braços e pernas" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["neck", "pescoço"],
                        ["shoulder", "ombro"],
                        ["chest", "peito"],
                        ["back", "costas"],
                        ["stomach", "estômago, barriga"],
                        ["arm / elbow", "braço / cotovelo"],
                        ["hand / finger", "mão / dedo (da mão)"],
                        ["leg / knee", "perna / joelho"],
                        ["foot / feet / toe", "pé / pés / dedo do pé"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="doi" title="Dizendo que algo dói">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["My head hurts.", "Minha cabeça dói."],
                        ["My legs hurt.", "Minhas pernas doem."],
                        ["Her back hurts.", "As costas dela doem."],
                        ["Where does it hurt?", "Onde dói?"],
                        ["It hurts here.", "Dói aqui."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="instrucoes" title="Instruções com o corpo">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Raise your arm.", "Levante o braço."],
                        ["Bend your knees.", "Dobre os joelhos."],
                        ["Touch your nose.", "Toque o nariz."],
                        ["Turn your head.", "Vire a cabeça."],
                        ["Open your mouth.", "Abra a boca."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, é comum usar o artigo (“a cabeça dói”). Em inglês, usamos o possessivo. Veja erros comuns:"
                rows={[
                    ["The my head hurts.", "My head hurts.", "Não use artigo junto com o possessivo."],
                    ["The arm hurts.", "My arm hurts.", "Com partes do corpo, use o possessivo: my, your, his, her."],
                    ["I have two foots.", "I have two feet.", "O plural de “foot” é “feet”. O plural de “tooth” é “teeth”."],
                    ["My legs hurts.", "My legs hurt.", "Com plural (legs), o verbo não leva -s."],
                ]}
            />

            <CulturalNote>
                Em inglês, <strong>stomach</strong> serve tanto para o estômago quanto para a barriga.
                Informalmente, crianças e familiares dizem <strong>tummy</strong>. Esta é uma aula de inglês e
                não substitui a orientação de um profissional de saúde: em caso de dor forte ou persistente,
                procure atendimento médico.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “joelho” em inglês?",
                        answer: "Knee.",
                    },
                    {
                        prompt: "Qual é o plural de “foot”?",
                        answer: "Feet.",
                    },
                    {
                        prompt: "Corrija: “The my head hurts.”",
                        answer: "My head hurts.",
                    },
                    {
                        prompt: "Corrija: “My legs hurts.”",
                        answer: "My legs hurt.",
                    },
                    {
                        prompt: "Como perguntar “Onde dói?” em inglês?",
                        answer: "Where does it hurt?",
                    },
                    {
                        prompt: "Escreva três frases dizendo o que dói em uma pessoa (por exemplo, depois de um dia de trabalho).",
                        answer: "Resposta pessoal. Um exemplo: “My back hurts. My feet hurt. His neck hurts.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}