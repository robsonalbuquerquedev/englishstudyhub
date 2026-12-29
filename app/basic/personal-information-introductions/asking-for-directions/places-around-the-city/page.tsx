import { Building2, ListChecks } from "lucide-react";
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

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "places-around-the-city";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário de lugares da cidade em inglês: bank, pharmacy, bus stop e mais, com There is e There are, diferenças entre EUA e Reino Unido e exercícios.",
});

const dialogue = [
    { speaker: "Mark", text: "Excuse me, is there a pharmacy near here?" },
    { speaker: "Nora", text: "Yes, there is one on Main Street." },
    { speaker: "Mark", text: "And where is the nearest ATM?" },
    { speaker: "Nora", text: "There's one next to the bank." },
    { speaker: "Mark", text: "Thank you!" },
];

export default function PlacesAroundTheCityPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Para pedir ou dar direções, você precisa saber o nome dos lugares. Aprenda o vocabulário mais comum de uma cidade."
            objectives={[
                "Conhecer o nome de lugares comuns da cidade em inglês",
                "Usar “There is” e “There are” para falar do que existe por perto",
                "Escolher entre a e an antes dos nomes de lugares",
                "Reconhecer diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Você já conhece lugares como bank, pharmacy, bus stop, park e museum.",
                "Use “There is” com uma coisa e “There are” com várias: “There are two banks on this street.”",
                "Use a antes de som de consoante (a bank) e an antes de som de vogal (an airport).",
                "Alguns nomes mudam entre os países: movie theater (EUA) e cinema (Reino Unido).",
            ]}
            related={[
                {
                    label: "Talking About Where You Are From",
                    href: `${SC}/talking-about-origins`,
                    description: "Aprenda a descrever a sua cidade e o seu lugar de origem.",
                },
                {
                    label: "Common Direction Questions",
                    href: `${HUB}/common-direction-questions`,
                    description: "Revise “Is there a … near here?” e outras perguntas.",
                },
                // Aparecem automaticamente quando esses tópicos forem publicados.
                {
                    label: "Describing Cities and Places",
                    href: "/basic/adjectives-travel-experiences/describing-cities-and-places",
                    description: "Use adjetivos para descrever cidades e lugares.",
                },
                {
                    label: "Getting Around the City",
                    href: "/basic/family-transportation-daily-life/getting-around-the-city",
                    description: "Vocabulário de transporte público e deslocamento.",
                },
            ]}
        >
            <IntroCard title="O vocabulário da cidade">
                <p>
                    Não adianta conhecer as frases de direção se você não sabe como se chamam os lugares.
                    Banco, farmácia, ponto de ônibus, parque: são palavras que aparecem o tempo todo
                    quando estamos na rua.
                </p>
                <p>
                    Nesta lição, você vai aprender os lugares mais comuns e a falar do que existe por
                    perto.
                </p>
            </IntroCard>

            <StorySection>
                Mark está de férias e precisa de remédios e de dinheiro em espécie. Ele pergunta pela
                farmácia e pelo caixa eletrônico, e a pessoa responde dizendo o que existe por perto e
                onde fica cada coisa. Com o vocabulário certo, resolver tudo fica simples.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, is there a pharmacy near here?", "Com licença, tem uma farmácia por aqui?"],
                    ["Yes, there is one on Main Street.", "Sim, tem uma na Rua Main."],
                    ["And where is the nearest ATM?", "E onde fica o caixa eletrônico mais próximo?"],
                    ["There’s one next to the bank.", "Tem um ao lado do banco."],
                    ["Thank you!", "Obrigado!"],
                ]}
            >
                Repare no uso de &ldquo;there is&rdquo; (&ldquo;There&rsquo;s one…&rdquo;) para dizer que algo
                existe, e em &ldquo;one&rdquo; para evitar repetir a palavra &ldquo;pharmacy&rdquo; ou
                &ldquo;ATM&rdquo;.
            </DialogueSection>

            <Observation>
                💡 ATM é a sigla de <em>automated teller machine</em>: o caixa eletrônico. É usada em
                praticamente todos os países de língua inglesa.
            </Observation>

            <LessonSection id="servicos" title="Serviços" icon={Building2}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["bank", "banco"],
                        ["post office", "correios"],
                        ["pharmacy", "farmácia"],
                        ["hospital", "hospital"],
                        ["police station", "delegacia"],
                        ["ATM", "caixa eletrônico"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="compras-e-comida" title="Compras e comida">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["supermarket", "supermercado"],
                        ["bakery", "padaria"],
                        ["shopping mall", "shopping"],
                        ["restaurant", "restaurante"],
                        ["café", "café"],
                        ["bookstore", "livraria"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="transporte" title="Transporte">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["bus stop", "ponto de ônibus"],
                        ["train station", "estação de trem"],
                        ["subway station", "estação de metrô"],
                        ["airport", "aeroporto"],
                        ["parking lot", "estacionamento"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="lazer" title="Lazer e cultura">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["park", "parque"],
                        ["museum", "museu"],
                        ["library", "biblioteca"],
                        ["hotel", "hotel"],
                        ["movie theater / cinema", "cinema"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="there-is" title="&ldquo;There is&rdquo; e &ldquo;There are&rdquo;" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["There is a park near here.", "Tem um parque por aqui."],
                        ["There’s a bank on the corner.", "Tem um banco na esquina."],
                        ["There are two banks on this street.", "Tem dois bancos nesta rua."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Use <strong>a</strong> antes de som de consoante (a bank) e <strong>an</strong> antes de
                    som de vogal (an airport).
                </p>
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “tem” ou “há” para dizer que algo existe. Em inglês, a estrutura é outra. Veja erros comuns:"
                rows={[
                    ["There have two banks here.", "There are two banks here.", "“Tem/há” em inglês é “there is” ou “there are”, e não “have”."],
                    ["It’s an bank.", "It’s a bank.", "Use a antes de som de consoante e an antes de som de vogal."],
                    ["Where is the post?", "Where is the post office?", "O nome completo é “post office” (os correios)."],
                ]}
            />

            <CulturalNote>
                Algumas palavras mudam entre os países: <strong>movie theater</strong> (EUA) e{" "}
                <strong>cinema</strong> (Reino Unido); <strong>parking lot</strong> (EUA) e{" "}
                <strong>car park</strong> (Reino Unido); <strong>subway</strong> (EUA) e{" "}
                <strong>underground</strong> ou <strong>tube</strong> (Reino Unido). As duas formas são
                corretas, e muita gente conhece as duas.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “farmácia” em inglês?",
                        answer: "Pharmacy.",
                    },
                    {
                        prompt: "Corrija: “There have two banks here.”",
                        answer: "There are two banks here.",
                    },
                    {
                        prompt: "Complete com a ou an: “It’s ____ airport.”",
                        answer: "an. “It’s an airport.” (airport começa com som de vogal)",
                    },
                    {
                        prompt: "Como se diz “ponto de ônibus” em inglês?",
                        answer: "Bus stop.",
                    },
                    {
                        prompt: "Como perguntar se há um caixa eletrônico por perto?",
                        answer: "Is there an ATM near here?",
                    },
                    {
                        prompt: "Escreva duas frases dizendo o que existe perto da sua casa, com “There is” ou “There are”.",
                        answer: "Resposta pessoal. Um exemplo: “There is a bakery next to my house. There are two parks near here.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}