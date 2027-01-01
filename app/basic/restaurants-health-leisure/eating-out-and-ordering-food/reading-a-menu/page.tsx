import { BookOpen, ChefHat } from "lucide-react";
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

const HUB = "/basic/restaurants-health-leisure/eating-out-and-ordering-food";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "reading-a-menu";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a ler um cardápio em inglês: grilled, fried, baked, served with, soup of the day, vegetarian e gluten-free, e como perguntar o que tem em cada prato.",
});

const dialogue = [
    { speaker: "Lia", text: "What's the soup of the day?" },
    { speaker: "Mark", text: "It's tomato soup with basil." },
    { speaker: "Lia", text: "And what's this? \"Grilled salmon with vegetables.\"" },
    { speaker: "Mark", text: "It's fish, grilled, with steamed vegetables." },
    { speaker: "Lia", text: "Sounds good. Is it spicy?" },
    { speaker: "Mark", text: "No, I don't think so." },
];

export default function ReadingAMenuPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda as palavras mais comuns de um cardápio e como perguntar o que cada prato leva."
            objectives={[
                "Entender as seções de um cardápio",
                "Reconhecer modos de preparo: grilled, fried, baked, roasted, steamed",
                "Entender expressões como soup of the day e served with",
                "Perguntar o que tem em um prato",
            ]}
            takeaways={[
                "As seções do cardápio: starters, main courses, desserts e drinks.",
                "Modos de preparo: grilled, fried, baked, roasted, boiled, steamed e raw.",
                "“Served with” mostra o acompanhamento do prato.",
                "Para perguntar: “What’s in this dish?” e “Is it spicy?”.",
            ]}
            related={[
                {
                    label: "Food and Drink Vocabulary",
                    href: `${FAG}/food-and-drink`,
                    description: "Revise o nome de comidas e bebidas.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise “What does … mean?” e outras perguntas úteis.",
                },
            ]}
        >
            <IntroCard title="Lendo o cardápio">
                <p>
                    Um cardápio em inglês costuma ser curto, mas cheio de palavras específicas: como o prato
                    é feito, com o que vem, se é picante. Entender essas palavras ajuda a escolher bem e a
                    evitar surpresas.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário mais comum de um cardápio e as perguntas
                    para tirar dúvidas.
                </p>
            </IntroCard>

            <StorySection>
                Lia e Mark se sentam e abrem o cardápio. Ela pergunta qual é a sopa do dia e quer saber o que
                significa um dos pratos. Mark explica, e ela pergunta se é picante. Em poucas frases, a
                escolha está feita.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What’s the soup of the day?", "Qual é a sopa do dia?"],
                    ["It’s tomato soup with basil.", "É sopa de tomate com manjericão."],
                    ["And what’s this? “Grilled salmon with vegetables.”", "E o que é isto? “Salmão grelhado com legumes.”"],
                    ["It’s fish, grilled, with steamed vegetables.", "É peixe, grelhado, com legumes cozidos no vapor."],
                    ["Sounds good. Is it spicy?", "Parece bom. É picante?"],
                    ["No, I don’t think so.", "Não, acho que não."],
                ]}
            >
                Repare em &ldquo;<strong>tomato</strong> soup&rdquo; (o nome vem antes), em &ldquo;
                <strong>grilled</strong> salmon&rdquo; (o modo de preparo vem antes) e na resposta &ldquo;I
                don&rsquo;t think so&rdquo; (acho que não).
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>I don&rsquo;t think so</strong>&rdquo; é uma resposta muito natural quando
                você não tem certeza. O contrário é &ldquo;<strong>I think so</strong>&rdquo; (acho que
                sim).
            </Observation>

            <LessonSection id="secoes" title="Seções do cardápio" icon={BookOpen}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["starters / appetizers", "entradas"],
                        ["soups and salads", "sopas e saladas"],
                        ["main courses", "pratos principais"],
                        ["sides", "acompanhamentos"],
                        ["desserts", "sobremesas"],
                        ["drinks / beverages", "bebidas"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="preparo" title="Como o prato é feito" icon={ChefHat}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["grilled", "grelhado"],
                        ["fried", "frito"],
                        ["baked", "assado no forno"],
                        ["roasted", "assado (carnes, legumes)"],
                        ["boiled", "cozido em água"],
                        ["steamed", "cozido no vapor"],
                        ["raw", "cru"],
                        ["homemade", "caseiro"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="expressoes" title="Expressões do cardápio">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["soup of the day", "sopa do dia"],
                        ["today’s special / chef’s special", "prato do dia / sugestão do chef"],
                        ["served with rice and salad", "servido com arroz e salada"],
                        ["with a side of fries", "com uma porção de batatas fritas"],
                        ["vegetarian / vegan", "vegetariano / vegano"],
                        ["gluten-free", "sem glúten"],
                        ["spicy", "picante"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas sobre o prato">
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["What’s in this dish?", "O que tem neste prato?"],
                        ["What does “steamed” mean?", "O que significa “steamed”?"],
                        ["How is it cooked?", "Como é preparado?"],
                        ["Is it spicy?", "É picante?"],
                        ["Does it come with a side?", "Vem com acompanhamento?"],
                        ["Is there any meat in this?", "Tem carne nisto?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, o modo de preparo costuma vir depois do nome (“frango grelhado”). Em inglês, vem antes. Veja erros comuns:"
                rows={[
                    ["chicken grilled", "grilled chicken", "O adjetivo (grilled) vem antes do substantivo."],
                    ["a soup of tomato", "tomato soup", "O ingrediente vem antes, como adjetivo: tomato soup."],
                    ["The dish has meat?", "Does the dish have meat? / Is there any meat in this dish?", "A pergunta precisa de “does” ou “is there”."],
                ]}
            />

            <CulturalNote>
                Muitos cardápios marcam os pratos com letras ou símbolos, como (V) para vegetariano, (VG)
                para vegano e (GF) para sem glúten. Os significados podem variar de lugar para lugar, então
                vale conferir a legenda ou perguntar ao atendente. Em restaurantes de vários países, as
                porções costumam ser grandes, e é comum levar as sobras para casa.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "O que significa “grilled”?",
                        answer: "Grelhado.",
                    },
                    {
                        prompt: "Corrija: “chicken grilled”",
                        answer: "grilled chicken",
                    },
                    {
                        prompt: "Corrija: “a soup of tomato”",
                        answer: "tomato soup",
                    },
                    {
                        prompt: "Como perguntar o que tem em um prato?",
                        answer: "What’s in this dish?",
                    },
                    {
                        prompt: "O que significa “served with rice”?",
                        answer: "Servido com arroz.",
                    },
                    {
                        prompt: "Escreva duas perguntas que você faria a um atendente antes de pedir um prato.",
                        answer: "Resposta pessoal. Um exemplo: “What’s in this dish?” e “Is it spicy?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}