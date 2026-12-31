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

const HUB = "/basic/daily-routine-food-clothing/clothes-and-shopping";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "what-are-you-wearing";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a dizer o que você está vestindo em inglês com o Present Continuous: What are you wearing?, I’m wearing…, Is she wearing…?, com exercícios.",
});

const dialogue = [
    { speaker: "Mia", text: "Is that you in the photo? What are you wearing?" },
    { speaker: "Tom", text: "I'm wearing a black jacket and blue jeans." },
    { speaker: "Mia", text: "And what's Sara wearing?" },
    { speaker: "Tom", text: "She's wearing a red dress and white sneakers." },
    { speaker: "Mia", text: "You both look great!" },
];

export default function WhatAreYouWearingPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda a dizer o que alguém está vestindo agora, usando o Present Continuous."
            objectives={[
                "Perguntar e responder “What are you wearing?”",
                "Formar frases com o Present Continuous: am / is / are + verbo com -ing",
                "Diferenciar o Present Simple (hábito) do Present Continuous (agora)",
                "Descrever o look de uma pessoa",
            ]}
            takeaways={[
                "Para o que está acontecendo agora, use am / is / are + verbo com -ing: “I’m wearing a jacket.”",
                "Para hábitos, continue no Present Simple: “I wear a jacket every winter.”",
                "Pergunta: “What are you wearing?”. Resposta curta: “Yes, she is.” / “No, he isn’t.”",
                "Verbos como like, love, want e know normalmente não usam -ing.",
            ]}
            related={[
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${DLH}/daily-habits`,
                    description: "Compare o Present Simple (hábitos) com o Present Continuous (agora).",
                },
                {
                    label: "Describing People in Your Family",
                    href: `${TAY}/describing-family-members`,
                    description: "Junte a roupa com a aparência: “She has long hair and is wearing glasses.”",
                },
            ]}
        >
            <IntroCard title="O que você está vestindo?">
                <p>
                    Quando falamos do que alguém está vestindo agora, em uma foto, em uma festa ou em uma
                    chamada de vídeo, usamos um tempo verbal novo: o <strong>Present Continuous</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender a formá-lo e a diferenciá-lo do Present Simple que você já
                    conhece.
                </p>
            </IntroCard>

            <StorySection>
                Mia olha uma foto de uma festa e quer saber como as pessoas estavam vestidas. Ela pergunta a
                Tom o que ele está vestindo e o que a Sara está vestindo. As respostas descrevem as roupas
                de cada um, com adjetivos e cores.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Is that you in the photo? What are you wearing?", "É você na foto? O que você está vestindo?"],
                    ["I’m wearing a black jacket and blue jeans.", "Estou vestindo uma jaqueta preta e uma calça jeans azul."],
                    ["And what’s Sara wearing?", "E o que a Sara está vestindo?"],
                    ["She’s wearing a red dress and white sneakers.", "Ela está vestindo um vestido vermelho e tênis brancos."],
                    ["You both look great!", "Vocês dois estão ótimos!"],
                ]}
            >
                Repare na estrutura: <strong>I&rsquo;m</strong> + <strong>wearing</strong>,{" "}
                <strong>She&rsquo;s</strong> + <strong>wearing</strong>. O verbo <em>to be</em> (am, is, are)
                vem antes, e o verbo principal ganha <strong>-ing</strong>.
            </DialogueSection>

            <Observation>
                💡 Compare: &ldquo;I <strong>wear</strong> a jacket every winter&rdquo; (hábito, Present
                Simple) e &ldquo;I&rsquo;m <strong>wearing</strong> a jacket today&rdquo; (agora, Present
                Continuous).
            </Observation>

            <LessonSection id="forma" title="Como formar o Present Continuous" icon={ListChecks}>
                <LessonTable
                    headers={["Sujeito", "To be", "Verbo + -ing", "Exemplo"]}
                    rows={[
                        ["I", "am (I’m)", "wearing", "I’m wearing a hat."],
                        ["you / we / they", "are (you’re…)", "wearing", "They’re wearing boots."],
                        ["he / she / it", "is (she’s…)", "wearing", "She’s wearing a scarf."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="ortografia" title="Como escrever o -ing">
                <LessonTable
                    headers={["Regra", "Exemplos"]}
                    rows={[
                        ["a maioria dos verbos: acrescente -ing", "wear → wearing, try on → trying on"],
                        ["verbos que terminam em -e: tire o e", "make → making, have → having"],
                        ["verbos curtos terminados em consoante-vogal-consoante: dobre a última letra", "shop → shopping, put on → putting on"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas e respostas" icon={Smile}>
                <LessonTable
                    headers={["Pergunta", "Resposta curta (sim)", "Resposta curta (não)"]}
                    rows={[
                        ["What are you wearing?", "I’m wearing a blue shirt.", "—"],
                        ["Are you wearing jeans?", "Yes, I am.", "No, I’m not."],
                        ["Is she wearing a hat?", "Yes, she is.", "No, she isn’t."],
                        ["Are they wearing boots?", "Yes, they are.", "No, they aren’t."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="descrevendo-o-look" title="Descrevendo o look">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["He’s wearing a white shirt and black pants.", "Ele está vestindo uma camisa branca e calça preta."],
                        ["She’s wearing a long red dress.", "Ela está vestindo um vestido vermelho longo."],
                        ["She has long hair and she’s wearing glasses.", "Ela tem cabelo comprido e está de óculos."],
                        ["I’m not wearing a coat today.", "Eu não estou de casaco hoje."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “estou usando” é uma única forma. Em inglês, o verbo to be é obrigatório. Veja erros comuns:"
                rows={[
                    ["I wearing a jacket.", "I’m wearing a jacket.", "Falta o verbo to be (am)."],
                    ["I am wear a jacket.", "I’m wearing a jacket.", "Depois de am, is ou are, o verbo termina em -ing."],
                    ["What you are wearing?", "What are you wearing?", "Na pergunta, o verbo to be vem antes do sujeito."],
                ]}
            />

            <CulturalNote>
                Em muitos lugares de trabalho e eventos, existe um <strong>dress code</strong>, que indica o
                tipo de roupa esperado: <em>formal</em>, <em>business casual</em> ou <em>casual</em>.
                Perguntar &ldquo;What should I wear?&rdquo; é comum, e a resposta costuma usar essas palavras.
                Elogiar a roupa de alguém (&ldquo;I like your jacket!&rdquo;) é uma forma simpática de começar
                uma conversa.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: She ____ wearing a red dress. (is ou are)",
                        answer: "is. “She is (She’s) wearing a red dress.”",
                    },
                    {
                        prompt: "Corrija: “I wearing a jacket.”",
                        answer: "I’m wearing a jacket.",
                    },
                    {
                        prompt: "Corrija: “What you are wearing?”",
                        answer: "What are you wearing?",
                    },
                    {
                        prompt: "Escreva a forma -ing de “shop” e de “make”.",
                        answer: "shopping e making. (shop dobra a última letra, make perde o e)",
                    },
                    {
                        prompt: "Qual é a diferença entre “I wear jeans” e “I’m wearing jeans”?",
                        answer: "“I wear jeans” fala de um hábito. “I’m wearing jeans” fala do que você veste agora.",
                    },
                    {
                        prompt: "Escreva duas frases dizendo o que você está vestindo agora.",
                        answer: "Resposta pessoal. Um exemplo: “I’m wearing a gray T-shirt. I’m wearing blue jeans.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}