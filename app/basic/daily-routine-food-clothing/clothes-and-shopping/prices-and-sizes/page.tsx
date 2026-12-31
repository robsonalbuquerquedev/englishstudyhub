import { DollarSign, Tag } from "lucide-react";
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
const GAC = "/basic/family-transportation-daily-life/getting-around-the-city";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "prices-and-sizes";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a perguntar preços e tamanhos em inglês: How much is this?, How much are these?, twenty percent off, What size do you wear?, com números e exercícios.",
});

const dialogue = [
    { speaker: "Pedro", text: "How much is this T-shirt?" },
    { speaker: "Jane", text: "It's fifteen dollars." },
    { speaker: "Pedro", text: "And how much are these jeans?" },
    { speaker: "Jane", text: "They're forty-five dollars, but they're twenty percent off today." },
    { speaker: "Pedro", text: "Great. Do you have them in size thirty-two?" },
    { speaker: "Jane", text: "Yes, here you are." },
    { speaker: "Pedro", text: "I'll take them. Can I pay by card?" },
];

export default function PricesAndSizesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda a perguntar o preço e o tamanho de uma roupa, a entender descontos e a falar de dinheiro."
            objectives={[
                "Perguntar o preço com How much is this? e How much are these?",
                "Dizer e entender preços e porcentagens de desconto",
                "Perguntar e dizer o tamanho: What size do you wear?",
                "Usar expensive, cheap, on sale e discount",
            ]}
            takeaways={[
                "Para um item: “How much is this?”. Para vários: “How much are these?”.",
                "Preços: “It’s fifteen dollars.” e “They’re forty-five dollars.”",
                "Desconto: “They’re twenty percent off.” (percent não vai ao plural).",
                "Tamanho: “What size do you wear?” e “I wear a size medium.”",
            ]}
            related={[
                {
                    label: "Buying Tickets and Paying the Fare",
                    href: `${GAC}/tickets-and-fares`,
                    description: "Revise “How much is it?” e as formas de pagamento.",
                },
                {
                    label: "Talking About Ages and Jobs",
                    href: `${TAY}/ages-and-jobs`,
                    description: "Revise os números de 1 a 100, usados nos preços.",
                },
                {
                    label: "Making a Shopping List",
                    href: `${FAG}/shopping-list`,
                    description: "Veja quantidades e embalagens em uma compra.",
                },
            ]}
        >
            <IntroCard title="Quanto custa? Qual é o tamanho?">
                <p>
                    Antes de comprar uma roupa, quase sempre queremos saber duas coisas: o preço e o tamanho.
                    As perguntas são curtas, mas é preciso saber os números e escolher entre &ldquo;is&rdquo;
                    e &ldquo;are&rdquo;.
                </p>
                <p>
                    Nesta lição, você vai aprender a perguntar e a entender preços, descontos e tamanhos.
                </p>
            </IntroCard>

            <StorySection>
                Pedro quer uma camiseta e uma calça jeans. Na loja, ele pergunta o preço de cada uma,
                descobre que a calça está com desconto, pede o tamanho certo e decide levar. Tudo isso com
                frases curtas que você já conhece.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How much is this T-shirt?", "Quanto custa esta camiseta?"],
                    ["It’s fifteen dollars.", "São quinze dólares."],
                    ["And how much are these jeans?", "E quanto custa esta calça jeans?"],
                    ["They’re forty-five dollars, but they’re twenty percent off today.", "Custa quarenta e cinco dólares, mas está com vinte por cento de desconto hoje."],
                    ["Great. Do you have them in size thirty-two?", "Ótimo. Vocês têm no tamanho trinta e dois?"],
                    ["Yes, here you are.", "Sim, aqui está."],
                    ["I’ll take them. Can I pay by card?", "Eu vou levar. Posso pagar no cartão?"],
                ]}
            >
                Repare que &ldquo;T-shirt&rdquo; é singular (&ldquo;How much <strong>is</strong>&rdquo;,
                &ldquo;<strong>It&rsquo;s</strong>&rdquo;) e &ldquo;jeans&rdquo; é plural (&ldquo;How much{" "}
                <strong>are</strong>&rdquo;, &ldquo;<strong>They&rsquo;re</strong>&rdquo;).
            </DialogueSection>

            <Observation>
                💡 Use <strong>this / these</strong> para o que está perto: &ldquo;How much is{" "}
                <strong>this</strong>?&rdquo; (um item) e &ldquo;How much are <strong>these</strong>?&rdquo;
                (vários).
            </Observation>

            <LessonSection id="perguntas" title="Perguntas sobre preço e tamanho" icon={DollarSign}>
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["How much is this shirt?", "Quanto custa esta camisa?"],
                        ["How much are these shoes?", "Quanto custam estes sapatos?"],
                        ["What size is this?", "Qual é o tamanho desta peça?"],
                        ["What size do you wear?", "Que tamanho você usa?"],
                        ["Do you have a medium?", "Vocês têm um M?"],
                        ["Is there a discount?", "Tem desconto?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="numeros" title="Números e preços" icon={Tag}>
                <LessonTable
                    headers={["Valor", "Em inglês"]}
                    rows={[
                        ["$15", "fifteen dollars"],
                        ["$45", "forty-five dollars"],
                        ["$100", "one hundred dollars"],
                        ["$150", "one hundred and fifty dollars"],
                        ["$19.99", "nineteen ninety-nine (ou nineteen dollars and ninety-nine cents)"],
                        ["20% off", "twenty percent off"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="preco-e-promocao" title="Falando do preço">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["It’s expensive.", "É caro."],
                        ["It’s cheap.", "É barato."],
                        ["It’s too expensive for me.", "É caro demais para mim."],
                        ["It’s on sale.", "Está em promoção."],
                        ["I’ll take it.", "Eu vou levar."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Os plurais e as formas de dizer o tamanho mudam do português para o inglês. Veja erros comuns:"
                rows={[
                    ["How much are this jeans?", "How much are these jeans?", "“Jeans” é plural, então usamos “these” e “are”."],
                    ["It’s 20 percents off.", "It’s twenty percent off.", "“Percent” não vai ao plural."],
                    ["I use size M.", "I wear a size M.", "Para tamanho de roupa, usamos “wear”, e não “use”."],
                ]}
            />

            <CulturalNote>
                Nos Estados Unidos, o preço na etiqueta costuma <strong>não incluir o imposto</strong> (
                <em>sales tax</em>), que é somado no caixa. Em muitos outros países, como o Reino Unido, o
                preço já inclui o imposto. Também não é comum pechinchar em lojas de departamento em países
                de língua inglesa, mas perguntar &ldquo;Is there a discount?&rdquo; é aceitável.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar o preço de uma camiseta?",
                        answer: "How much is this T-shirt?",
                    },
                    {
                        prompt: "Como perguntar o preço de uma calça jeans?",
                        answer: "How much are these jeans?",
                    },
                    {
                        prompt: "Corrija: “It’s 20 percents off.”",
                        answer: "It’s twenty percent off.",
                    },
                    {
                        prompt: "Corrija: “I use size M.”",
                        answer: "I wear a size M.",
                    },
                    {
                        prompt: "Como dizer $150 em inglês?",
                        answer: "One hundred and fifty dollars.",
                    },
                    {
                        prompt: "Escreva uma pergunta sobre o preço de um sapato e uma sobre o tamanho.",
                        answer: "Resposta pessoal. Um exemplo: “How much are these shoes?” e “Do you have them in size eight?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}