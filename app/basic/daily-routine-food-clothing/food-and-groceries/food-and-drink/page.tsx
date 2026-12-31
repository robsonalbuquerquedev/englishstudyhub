import { Apple, Utensils } from "lucide-react";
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
const SC = "/basic/personal-information-introductions/starting-conversations";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "food-and-drink";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário de comidas e bebidas em inglês: fruit, vegetables, meat, bread, rice, milk, coffee e mais, e como dizer o que você gosta, com exercícios.",
});

const dialogue = [
    { speaker: "Dani", text: "What's your favorite food?" },
    { speaker: "Pedro", text: "I love pasta. And you?" },
    { speaker: "Dani", text: "I like rice and beans. They're my favorite." },
    { speaker: "Pedro", text: "Do you like fish?" },
    { speaker: "Dani", text: "Yes, I do. But I don't like spicy food." },
    { speaker: "Pedro", text: "What do you drink in the morning?" },
    { speaker: "Dani", text: "I drink coffee with milk." },
];

export default function FoodAndDrinkPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="food-and-groceries"
            intro="Aprenda o nome das principais comidas e bebidas em inglês e como falar do que você gosta e não gosta."
            objectives={[
                "Conhecer o vocabulário de frutas, legumes, carnes, laticínios, grãos e bebidas",
                "Dizer o que você gosta, adora e não gosta de comer",
                "Falar da sua comida favorita",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Grupos de alimentos: fruit, vegetables, meat, fish, dairy, bread, rice e drinks.",
                "Para gostos: “I like…”, “I love…”, “I don’t like…”.",
                "Para a favorita: “My favorite food is…”.",
                "Algumas palavras mudam entre os países: cookies (EUA) e biscuits (Reino Unido).",
            ]}
            related={[
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise “Do you like coffee?” e as respostas curtas.",
                },
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${DLH}/daily-habits`,
                    description: "Revise o Present Simple, usado em todas as frases desta aula.",
                },
            ]}
        >
            <IntroCard title="A comida em inglês">
                <p>
                    Falar de comida é um dos assuntos mais fáceis de puxar em qualquer conversa: o que você
                    gosta, o que come no café da manhã, qual é o seu prato favorito. Para isso, você
                    precisa do vocabulário básico.
                </p>
                <p>
                    Nesta lição, você vai aprender o nome de comidas e bebidas por grupo e a falar dos seus
                    gostos.
                </p>
            </IntroCard>

            <StorySection>
                Dani e Pedro almoçam juntos e começam a falar do que cada um gosta de comer. Ele adora
                macarrão, ela prefere arroz com feijão. Em poucas frases, eles descobrem o que têm em comum
                e o que é diferente.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What’s your favorite food?", "Qual é a sua comida favorita?"],
                    ["I love pasta. And you?", "Eu adoro macarrão. E você?"],
                    ["I like rice and beans. They’re my favorite.", "Eu gosto de arroz com feijão. São os meus favoritos."],
                    ["Do you like fish?", "Você gosta de peixe?"],
                    ["Yes, I do. But I don’t like spicy food.", "Sim, gosto. Mas eu não gosto de comida picante."],
                    ["What do you drink in the morning?", "O que você bebe de manhã?"],
                    ["I drink coffee with milk.", "Eu bebo café com leite."],
                ]}
            >
                Repare em &ldquo;<strong>beans</strong>&rdquo;, que é plural (&ldquo;They&rsquo;re my
                favorite&rdquo;), e em &ldquo;<strong>spicy</strong>&rdquo;, que significa picante.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Spicy</strong>&rdquo; é comida picante (com pimenta). Já &ldquo;
                <strong>sweet</strong>&rdquo; é doce, &ldquo;<strong>salty</strong>&rdquo; é salgado e &ldquo;
                <strong>sour</strong>&rdquo; é azedo.
            </Observation>

            <LessonSection id="frutas-e-legumes" title="Frutas e legumes" icon={Apple}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["apple", "maçã"],
                        ["banana", "banana"],
                        ["orange", "laranja"],
                        ["grapes", "uvas"],
                        ["strawberries", "morangos"],
                        ["tomato", "tomate"],
                        ["potato", "batata"],
                        ["onion", "cebola"],
                        ["carrot", "cenoura"],
                        ["lettuce", "alface"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="carnes-e-laticinios" title="Carnes, ovos e laticínios">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["chicken", "frango"],
                        ["beef", "carne bovina"],
                        ["pork", "carne de porco"],
                        ["fish", "peixe"],
                        ["egg", "ovo"],
                        ["milk", "leite"],
                        ["cheese", "queijo"],
                        ["butter", "manteiga"],
                        ["yogurt", "iogurte"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="graos-e-bebidas" title="Grãos, pães e bebidas" icon={Utensils}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["rice", "arroz"],
                        ["beans", "feijão"],
                        ["bread", "pão"],
                        ["pasta", "macarrão"],
                        ["water", "água"],
                        ["juice", "suco"],
                        ["coffee / tea", "café / chá"],
                        ["soda / soft drink", "refrigerante"],
                        ["salt / sugar / oil", "sal / açúcar / óleo"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="gostos" title="Falando dos seus gostos">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I like fruit.", "Eu gosto de fruta."],
                        ["I love chocolate.", "Eu adoro chocolate."],
                        ["I don’t like spicy food.", "Eu não gosto de comida picante."],
                        ["I hate onions.", "Eu odeio cebola."],
                        ["My favorite food is pasta.", "A minha comida favorita é macarrão."],
                        ["It’s delicious.", "É delicioso."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, a ordem das palavras e os artigos mudam. Veja erros comuns:"
                rows={[
                    ["I like very much pasta.", "I like pasta very much.", "O objeto (pasta) vem antes de “very much”."],
                    ["I eat a rice every day.", "I eat rice every day.", "“Rice” não leva “a”. Veja a aula sobre substantivos incontáveis."],
                    ["I like pasta because is delicious.", "I like pasta because it’s delicious.", "Falta o sujeito it: because it is."],
                ]}
            />

            <CulturalNote>
                Muitas palavras de comida mudam entre os países: <strong>cookies</strong> (EUA) e{" "}
                <strong>biscuits</strong> (Reino Unido); <strong>French fries</strong> (EUA) e{" "}
                <strong>chips</strong> (Reino Unido); <strong>eggplant</strong> (EUA) e{" "}
                <strong>aubergine</strong> (Reino Unido); <strong>cilantro</strong> (EUA) e{" "}
                <strong>coriander</strong> (Reino Unido). As duas formas são corretas.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “feijão” em inglês?",
                        answer: "Beans.",
                    },
                    {
                        prompt: "Corrija: “I like very much pasta.”",
                        answer: "I like pasta very much.",
                    },
                    {
                        prompt: "Corrija: “I eat a rice every day.”",
                        answer: "I eat rice every day.",
                    },
                    {
                        prompt: "Corrija: “I like pasta because is delicious.”",
                        answer: "I like pasta because it’s delicious.",
                    },
                    {
                        prompt: "Como perguntar “Qual é a sua comida favorita?”",
                        answer: "What’s your favorite food?",
                    },
                    {
                        prompt: "Escreva três frases sobre o que você gosta e o que não gosta de comer.",
                        answer: "Resposta pessoal. Um exemplo: “I like fruit. I love chocolate. I don’t like spicy food.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}