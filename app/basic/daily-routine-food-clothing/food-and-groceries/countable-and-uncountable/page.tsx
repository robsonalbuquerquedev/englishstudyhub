import { ListChecks, Scale } from "lucide-react";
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
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const SLUG = "countable-and-uncountable";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a diferença entre substantivos contáveis e incontáveis em inglês: apple × rice, a/an, plural e a glass of water, com exemplos de comida e exercícios.",
});

const dialogue = [
    { speaker: "Rafa", text: "Do we have eggs?" },
    { speaker: "Lia", text: "Yes, we have six eggs." },
    { speaker: "Rafa", text: "And do we have milk?" },
    { speaker: "Lia", text: "Yes, we have milk, but we don't have butter." },
    { speaker: "Rafa", text: "OK. I need a cup of sugar and two apples." },
    { speaker: "Lia", text: "Here you are." },
];

export default function CountableAndUncountablePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda a diferença entre o que se pode contar (apples) e o que não se conta (rice), e como isso muda a frase."
            objectives={[
                "Diferenciar substantivos contáveis e incontáveis",
                "Usar a/an e o plural corretamente",
                "Contar os incontáveis com medidas: a glass of water, a slice of bread",
                "Reconhecer incontáveis comuns, como bread, fruit e information",
            ]}
            takeaways={[
                "Contáveis têm singular e plural: an apple, two apples.",
                "Incontáveis não levam a/an nem plural: rice, milk, bread, water.",
                "Para contar os incontáveis, use medidas: a glass of water, a slice of bread.",
                "Com incontáveis, o verbo fica no singular: “Bread is expensive.”",
            ]}
            related={[
                {
                    label: "Food and Drink Vocabulary",
                    href: `${HUB}/food-and-drink`,
                    description: "Revise o vocabulário de comidas e bebidas.",
                },
                {
                    label: "Taking a Taxi or a Ride",
                    href: `${GAC}/taxis-and-rides`,
                    description: "Veja “luggage”, outro incontável, e outras palavras que não têm plural.",
                },
            ]}
        >
            <IntroCard title="O que dá para contar?">
                <p>
                    Algumas coisas a gente conta: uma maçã, duas maçãs. Outras, não: arroz, leite, água. Em
                    inglês, essa diferença muda o artigo, o plural e as palavras de quantidade.
                </p>
                <p>
                    Nesta lição, você vai aprender a reconhecer os dois tipos e a usá-los corretamente.
                </p>
            </IntroCard>

            <StorySection>
                Rafa e Lia estão na cozinha, planejando um bolo. Para cada ingrediente, a frase muda: &ldquo;six
                eggs&rdquo; (dá para contar), &ldquo;milk&rdquo; (não dá), &ldquo;a cup of sugar&rdquo; (usa uma
                medida). É a mesma regra aplicada a todo ingrediente.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Do we have eggs?", "Nós temos ovos?"],
                    ["Yes, we have six eggs.", "Sim, nós temos seis ovos."],
                    ["And do we have milk?", "E nós temos leite?"],
                    ["Yes, we have milk, but we don’t have butter.", "Sim, nós temos leite, mas não temos manteiga."],
                    ["OK. I need a cup of sugar and two apples.", "Certo. Eu preciso de uma xícara de açúcar e duas maçãs."],
                    ["Here you are.", "Aqui está."],
                ]}
            >
                Repare que <strong>eggs</strong> e <strong>apples</strong> (contáveis) têm plural e número.
                Já <strong>milk</strong>, <strong>butter</strong> e <strong>sugar</strong> (incontáveis)
                aparecem sem plural, e o açúcar precisa de uma medida: &ldquo;a cup of sugar&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Para saber se algo é contável, pergunte-se: &ldquo;Posso dizer <em>two</em> disso?&rdquo;.
                Two apples, sim. Two rices, não (a não ser que você se refira a tipos diferentes).
            </Observation>

            <LessonSection id="regras" title="As duas famílias" icon={Scale}>
                <LessonTable
                    headers={["", "Contáveis", "Incontáveis"]}
                    rows={[
                        ["Exemplos", "apple, egg, banana, tomato", "rice, milk, bread, water"],
                        ["a / an", "sim: an apple", "não: “a rice” está errado (diga “rice”)"],
                        ["Plural (-s)", "sim: apples", "não: rices"],
                        ["Números", "sim: two apples", "não diretamente: two glasses of water"],
                        ["Verbo", "singular ou plural: An apple is…, Apples are…", "sempre singular: Rice is…"],
                        ["Quantidade", "many, a few", "much, a little"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="comuns" title="Contáveis e incontáveis na comida" icon={ListChecks}>
                <LessonTable
                    headers={["Contáveis", "Incontáveis"]}
                    rows={[
                        ["egg, apple, banana, tomato, potato, carrot", "rice, bread, milk, water, cheese, butter"],
                        ["beans, peas, grapes, strawberries", "sugar, salt, flour, meat, pasta"],
                        ["vegetables", "fruit (no sentido geral)"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Atenção: <strong>fruit</strong> e <strong>bread</strong> são incontáveis em inglês, mas
                    &ldquo;frutas&rdquo; e &ldquo;pães&rdquo; são contáveis em português.
                </p>
            </LessonSection>

            <LessonSection id="medidas" title="Como contar os incontáveis">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["a glass of water", "um copo de água"],
                        ["a cup of coffee", "uma xícara de café"],
                        ["a slice of bread", "uma fatia de pão"],
                        ["a piece of cake", "um pedaço de bolo"],
                        ["a bottle of juice", "uma garrafa de suco"],
                        ["a kilo of rice", "um quilo de arroz"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “o arroz”, “as informações” e “os pães” têm plural. Em inglês, nem sempre. Veja erros comuns:"
                rows={[
                    ["I eat a rice every day.", "I eat rice every day.", "Incontáveis não levam a ou an."],
                    ["Breads are expensive.", "Bread is expensive.", "Incontáveis ficam no singular e pedem verbo no singular."],
                    ["I need an information.", "I need some information. / I need a piece of information.", "“Information” é incontável. Use “some” ou “a piece of”."],
                    ["How many milk?", "How much milk?", "Com incontáveis, use “how much”. “How many” é para contáveis."],
                ]}
            />

            <CulturalNote>
                Algumas palavras são incontáveis em inglês, mas contáveis em português, e causam muita
                confusão: <strong>advice</strong> (conselhos), <strong>information</strong>{" "}
                (informações), <strong>furniture</strong> (móveis), <strong>luggage</strong> (bagagem) e{" "}
                <strong>homework</strong> (lição de casa). Quando alguém diz &ldquo;fruits&rdquo; ou
                &ldquo;breads&rdquo; no plural, geralmente fala de tipos diferentes.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "“Egg” é contável ou incontável?",
                        answer: "Contável: an egg, two eggs.",
                    },
                    {
                        prompt: "“Milk” é contável ou incontável?",
                        answer: "Incontável. Dizemos “milk” ou “a glass of milk”.",
                    },
                    {
                        prompt: "Corrija: “I eat a rice every day.”",
                        answer: "I eat rice every day.",
                    },
                    {
                        prompt: "Corrija: “Breads are expensive.”",
                        answer: "Bread is expensive.",
                    },
                    {
                        prompt: "Como se diz “uma fatia de pão” em inglês?",
                        answer: "A slice of bread.",
                    },
                    {
                        prompt: "Escreva duas frases com ingredientes: uma com um contável (com número) e outra com um incontável (com medida).",
                        answer: "Resposta pessoal. Um exemplo: “I need three apples. I need a cup of sugar.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}