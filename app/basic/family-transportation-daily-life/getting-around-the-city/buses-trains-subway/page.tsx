import { ListChecks, TrainFront } from "lucide-react";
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

const HUB = "/basic/family-transportation-daily-life/getting-around-the-city";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "buses-trains-subway";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a usar ônibus, trens e metrô em inglês: which line, platform, next stop, change trains e os anúncios mais comuns, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Ella", text: "Excuse me, which line goes to the airport?" },
    { speaker: "Mr. Kim", text: "Take the blue line. It goes directly to the airport." },
    { speaker: "Ella", text: "Is this the right platform?" },
    { speaker: "Mr. Kim", text: "Yes. The next train comes in five minutes." },
    { speaker: "Ella", text: "Do I need to change trains?" },
    { speaker: "Mr. Kim", text: "No, it's a direct train." },
    { speaker: "Ella", text: "Great, thanks!" },
];

export default function BusesTrainsSubwayPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Aprenda a se virar no transporte público: perguntar qual linha pegar, achar a plataforma e entender os anúncios."
            objectives={[
                "Perguntar qual ônibus, linha ou trem pegar",
                "Usar vocabulário como line, platform, stop e station",
                "Perguntar se é preciso fazer baldeação",
                "Entender os anúncios mais comuns no transporte público",
            ]}
            takeaways={[
                "Para perguntar a linha: “Which line goes to the airport?”.",
                "Para confirmar a plataforma: “Is this the right platform?”.",
                "Para baldeação: “Do I need to change trains?”. Um trem “direct” não exige baldeação.",
                "Anúncios comuns: “The next stop is…”, “This is the last stop” e “Mind the gap”.",
            ]}
            related={[
                {
                    label: "Common Direction Questions",
                    href: `${AFD}/common-direction-questions`,
                    description: "Revise “Which bus goes to…?” e outras perguntas de direção.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise as palavras de pergunta e as respostas curtas.",
                },
            ]}
        >
            <IntroCard title="Usar o transporte público em inglês">
                <p>
                    Ônibus, trens e metrô seguem a mesma lógica em quase todas as cidades: você escolhe a
                    linha, vai até a parada ou a plataforma e fica atento às informações. Em inglês, as
                    perguntas e os anúncios usam sempre as mesmas palavras.
                </p>
                <p>
                    Nesta lição, você vai aprender as frases mais úteis para viajar sem se perder.
                </p>
            </IntroCard>

            <StorySection>
                Ella chega a uma estação de metrô em uma cidade que não conhece e precisa ir ao
                aeroporto. Ela não pede um mapa: pergunta qual linha pegar, confirma a plataforma e
                verifica se precisa trocar de trem. Em três perguntas, o plano está pronto.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, which line goes to the airport?", "Com licença, qual linha vai para o aeroporto?"],
                    ["Take the blue line. It goes directly to the airport.", "Pegue a linha azul. Ela vai direto para o aeroporto."],
                    ["Is this the right platform?", "Esta é a plataforma certa?"],
                    ["Yes. The next train comes in five minutes.", "Sim. O próximo trem chega em cinco minutos."],
                    ["Do I need to change trains?", "Preciso trocar de trem?"],
                    ["No, it’s a direct train.", "Não, é um trem direto."],
                    ["Great, thanks!", "Ótimo, obrigada!"],
                ]}
            >
                Repare nas três perguntas de Ella: sobre a linha (&ldquo;which line&rdquo;), sobre a
                plataforma (&ldquo;the right platform&rdquo;) e sobre a baldeação (&ldquo;change
                trains&rdquo;).
            </DialogueSection>

            <Observation>
                💡 <strong>Platform</strong> é a plataforma onde você espera o trem. No Reino Unido,
                muitas estações dizem também o número da plataforma: &ldquo;Platform 3&rdquo;.
            </Observation>

            <LessonSection id="perguntas" title="Perguntas úteis" icon={ListChecks}>
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["Which line goes to the airport?", "Qual linha vai para o aeroporto?"],
                        ["Does this bus go to the beach?", "Este ônibus vai para a praia?"],
                        ["Is this the right platform?", "Esta é a plataforma certa?"],
                        ["Where do I change?", "Onde eu faço baldeação?"],
                        ["Do I need to change trains?", "Preciso trocar de trem?"],
                        ["Is this seat taken?", "Este lugar está ocupado?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="vocabulario" title="Vocabulário de transporte público">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["line", "linha"],
                        ["stop", "parada"],
                        ["station", "estação"],
                        ["platform", "plataforma"],
                        ["direction", "direção, sentido"],
                        ["direct", "direto"],
                        ["change trains", "trocar de trem"],
                        ["last stop", "última parada"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="anuncios" title="Anúncios que você pode ouvir" icon={TrainFront}>
                <LessonTable
                    headers={["Anúncio", "Em português"]}
                    rows={[
                        ["The next stop is Central Station.", "A próxima parada é a Estação Central."],
                        ["This is the last stop.", "Esta é a última parada."],
                        ["Please stand clear of the doors.", "Por favor, afaste-se das portas."],
                        ["The doors are closing.", "As portas estão se fechando."],
                        ["Mind the gap.", "Cuidado com o vão entre o trem e a plataforma."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="As frases de transporte têm estruturas próprias. Veja erros comuns:"
                rows={[
                    ["The train goes in the airport.", "The train goes to the airport.", "Para destino, use “to”: go to the airport."],
                    ["Which line I take?", "Which line should I take?", "A pergunta com “which” precisa do auxiliar: should I take."],
                    ["I need change trains.", "I need to change trains.", "Depois de “need”, use “to” antes do verbo."],
                ]}
            />

            <CulturalNote>
                &ldquo;Mind the gap&rdquo; é um aviso famoso do metrô de Londres. Ele alerta para o espaço
                entre o trem e a plataforma. Nos Estados Unidos, o aviso mais comum é &ldquo;Watch the
                gap&rdquo;. Aprender a entender os anúncios ajuda muito quando você viaja.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “Qual linha vai para o aeroporto?” em inglês?",
                        answer: "Which line goes to the airport?",
                    },
                    {
                        prompt: "Corrija: “The train goes in the airport.”",
                        answer: "The train goes to the airport.",
                    },
                    {
                        prompt: "Corrija: “I need change trains.”",
                        answer: "I need to change trains.",
                    },
                    {
                        prompt: "O que significa “This is the last stop”?",
                        answer: "Esta é a última parada.",
                    },
                    {
                        prompt: "Como perguntar se esta é a plataforma certa?",
                        answer: "Is this the right platform?",
                    },
                    {
                        prompt: "Escreva uma pergunta para saber se um ônibus vai até o centro da cidade.",
                        answer: "Does this bus go downtown? (ou “Does this bus go to the city center?”)",
                    },
                ]}
            />
        </LessonLayout>
    );
}