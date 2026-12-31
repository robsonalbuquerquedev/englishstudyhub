import { ListChecks, ShoppingCart } from "lucide-react";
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
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const SLUG = "at-the-supermarket";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a se virar no supermercado em inglês: Where can I find…?, How much are the…?, aisle, cart, checkout e a bottle of, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Ana", text: "Excuse me, where can I find rice?" },
    { speaker: "Employee", text: "It's in aisle four, next to the pasta." },
    { speaker: "Ana", text: "Thanks. Do you have any fresh bread?" },
    { speaker: "Employee", text: "Yes, the bakery is at the back." },
    { speaker: "Ana", text: "And how much are the tomatoes?" },
    { speaker: "Employee", text: "They're two dollars a kilo." },
    { speaker: "Ana", text: "Great, thank you!" },
];

export default function AtTheSupermarketPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda a encontrar produtos, perguntar preços e pagar em um supermercado em inglês."
            objectives={[
                "Conhecer o vocabulário do supermercado: aisle, shelf, cart e checkout",
                "Perguntar onde achar um produto e quanto custa",
                "Usar embalagens e medidas: a bottle of, a bag of, a kilo of",
                "Pagar e entender perguntas no caixa",
            ]}
            takeaways={[
                "Para achar um produto: “Where can I find rice?”.",
                "Para o preço: “How much is the milk?” (um) e “How much are the tomatoes?” (vários).",
                "Para preço por medida: “two dollars a kilo”.",
                "Embalagens: a bottle of, a carton of, a bag of, a loaf of, a can of.",
            ]}
            related={[
                {
                    label: "Places Around the City",
                    href: `${AFD}/places-around-the-city`,
                    description: "Revise o vocabulário de lugares da cidade, como supermarket e bakery.",
                },
                {
                    label: "Buying Tickets and Paying the Fare",
                    href: `${GAC}/tickets-and-fares`,
                    description: "Revise “How much is it?” e “Can I pay by card?”.",
                },
            ]}
        >
            <IntroCard title="No supermercado">
                <p>
                    Ir ao supermercado em outro país é uma ótima prática de inglês: você precisa achar
                    produtos, ler preços e conversar com o caixa. As frases são curtas e se repetem.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário e as perguntas mais usadas.
                </p>
            </IntroCard>

            <StorySection>
                Ana está em um supermercado novo e não sabe onde ficam as coisas. Em vez de procurar
                sozinha, ela pergunta a um funcionário onde está o arroz, se tem pão fresco e quanto custam
                os tomates. Em poucas frases, ela monta o carrinho.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, where can I find rice?", "Com licença, onde eu encontro arroz?"],
                    ["It’s in aisle four, next to the pasta.", "Fica no corredor quatro, ao lado do macarrão."],
                    ["Thanks. Do you have any fresh bread?", "Obrigada. Vocês têm pão fresco?"],
                    ["Yes, the bakery is at the back.", "Sim, a padaria fica nos fundos."],
                    ["And how much are the tomatoes?", "E quanto custam os tomates?"],
                    ["They’re two dollars a kilo.", "Custam dois dólares o quilo."],
                    ["Great, thank you!", "Ótimo, obrigada!"],
                ]}
            >
                Repare em &ldquo;How much <strong>are</strong> the tomatoes?&rdquo;: com plural, usamos{" "}
                <em>are</em>. E em &ldquo;two dollars <strong>a</strong> kilo&rdquo;: o <em>a</em> indica
                &ldquo;por&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Aisle</strong>&rdquo; é o corredor entre as prateleiras. Em inglês, o{" "}
                <em>s</em> não é pronunciado: &ldquo;aisle&rdquo; soa como &ldquo;ail&rdquo;.
            </Observation>

            <LessonSection id="vocabulario" title="Vocabulário do supermercado" icon={ShoppingCart}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["supermarket / grocery store", "supermercado"],
                        ["aisle", "corredor"],
                        ["shelf", "prateleira"],
                        ["cart (EUA) / trolley (Reino Unido)", "carrinho"],
                        ["basket", "cesta"],
                        ["checkout / till", "caixa"],
                        ["cashier", "operador(a) de caixa"],
                        ["receipt", "recibo, nota"],
                        ["price / discount / sale", "preço / desconto / promoção"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="embalagens" title="Embalagens e medidas" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["a bottle of water", "uma garrafa de água"],
                        ["a carton of milk", "uma caixa de leite"],
                        ["a bag of rice", "um pacote de arroz"],
                        ["a loaf of bread", "um pão (de forma ou grande)"],
                        ["a can of tomatoes", "uma lata de tomates"],
                        ["a dozen eggs", "uma dúzia de ovos"],
                        ["a kilo of tomatoes", "um quilo de tomates"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas úteis">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Where can I find rice?", "Onde eu encontro arroz?"],
                        ["Where are the eggs?", "Onde estão os ovos?"],
                        ["How much is the milk?", "Quanto custa o leite?"],
                        ["How much are the tomatoes?", "Quanto custam os tomates?"],
                        ["Do you have any fresh bread?", "Vocês têm pão fresco?"],
                        ["Do you need a bag?", "Você precisa de uma sacola?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Na pergunta, a ordem das palavras muda, e o verbo concorda com o que se pergunta. Veja erros comuns:"
                rows={[
                    ["Where is the eggs?", "Where are the eggs?", "“Eggs” é plural, então usamos “are”."],
                    ["Where I can find rice?", "Where can I find rice?", "Na pergunta, o auxiliar “can” vem antes do sujeito."],
                    ["Two dollars the kilo.", "Two dollars a kilo.", "Para o preço por medida, use “a”: two dollars a kilo."],
                ]}
            />

            <CulturalNote>
                Em muitos supermercados de países de língua inglesa, é comum levar a própria sacola, e as
                sacolas plásticas podem ser cobradas. Também há caixas de autoatendimento
                (&ldquo;self-checkout&rdquo;). O carrinho é <strong>cart</strong> nos Estados Unidos e{" "}
                <strong>trolley</strong> no Reino Unido.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “corredor” de supermercado em inglês?",
                        answer: "Aisle.",
                    },
                    {
                        prompt: "Corrija: “Where is the eggs?”",
                        answer: "Where are the eggs?",
                    },
                    {
                        prompt: "Corrija: “Where I can find rice?”",
                        answer: "Where can I find rice?",
                    },
                    {
                        prompt: "Complete: They’re two dollars ____ kilo. (a ou the)",
                        answer: "a. “They’re two dollars a kilo.”",
                    },
                    {
                        prompt: "Como perguntar quanto custam as maçãs?",
                        answer: "How much are the apples?",
                    },
                    {
                        prompt: "Escreva uma pergunta para saber onde fica o leite no supermercado.",
                        answer: "Excuse me, where can I find milk? (ou “Where is the milk?”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}