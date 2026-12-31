import { ClipboardList, ListChecks } from "lucide-react";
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
const SLUG = "shopping-list";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a fazer uma lista de compras em inglês: We need…, We’re out of…, a dozen eggs, a loaf of bread, Don’t forget…, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Ben", text: "Let's make a shopping list. What do we need?" },
    { speaker: "Cris", text: "We need milk, eggs and bread." },
    { speaker: "Ben", text: "How many eggs?" },
    { speaker: "Cris", text: "A dozen. And we're out of coffee." },
    { speaker: "Ben", text: "OK. Add a bag of rice too." },
    { speaker: "Cris", text: "Don't forget the vegetables!" },
];

export default function ShoppingListPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda a montar e a conversar sobre uma lista de compras, com quantidades e medidas."
            objectives={[
                "Dizer o que você precisa comprar com We need…",
                "Dizer o que acabou com We’re out of…",
                "Usar embalagens e medidas: a dozen, a loaf of, a bag of",
                "Lembrar e pedir que lembrem: Don’t forget…",
            ]}
            takeaways={[
                "Para a lista: “We need milk, eggs and bread.”",
                "Para o que acabou: “We’re out of coffee.”",
                "Use embalagens e medidas: a dozen eggs, a loaf of bread, a bag of rice.",
                "Com a medida no plural, o substantivo da medida também vai ao plural: “two bottles of water”.",
            ]}
            related={[
                {
                    label: "At the Supermarket",
                    href: `${HUB}/at-the-supermarket`,
                    description: "Revise o vocabulário do supermercado e as embalagens.",
                },
                {
                    label: "Countable and Uncountable Nouns",
                    href: `${HUB}/countable-and-uncountable`,
                    description: "Revise a diferença entre contáveis e incontáveis.",
                },
            ]}
        >
            <IntroCard title="A lista de compras">
                <p>
                    Antes de ir ao supermercado, quase todo mundo faz uma lista. Em inglês, ela reúne tudo o
                    que você já aprendeu neste tópico: vocabulário de comida, contáveis e incontáveis e
                    quantidades.
                </p>
                <p>
                    Nesta lição, você vai aprender a montar e a conversar sobre a lista de compras.
                </p>
            </IntroCard>

            <StorySection>
                Ben e Cris abrem a geladeira e o armário e veem o que falta. Eles listam o essencial: leite,
                ovos, pão, arroz, legumes. Para cada item, alguém pergunta a quantidade, e a lista fica
                pronta em minutos.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Let’s make a shopping list. What do we need?", "Vamos fazer uma lista de compras. O que nós precisamos?"],
                    ["We need milk, eggs and bread.", "Nós precisamos de leite, ovos e pão."],
                    ["How many eggs?", "Quantos ovos?"],
                    ["A dozen. And we’re out of coffee.", "Uma dúzia. E o café acabou."],
                    ["OK. Add a bag of rice too.", "Certo. Acrescente um pacote de arroz também."],
                    ["Don’t forget the vegetables!", "Não se esqueça dos legumes!"],
                ]}
            >
                Repare em &ldquo;<strong>We need</strong>…&rdquo; para listar, em &ldquo;<strong>We&rsquo;re out
                of</strong>…&rdquo; para dizer que algo acabou e em &ldquo;<strong>Don&rsquo;t forget</strong>…&rdquo;
                para lembrar.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>A dozen</strong>&rdquo; é uma dúzia (12). É muito usada para ovos:
                &ldquo;a dozen eggs&rdquo;.
            </Observation>

            <LessonSection id="frases" title="Frases para a lista" icon={ClipboardList}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Let’s make a shopping list.", "Vamos fazer uma lista de compras."],
                        ["We need milk and eggs.", "Nós precisamos de leite e ovos."],
                        ["We’re out of coffee.", "O café acabou."],
                        ["Add bread to the list.", "Acrescente pão à lista."],
                        ["Don’t forget the vegetables!", "Não se esqueça dos legumes!"],
                        ["I need to buy some rice.", "Eu preciso comprar arroz."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="quantidades" title="Quantidades e embalagens" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["a dozen eggs", "uma dúzia de ovos"],
                        ["a loaf of bread", "um pão"],
                        ["two cartons of milk", "duas caixas de leite"],
                        ["a bag of rice", "um pacote de arroz"],
                        ["a bottle of olive oil", "uma garrafa de azeite"],
                        ["a can of beans", "uma lata de feijão"],
                        ["a kilo of potatoes", "um quilo de batatas"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="exemplo-de-lista" title="Um exemplo de lista">
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-gray-800 leading-relaxed">
                    <strong>Shopping list</strong>
                    <br />
                    – a dozen eggs
                    <br />
                    – two cartons of milk
                    <br />
                    – a loaf of bread
                    <br />
                    – a bag of rice
                    <br />
                    – vegetables (carrots, onions, tomatoes)
                    <br />– coffee
                </p>
            </LessonSection>

            <MindTheGap
                intro="Em português, as medidas e os verbos de “precisar” funcionam de outro jeito. Veja erros comuns:"
                rows={[
                    ["We need buy milk.", "We need to buy milk.", "Depois de “need”, use “to” antes do verbo."],
                    ["Two bottle of water.", "Two bottles of water.", "A medida (bottle) vai ao plural, e a água continua sem plural."],
                    ["I need a bread.", "I need a loaf of bread.", "“Bread” é incontável. Use uma medida: a loaf of bread, a slice of bread."],
                ]}
            />

            <CulturalNote>
                Nos Estados Unidos, as compras de alimentos são chamadas de <strong>groceries</strong>, e a
                loja, de <strong>grocery store</strong>. No Reino Unido, é comum dizer{" "}
                <strong>the shopping</strong> ou <strong>the food shop</strong>. Muitos mercados também
                oferecem lista e pedido pelo aplicativo, com entrega ou retirada na loja
                (&ldquo;pickup&rdquo;).
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “O café acabou” em inglês?",
                        answer: "We’re out of coffee.",
                    },
                    {
                        prompt: "Corrija: “We need buy milk.”",
                        answer: "We need to buy milk.",
                    },
                    {
                        prompt: "Corrija: “Two bottle of water.”",
                        answer: "Two bottles of water.",
                    },
                    {
                        prompt: "Corrija: “I need a bread.”",
                        answer: "I need a loaf of bread. (ou “some bread”)",
                    },
                    {
                        prompt: "Como pedir a alguém que não se esqueça dos legumes?",
                        answer: "Don’t forget the vegetables!",
                    },
                    {
                        prompt: "Escreva uma lista de cinco itens para o café da manhã, com quantidades.",
                        answer: "Resposta pessoal. Um exemplo: “a loaf of bread, a dozen eggs, a carton of milk, a bag of coffee, some fruit.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}