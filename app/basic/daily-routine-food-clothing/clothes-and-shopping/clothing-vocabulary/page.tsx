import { ListChecks, Shirt } from "lucide-react";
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
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "clothing-vocabulary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário de roupas em inglês: shirt, jacket, jeans, shoes, hat e mais, a pair of, wear, put on e try on, e as diferenças entre EUA e Reino Unido.",
});

const dialogue = [
    { speaker: "Mia", text: "What do you need for the trip?" },
    { speaker: "Dan", text: "I need a jacket, two T-shirts and a pair of jeans." },
    { speaker: "Mia", text: "Do you have comfortable shoes?" },
    { speaker: "Dan", text: "Yes, I have sneakers. And I always wear a cap." },
    { speaker: "Mia", text: "Don't forget socks!" },
    { speaker: "Dan", text: "Right. And a scarf. It's cold at night." },
];

export default function ClothingVocabularyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda o nome das roupas, dos calçados e dos acessórios em inglês, e os verbos para falar de usá-los."
            objectives={[
                "Conhecer o vocabulário de roupas, calçados e acessórios",
                "Usar a pair of com jeans, shoes e outras peças em par",
                "Diferenciar wear, put on, take off e try on",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Peças em par usam “a pair of”: a pair of jeans, a pair of shoes.",
                "“Jeans”, “pants” e “shorts” são plurais: “My jeans are new.”",
                "“Wear” é usar (estado). “Put on” é vestir (ação). “Take off” é tirar.",
                "“Pants” é calça nos EUA e roupa íntima no Reino Unido, onde calça é “trousers”.",
            ]}
            related={[
                {
                    label: "Describing People in Your Family",
                    href: `${TAY}/describing-family-members`,
                    description: "Veja como descrever pessoas, e junte aparência e roupa.",
                },
                {
                    label: "Countable and Uncountable Nouns",
                    href: `${FAG}/countable-and-uncountable`,
                    description: "Revise plural, a/an e “a pair of” com contáveis e incontáveis.",
                },
            ]}
        >
            <IntroCard title="As roupas em inglês">
                <p>
                    Falar de roupa é parte do dia a dia: o que você vai vestir, o que precisa comprar, o que
                    colocar na mala. Para isso, você precisa do nome das peças e de alguns verbos.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário de roupas, calçados e acessórios e como
                    falar de usá-los.
                </p>
            </IntroCard>

            <StorySection>
                Mia ajuda Dan a arrumar a mala para uma viagem. Ela pergunta o que ele precisa, e ele lista:
                casaco, camisetas, calça jeans, tênis, boné, meias e cachecol. Cada item da lista é uma
                palavra nova que você vai usar a seguir.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What do you need for the trip?", "O que você precisa para a viagem?"],
                    ["I need a jacket, two T-shirts and a pair of jeans.", "Eu preciso de uma jaqueta, duas camisetas e uma calça jeans."],
                    ["Do you have comfortable shoes?", "Você tem sapatos confortáveis?"],
                    ["Yes, I have sneakers. And I always wear a cap.", "Sim, eu tenho tênis. E eu sempre uso boné."],
                    ["Don’t forget socks!", "Não se esqueça das meias!"],
                    ["Right. And a scarf. It’s cold at night.", "Certo. E um cachecol. Faz frio à noite."],
                ]}
            >
                Repare em &ldquo;<strong>a pair of</strong> jeans&rdquo; e em &ldquo;I always{" "}
                <strong>wear</strong> a cap&rdquo;. Note que &ldquo;jeans&rdquo; e &ldquo;socks&rdquo; são
                plurais.
            </DialogueSection>

            <Observation>
                💡 <strong>Clothes</strong> (roupas) é sempre plural: &ldquo;My clothes are in the
                closet.&rdquo; Para uma peça só, use o nome dela: a shirt, a dress.
            </Observation>

            <LessonSection id="roupas" title="Roupas" icon={Shirt}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["shirt / T-shirt", "camisa / camiseta"],
                        ["blouse", "blusa"],
                        ["sweater / hoodie", "suéter / moletom com capuz"],
                        ["jacket / coat", "jaqueta / casaco"],
                        ["dress / skirt", "vestido / saia"],
                        ["pants / trousers / jeans", "calça / calça jeans"],
                        ["shorts", "short, bermuda"],
                        ["underwear", "roupa íntima"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="calcados-e-acessorios" title="Calçados e acessórios">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["socks", "meias"],
                        ["shoes", "sapatos"],
                        ["sneakers / trainers", "tênis"],
                        ["boots / sandals", "botas / sandálias"],
                        ["hat / cap", "chapéu / boné"],
                        ["scarf / gloves", "cachecol / luvas"],
                        ["belt", "cinto"],
                        ["bag / glasses / watch", "bolsa / óculos / relógio"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="verbos" title="Verbos com roupas" icon={ListChecks}>
                <LessonTable
                    headers={["Verbo", "Significado", "Exemplo"]}
                    rows={[
                        ["wear", "usar, estar vestindo", "I wear a jacket in winter."],
                        ["put on", "vestir, colocar", "Put on your jacket. It’s cold."],
                        ["take off", "tirar", "Take off your shoes, please."],
                        ["try on", "experimentar (em uma loja)", "Can I try this on?"],
                        ["get dressed", "se vestir", "I get dressed at seven."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “calça” e “óculos” funcionam no singular. Em inglês, são plurais. Veja erros comuns:"
                rows={[
                    ["My jeans is new.", "My jeans are new.", "“Jeans”, “pants”, “shorts” e “glasses” são plurais."],
                    ["I need a jeans.", "I need a pair of jeans.", "Para uma peça em par, use “a pair of”."],
                    ["I put a jacket every day.", "I wear a jacket every day. / I put on my jacket every day.", "“Wear” é usar. “Put on” é vestir. Não se usa “put” sozinho com roupa."],
                ]}
            />

            <CulturalNote>
                Atenção às diferenças entre países: <strong>pants</strong> é calça nos Estados Unidos, mas no
                Reino Unido, <strong>pants</strong> é roupa íntima, e calça é <strong>trousers</strong>.
                Também: <strong>sneakers</strong> (EUA) e <strong>trainers</strong> (Reino Unido);{" "}
                <strong>sweater</strong> (EUA) e <strong>jumper</strong> (Reino Unido). Na dúvida, use
                &ldquo;trousers&rdquo; para evitar mal-entendidos.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “calça jeans” em inglês?",
                        answer: "Jeans (ou “a pair of jeans”).",
                    },
                    {
                        prompt: "Corrija: “I need a jeans.”",
                        answer: "I need a pair of jeans.",
                    },
                    {
                        prompt: "Corrija: “My jeans is new.”",
                        answer: "My jeans are new.",
                    },
                    {
                        prompt: "Qual é a diferença entre wear e put on?",
                        answer: "“Wear” é usar uma roupa (estado). “Put on” é vestir (a ação de colocar).",
                    },
                    {
                        prompt: "Como se diz “tênis” no Reino Unido?",
                        answer: "Trainers.",
                    },
                    {
                        prompt: "Escreva uma frase dizendo três peças de roupa que você precisa em uma viagem.",
                        answer: "Resposta pessoal. Um exemplo: “I need a jacket, two T-shirts and a pair of shoes.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}