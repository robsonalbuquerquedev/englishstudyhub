import { Palette, Ruler } from "lucide-react";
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
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "colors-sizes-styles";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda cores, tamanhos, estilos e materiais de roupas em inglês: light blue, small, medium, large, striped, cotton, too big e fits well, com exercícios.",
});

const dialogue = [
    { speaker: "Ana", text: "I like this blue shirt." },
    { speaker: "Leo", text: "It's nice! Is it cotton?" },
    { speaker: "Ana", text: "Yes. But it's a little big for me." },
    { speaker: "Leo", text: "Try a small. What about this striped one?" },
    { speaker: "Ana", text: "I prefer plain colors." },
];

export default function ColorsSizesStylesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-31"
            glossaryId="clothes-and-shopping"
            intro="Aprenda a descrever uma roupa: a cor, o tamanho, o estilo e o material."
            objectives={[
                "Conhecer as cores e usar light e dark",
                "Usar os tamanhos: small, medium e large",
                "Descrever estilos e materiais: striped, plain, cotton, wool",
                "Dizer se a roupa serve: too big, too small, fits well",
            ]}
            takeaways={[
                "O adjetivo vem antes do substantivo: “a blue shirt”, e não “a shirt blue”.",
                "Para tons, use light e dark: light blue, dark green.",
                "Para o caimento: “It’s too big.” e “It fits well.”",
                "Os tamanhos mudam de país para país. Confira sempre a tabela de medidas.",
            ]}
            related={[
                {
                    label: "Describing People in Your Family",
                    href: `${TAY}/describing-family-members`,
                    description: "Revise a ordem dos adjetivos ao descrever pessoas.",
                },
                {
                    label: "Clothing Vocabulary",
                    href: `${HUB}/clothing-vocabulary`,
                    description: "Revise o nome das roupas, dos calçados e dos acessórios.",
                },
            ]}
        >
            <IntroCard title="Como é a roupa?">
                <p>
                    Para escolher e comprar roupa, não basta dizer o nome da peça. É preciso dizer a cor, o
                    tamanho, o estilo e, às vezes, o material. Em inglês, tudo isso entra antes do
                    substantivo.
                </p>
                <p>
                    Nesta lição, você vai aprender as palavras para descrever uma roupa com precisão.
                </p>
            </IntroCard>

            <StorySection>
                Ana e Leo olham camisas em uma loja. Ela gosta de uma azul, mas acha grande demais. Ele sugere
                o tamanho menor e mostra uma listrada. Ela explica que prefere cores lisas. Em poucas frases,
                os dois descrevem cor, tamanho, estilo e material.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["I like this blue shirt.", "Eu gosto desta camisa azul."],
                    ["It’s nice! Is it cotton?", "É bonita! É de algodão?"],
                    ["Yes. But it’s a little big for me.", "Sim. Mas é um pouco grande para mim."],
                    ["Try a small. What about this striped one?", "Experimente um P. E esta listrada?"],
                    ["I prefer plain colors.", "Eu prefiro cores lisas."],
                ]}
            >
                Repare em &ldquo;this <strong>blue</strong> shirt&rdquo; (o adjetivo vem antes) e em
                &ldquo;this striped <strong>one</strong>&rdquo;, em que &ldquo;one&rdquo; evita repetir
                &ldquo;shirt&rdquo;.
            </DialogueSection>

            <Observation>
                💡 <strong>One</strong> substitui um substantivo já mencionado: &ldquo;the blue shirt or the
                red <strong>one</strong>?&rdquo;. No plural, usamos <strong>ones</strong>.
            </Observation>

            <LessonSection id="cores" title="Cores" icon={Palette}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["red", "vermelho"],
                        ["blue", "azul"],
                        ["green", "verde"],
                        ["yellow", "amarelo"],
                        ["black / white", "preto / branco"],
                        ["gray (grey)", "cinza"],
                        ["brown", "marrom"],
                        ["pink / purple / orange", "rosa / roxo / laranja"],
                        ["light blue / dark green", "azul-claro / verde-escuro"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="tamanhos" title="Tamanhos e caimento" icon={Ruler}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["small (S) / medium (M) / large (L)", "pequeno (P) / médio (M) / grande (G)"],
                        ["extra large (XL)", "extra grande (GG)"],
                        ["It’s too big. / It’s too small.", "Está grande demais. / Está pequeno demais."],
                        ["It’s tight. / It’s loose.", "Está apertado. / Está folgado."],
                        ["It fits well.", "Serve bem."],
                        ["It looks great on you.", "Ficou ótimo em você."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="estilos" title="Estilos e materiais">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["plain", "liso"],
                        ["striped", "listrado"],
                        ["checked / plaid", "xadrez"],
                        ["floral", "estampado de flores"],
                        ["cotton / wool", "algodão / lã"],
                        ["leather / denim", "couro / jeans (tecido)"],
                        ["silk / polyester", "seda / poliéster"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, o adjetivo costuma vir depois do substantivo. Em inglês, vem antes. Veja erros comuns:"
                rows={[
                    ["a shirt blue", "a blue shirt", "Em inglês, o adjetivo vem antes do substantivo."],
                    ["It’s too much big.", "It’s too big.", "“Too” já significa “demais”. Não use “too much” com adjetivo."],
                    ["It fits me good.", "It fits me well.", "“Fit” é um verbo de ação, e pede o advérbio “well”."],
                ]}
            />

            <CulturalNote>
                Os tamanhos variam entre países: um M brasileiro pode ser diferente de um M americano ou
                europeu, e os números de calçados e calças também mudam (EUA, Reino Unido e Europa usam
                escalas diferentes). Na dúvida, confira a tabela de medidas do produto. Em inglês
                americano, escreve-se <em>gray</em>, e, no britânico, <em>grey</em>.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “azul-escuro” em inglês?",
                        answer: "Dark blue.",
                    },
                    {
                        prompt: "Corrija: “a shirt blue”",
                        answer: "a blue shirt",
                    },
                    {
                        prompt: "Corrija: “It’s too much big.”",
                        answer: "It’s too big.",
                    },
                    {
                        prompt: "Corrija: “It fits me good.”",
                        answer: "It fits me well.",
                    },
                    {
                        prompt: "O que significa “It’s a little tight”?",
                        answer: "Está um pouco apertado.",
                    },
                    {
                        prompt: "Descreva uma roupa sua em duas frases: cor, estilo e tamanho.",
                        answer: "Resposta pessoal. Um exemplo: “I have a dark blue jacket. It’s plain, and it fits well.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}