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

const HUB = "/basic/daily-routine-food-clothing/food-and-groceries";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "some-any-much-many";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda some, any, much, many e a lot of em inglês: quando usar cada um, How much? e How many?, ofertas com some e perguntas com any, com exercícios.",
});

const dialogue = [
    { speaker: "Tom", text: "Do we have any milk?" },
    { speaker: "Ana", text: "Yes, we have some. But we don't have any eggs." },
    { speaker: "Tom", text: "How many eggs do we need?" },
    { speaker: "Ana", text: "About six. And a lot of sugar!" },
    { speaker: "Tom", text: "How much sugar?" },
    { speaker: "Ana", text: "Two cups." },
];

export default function SomeAnyMuchManyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda as palavras que indicam quantidade e a escolher a certa para contáveis e incontáveis."
            objectives={[
                "Usar some e any em frases afirmativas, negativas e perguntas",
                "Usar much e many com incontáveis e contáveis",
                "Usar a lot of, a few e a little",
                "Fazer perguntas com How much? e How many?",
            ]}
            takeaways={[
                "Some: frases afirmativas, ofertas e pedidos. Any: negativas e perguntas.",
                "Many é para contáveis no plural. Much é para incontáveis.",
                "A lot of serve para os dois, em frases afirmativas.",
                "How many + contável: “How many eggs?”. How much + incontável: “How much milk?”.",
            ]}
            related={[
                {
                    label: "Asking About Someone’s Family",
                    href: `${TAY}/asking-about-family`,
                    description: "Você já viu “Do you have any brothers or sisters?”. Veja o any em ação.",
                },
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise as palavras de cortesia usadas em ofertas, como “Would you like some…?”.",
                },
            ]}
        >
            <IntroCard title="Quanto? Quantos?">
                <p>
                    Na cozinha ou no supermercado, a gente quer saber e dizer a quantidade: &ldquo;Tem
                    leite?&rdquo;, &ldquo;Quantos ovos precisamos?&rdquo;. Em inglês, usamos <em>some</em>,{" "}
                    <em>any</em>, <em>much</em> e <em>many</em> para isso.
                </p>
                <p>
                    Nesta lição, você vai aprender a escolher a palavra certa, com base no tipo de frase e no
                    tipo de substantivo.
                </p>
            </IntroCard>

            <StorySection>
                Tom e Ana vão assar um bolo e conferem o que há em casa. Para cada ingrediente, uma pergunta
                diferente: se tem leite, quantos ovos, quanto açúcar. A palavra de quantidade muda conforme
                o ingrediente e o tipo de frase.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Do we have any milk?", "Nós temos leite?"],
                    ["Yes, we have some. But we don’t have any eggs.", "Sim, temos um pouco. Mas não temos ovos."],
                    ["How many eggs do we need?", "Quantos ovos nós precisamos?"],
                    ["About six. And a lot of sugar!", "Cerca de seis. E muito açúcar!"],
                    ["How much sugar?", "Quanto açúcar?"],
                    ["Two cups.", "Duas xícaras."],
                ]}
            >
                Repare em &ldquo;<strong>any</strong> milk&rdquo; (pergunta), &ldquo;<strong>some</strong>&rdquo;
                (resposta afirmativa), &ldquo;don&rsquo;t have <strong>any</strong> eggs&rdquo; (negativa),
                &ldquo;How <strong>many</strong> eggs?&rdquo; (contável) e &ldquo;How <strong>much</strong>{" "}
                sugar?&rdquo; (incontável).
            </DialogueSection>

            <Observation>
                💡 Você já usou o <strong>any</strong> na aula &ldquo;Asking About Someone&rsquo;s Family&rdquo;:
                &ldquo;Do you have <strong>any</strong> brothers or sisters?&rdquo;. A regra é a mesma.
            </Observation>

            <LessonSection id="resumo" title="Quando usar cada palavra" icon={Lightbulb}>
                <LessonTable
                    headers={["Palavra", "Usada com", "Exemplos"]}
                    rows={[
                        ["some", "frases afirmativas, ofertas e pedidos", "I have some milk. Would you like some tea?"],
                        ["any", "frases negativas e perguntas", "I don’t have any eggs. Do you have any milk?"],
                        ["many", "contáveis no plural (perguntas e negativas)", "How many eggs? There aren’t many apples."],
                        ["much", "incontáveis (perguntas e negativas)", "How much milk? I don’t have much time."],
                        ["a lot of", "contáveis e incontáveis, em frases afirmativas", "I have a lot of eggs. I have a lot of milk."],
                        ["a few / a little", "a few + contável; a little + incontável", "a few eggs / a little sugar"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="exemplos" title="Frases de exemplo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["We have some bread.", "Nós temos pão."],
                        ["We don’t have any butter.", "Nós não temos manteiga."],
                        ["Do you have any fruit?", "Você tem fruta?"],
                        ["How many eggs do you need?", "Quantos ovos você precisa?"],
                        ["How much sugar do you need?", "Quanto açúcar você precisa?"],
                        ["I eat a lot of vegetables.", "Eu como muitos vegetais."],
                        ["Would you like some coffee?", "Você gostaria de um pouco de café?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “um pouco” e “algum” de formas variadas. Em inglês, a escolha depende do tipo de frase. Veja erros comuns:"
                rows={[
                    ["I don’t have some milk.", "I don’t have any milk.", "Em frases negativas, use “any”."],
                    ["How many milk do we need?", "How much milk do we need?", "Com incontáveis, use “how much”."],
                    ["I have much friends.", "I have many friends. / I have a lot of friends.", "Em frases afirmativas, “much” soa estranho. Prefira “a lot of”."],
                    ["Do you want any coffee? (como oferta)", "Would you like some coffee?", "Em ofertas e pedidos, “some” soa mais natural."],
                ]}
            />

            <CulturalNote>
                Em oferecimentos e pedidos educados, o inglês usa <strong>some</strong>, mesmo em perguntas:
                &ldquo;Would you like <strong>some</strong> water?&rdquo;, &ldquo;Can I have{" "}
                <strong>some</strong> sugar, please?&rdquo;. Isso é uma exceção à regra de &ldquo;any&rdquo; nas
                perguntas, e é muito comum no dia a dia.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: Do you have ____ milk? (some ou any)",
                        answer: "any. “Do you have any milk?”",
                    },
                    {
                        prompt: "Complete: I have ____ eggs. (some ou any)",
                        answer: "some. “I have some eggs.”",
                    },
                    {
                        prompt: "Complete: How ____ sugar do you need? (much ou many)",
                        answer: "much. “How much sugar do you need?”",
                    },
                    {
                        prompt: "Complete: How ____ eggs do you need? (much ou many)",
                        answer: "many. “How many eggs do you need?”",
                    },
                    {
                        prompt: "Corrija: “I don’t have some milk.”",
                        answer: "I don’t have any milk.",
                    },
                    {
                        prompt: "Escreva uma oferta educada de bebida, usando “some”.",
                        answer: "Would you like some water? (ou “Would you like some tea?”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}