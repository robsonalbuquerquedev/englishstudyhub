import { Lightbulb, ListChecks } from "lucide-react";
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
const SLUG = "choosing-what-to-wear";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a escolher o que vestir em inglês: What should I wear?, It suits you, It goes with…, match, dress code e roupas para o clima, com exercícios.",
});

const dialogue = [
    { speaker: "Eva", text: "What should I wear to the interview?" },
    { speaker: "Gus", text: "I think you should wear something formal." },
    { speaker: "Eva", text: "This black dress? Or the gray suit?" },
    { speaker: "Gus", text: "The gray suit looks more professional." },
    { speaker: "Eva", text: "Good idea. And these shoes?" },
    { speaker: "Gus", text: "They match perfectly." },
];

export default function ChoosingWhatToWearPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda a escolher a roupa certa para o clima e para a ocasião, e a pedir e dar opinião."
            objectives={[
                "Escolher roupas de acordo com o clima",
                "Usar What should I wear? e You should wear…",
                "Falar do estilo da ocasião: formal, casual, dress code",
                "Dar opinião: It suits you, It goes with…, It matches",
            ]}
            takeaways={[
                "Para pedir conselho: “What should I wear to the interview?”",
                "Para aconselhar: “You should wear something formal.”",
                "Para dizer que combina: “It goes with…” ou “It matches…” (e não “combine”).",
                "Use “one” para não repetir: “the blue one”.",
            ]}
            related={[
                {
                    label: "Morning and Evening Routines",
                    href: `${DLH}/morning-and-evening-routines`,
                    description: "Revise “get dressed” e os verbos da rotina da manhã.",
                },
                {
                    label: "What Are You Wearing?",
                    href: `${HUB}/what-are-you-wearing`,
                    description: "Revise o Present Continuous para falar do que você veste agora.",
                },
            ]}
        >
            <IntroCard title="O que vestir hoje?">
                <p>
                    Escolher uma roupa depende do clima, do lugar e da ocasião. Em inglês, falamos disso com
                    um verbo muito útil: <em>should</em>, para pedir e dar conselhos.
                </p>
                <p>
                    Nesta lição, você vai aprender a escolher o que vestir e a dar a sua opinião sobre uma
                    roupa.
                </p>
            </IntroCard>

            <StorySection>
                Eva tem uma entrevista de emprego amanhã e não sabe o que vestir. Ela pergunta a Gus o que
                ele acha, mostra duas opções e pede opinião sobre os sapatos. Ele aconselha, compara e
                aprova a combinação.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What should I wear to the interview?", "O que eu devo vestir para a entrevista?"],
                    ["I think you should wear something formal.", "Eu acho que você deve vestir algo formal."],
                    ["This black dress? Or the gray suit?", "Este vestido preto? Ou o terninho cinza?"],
                    ["The gray suit looks more professional.", "O terninho cinza parece mais profissional."],
                    ["Good idea. And these shoes?", "Boa ideia. E estes sapatos?"],
                    ["They match perfectly.", "Combinam perfeitamente."],
                ]}
            >
                Repare em &ldquo;What <strong>should</strong> I wear?&rdquo; (pedir conselho) e em
                &ldquo;you <strong>should</strong> wear&rdquo; (dar conselho). Depois de <em>should</em>, o
                verbo fica na forma base.
            </DialogueSection>

            <Observation>
                💡 <strong>Should</strong> não muda com a pessoa: I should, you should, she should. E depois
                dele, o verbo vem sem <em>to</em> e sem <em>-s</em>.
            </Observation>

            <LessonSection id="clima" title="Roupas e clima" icon={Lightbulb}>
                <LessonTable
                    headers={["Clima", "Frase", "Em português"]}
                    rows={[
                        ["frio", "It’s cold. Wear a coat and gloves.", "Está frio. Use um casaco e luvas."],
                        ["calor", "It’s hot. Wear shorts and a T-shirt.", "Está calor. Use shorts e uma camiseta."],
                        ["chuva", "It’s raining. Take an umbrella and wear boots.", "Está chovendo. Leve um guarda-chuva e use botas."],
                        ["sol", "It’s sunny. Wear a hat and sunglasses.", "Está de sol. Use chapéu e óculos de sol."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="ocasioes" title="Ocasiões e dress code" icon={ListChecks}>
                <LessonTable
                    headers={["Ocasião", "Estilo", "Exemplo"]}
                    rows={[
                        ["entrevista, reunião importante", "formal", "a suit, a dress shirt"],
                        ["trabalho no dia a dia", "business casual", "a shirt and trousers"],
                        ["passeio, encontro com amigos", "casual", "jeans and a T-shirt"],
                        ["festa", "dressy / elegant", "a nice dress, a jacket"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="opinioes" title="Dando a sua opinião">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["What should I wear?", "O que eu devo vestir?"],
                        ["You should wear something formal.", "Você deve vestir algo formal."],
                        ["It suits you.", "Combina com você. / Fica bem em você."],
                        ["It looks great on you.", "Fica ótimo em você."],
                        ["The shoes go with your dress.", "Os sapatos combinam com o seu vestido."],
                        ["Which one do you prefer?", "Qual você prefere?"],
                        ["I prefer the blue one.", "Eu prefiro o azul."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “combinar” serve para várias situações. Em inglês, o verbo muda. Veja erros comuns:"
                rows={[
                    ["What I should wear?", "What should I wear?", "Na pergunta, “should” vem antes do sujeito."],
                    ["The shoes combine with the dress.", "The shoes match the dress. / The shoes go with the dress.", "“Combine” não é usado para roupas que combinam. Use “match” ou “go with”."],
                    ["I prefer the blue.", "I prefer the blue one.", "Use “one” para evitar repetir o substantivo."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, os ambientes têm um <strong>dress code</strong>, às vezes
                escrito no convite (&ldquo;smart casual&rdquo;, &ldquo;black tie&rdquo;). &ldquo;Smart
                casual&rdquo; costuma significar roupas arrumadas, mas sem terno. Em dúvida, pergunte ao
                anfitrião: &ldquo;What&rsquo;s the dress code?&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como pedir conselho sobre o que vestir em uma entrevista?",
                        answer: "What should I wear to the interview?",
                    },
                    {
                        prompt: "Corrija: “What I should wear?”",
                        answer: "What should I wear?",
                    },
                    {
                        prompt: "Corrija: “The shoes combine with the dress.”",
                        answer: "The shoes match the dress. (ou “go with the dress”)",
                    },
                    {
                        prompt: "Corrija: “I prefer the blue.”",
                        answer: "I prefer the blue one.",
                    },
                    {
                        prompt: "Que roupa você recomenda para um dia de chuva?",
                        answer: "Por exemplo: “It’s raining. You should wear boots and take an umbrella.”",
                    },
                    {
                        prompt: "Escreva um conselho de roupa para um amigo que vai a uma festa.",
                        answer: "Resposta pessoal. Um exemplo: “You should wear a nice shirt and a jacket.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}