import Link from "next/link";
import { ListChecks, MapPin } from "lucide-react";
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

const HUB = "/basic/personal-information-introductions/starting-conversations";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "talking-about-origins";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de onde você é em inglês, além do país: cidade, região e como descrever o seu lugar, com perguntas, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Julie", text: "Where are you from, Pedro?" },
    { speaker: "Pedro", text: "I'm from Brazil." },
    { speaker: "Julie", text: "Oh, nice! Where in Brazil?" },
    { speaker: "Pedro", text: "I'm from Recife. It's in the northeast." },
    { speaker: "Julie", text: "What's it like?" },
    { speaker: "Pedro", text: "It's a big city with beautiful beaches." },
    { speaker: "Julie", text: "That sounds great!" },
];

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function TalkingAboutOriginsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Dizer o país é só o começo. Aprenda a falar da sua cidade, da região e a descrever o lugar de onde você é."
            objectives={[
                "Dizer de qual cidade ou região você é",
                "Fazer e responder perguntas sobre o lugar de origem",
                "Descrever uma cidade com adjetivos simples",
                "Usar “the” corretamente com regiões",
            ]}
            takeaways={[
                "Depois do país, a pergunta natural é “Where in Brazil are you from?”.",
                "Cidades normalmente não levam “the”: “I’m from Recife”. Regiões levam: “in the northeast”.",
                "Em inglês, o adjetivo vem antes do substantivo: “a very big city”.",
                "“What’s it like?” pede uma descrição do lugar.",
            ]}
            related={[
                {
                    label: "Countries and Nationalities",
                    href: `${PREV_TOPIC}/countries-and-nationalities`,
                    description: "Revise países, nacionalidades e o uso do “the”.",
                },
                {
                    label: "Countries Game",
                    href: "/countries-game",
                    description: "Pratique os nomes dos países em inglês jogando no celular.",
                },
            ]}
        >
            <IntroCard title="Do país para a cidade">
                <p>
                    Dizer o país é só o começo. Em muitas conversas, a pessoa pergunta também a cidade
                    ou a região, e quer saber como é o seu lugar. Nesta lição, você vai aprender a
                    falar de onde é com mais detalhes.
                </p>
                <p>
                    Se precisar revisar países e nacionalidades, veja a aula{" "}
                    <Link href={`${PREV_TOPIC}/countries-and-nationalities`} className={linkClass}>
                        Countries and Nationalities
                    </Link>
                    .
                </p>
            </IntroCard>

            <StorySection>
                Julie conhece Pedro em um curso e descobre que ele é do Brasil. Em vez de parar por
                aí, ela pergunta de qual cidade ele é. Pedro responde, descreve a cidade, e a conversa
                cresce.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Where are you from, Pedro?", "De onde você é, Pedro?"],
                    ["I’m from Brazil.", "Eu sou do Brasil."],
                    ["Oh, nice! Where in Brazil?", "Ah, legal! De que parte do Brasil?"],
                    ["I’m from Recife. It’s in the northeast.", "Eu sou de Recife. Fica no nordeste."],
                    ["What’s it like?", "Como é lá?"],
                    ["It’s a big city with beautiful beaches.", "É uma cidade grande, com praias lindas."],
                    ["That sounds great!", "Parece ótimo!"],
                ]}
            >
                Repare na sequência: país, cidade, região e uma descrição. Cada resposta de Pedro dá
                a Julie um novo assunto.
            </DialogueSection>

            <Observation>
                💡 Para dizer de onde você é, use <strong>I’m from</strong>. Para dizer onde você mora
                hoje, use <strong>I live in</strong>. São duas informações diferentes.
            </Observation>

            <LessonSection id="perguntas" title="Perguntas e respostas sobre origem" icon={ListChecks}>
                <LessonTable
                    headers={["Pergunta", "Em português", "Resposta possível"]}
                    rows={[
                        ["Where are you from?", "De onde você é?", "I’m from Brazil."],
                        ["Where in Brazil are you from?", "De que parte do Brasil você é?", "I’m from Recife."],
                        ["What’s it like?", "Como é lá?", "It’s a big city."],
                        ["Do you like it there?", "Você gosta de lá?", "Yes, I do. It’s beautiful."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="descrevendo" title="Descrevendo o seu lugar" icon={MapPin}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["It’s a big city.", "É uma cidade grande."],
                        ["It’s a small town.", "É uma cidade pequena."],
                        ["It’s a quiet place.", "É um lugar tranquilo."],
                        ["It’s a busy city.", "É uma cidade movimentada."],
                        ["It’s on the coast.", "Fica no litoral."],
                        ["It’s famous for its beaches.", "É famosa pelas suas praias."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="regioes" title="Em que região fica?">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["in the north", "no norte"],
                        ["in the south", "no sul"],
                        ["in the east", "no leste"],
                        ["in the west", "no oeste"],
                        ["in the northeast", "no nordeste"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas estruturas do português não funcionam do mesmo jeito em inglês. Veja erros comuns:"
                rows={[
                    ["I’m from the Recife.", "I’m from Recife.", "Cidades normalmente não levam “the”."],
                    ["It’s in northeast of Brazil.", "It’s in the northeast of Brazil.", "As regiões usam “the”: in the north, in the northeast."],
                    ["It’s a city very big.", "It’s a very big city.", "Em inglês, o adjetivo vem antes do substantivo."],
                ]}
            />

            <CulturalNote>
                Perguntar de onde uma pessoa é costuma ser um sinal de curiosidade amigável. Falar com
                carinho do seu lugar de origem, citando algo que ele tem de especial, é uma ótima forma
                de manter a conversa.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “De que parte do Brasil você é?” em inglês?",
                        answer: "Where in Brazil are you from?",
                    },
                    {
                        prompt: "Corrija: “I’m from the Recife.”",
                        answer: "I’m from Recife. Cidades normalmente não levam “the”.",
                    },
                    {
                        prompt: "Corrija: “It’s a city very big.”",
                        answer: "It’s a very big city. O adjetivo vem antes do substantivo.",
                    },
                    {
                        prompt: "Complete: It’s ____ the northeast.",
                        answer: "in. “It’s in the northeast.”",
                    },
                    {
                        prompt: "Como perguntar “Como é lá?” em inglês?",
                        answer: "What’s it like?",
                    },
                    {
                        prompt: "Escreva duas frases sobre a sua cidade.",
                        answer: "Resposta pessoal. Um exemplo: “I’m from Recife. It’s a big city with beautiful beaches.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}