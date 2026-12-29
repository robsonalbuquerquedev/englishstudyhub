import { ListChecks, MessagesSquare } from "lucide-react";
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
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "getting-around-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre transporte em inglês: I missed the bus, The train is delayed, rush hour e How’s your commute?, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Nina", text: "Hi, Jorge! You're late today." },
    { speaker: "Jorge", text: "I know. I missed the bus." },
    { speaker: "Nina", text: "Oh no! How long does it take you to get here?" },
    { speaker: "Jorge", text: "About forty minutes. There's a lot of traffic in the morning." },
    { speaker: "Nina", text: "Rush hour is the worst." },
    { speaker: "Jorge", text: "Tomorrow I want to take the subway. It's faster." },
];

export default function GettingAroundInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-28"
            glossaryId="getting-around-the-city"
            intro="Junte tudo o que você aprendeu: conversas reais sobre o trajeto do dia a dia, atrasos, trânsito e planos de deslocamento."
            objectives={[
                "Falar sobre o seu trajeto diário: o commute",
                "Explicar um atraso com I missed the bus e The train is delayed",
                "Falar de trânsito e horário de pico",
                "Combinar como ir a algum lugar com outra pessoa",
            ]}
            takeaways={[
                "“Commute” é o trajeto diário de casa até o trabalho ou a escola.",
                "“Miss the bus” é perder o ônibus. “Lose” é para objetos ou jogos.",
                "Para o tempo do trajeto: “It takes me forty minutes to get to work.”",
                "Para trânsito intenso, diga “There’s a lot of traffic”.",
            ]}
            related={[
                {
                    label: "Breaking the Ice",
                    href: `${SC}/breaking-the-ice`,
                    description: "Falar do trânsito é uma ótima forma de começar uma conversa.",
                },
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar e devolver a pergunta.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre o dia a dia">
                <p>
                    Falar sobre como chegamos aos lugares é assunto de todos os dias: o ônibus que atrasou,
                    o trânsito que travou, a rota nova que economiza tempo. É um tema perfeito para
                    praticar o inglês com colegas, vizinhos e amigos.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas dos tópicos anteriores em
                    conversas reais.
                </p>
            </IntroCard>

            <StorySection>
                Jorge chega atrasado ao escritório, e a colega Nina percebe. Ele explica o que
                aconteceu: perdeu o ônibus e pegou trânsito. A conversa, que começou com uma observação
                simples, passa a ser sobre o caminho de casa até o trabalho e sobre uma ideia para
                amanhã.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi, Jorge! You’re late today.", "Oi, Jorge! Você está atrasado hoje."],
                    ["I know. I missed the bus.", "Eu sei. Eu perdi o ônibus."],
                    ["Oh no! How long does it take you to get here?", "Ah, não! Quanto tempo você leva para chegar aqui?"],
                    ["About forty minutes. There’s a lot of traffic in the morning.", "Cerca de quarenta minutos. Tem muito trânsito de manhã."],
                    ["Rush hour is the worst.", "O horário de pico é o pior."],
                    ["Tomorrow I want to take the subway. It’s faster.", "Amanhã eu quero pegar o metrô. É mais rápido."],
                ]}
            >
                Repare na pergunta &ldquo;How long does it take you to get here?&rdquo;. A pessoa vem
                depois de &ldquo;take&rdquo; (&ldquo;take you&rdquo;), e a resposta pode usar &ldquo;It takes
                me…&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Reclamar do trânsito ou do transporte é um assunto muito comum em conversas leves em
                inglês. Funciona bem para começar um papo.
            </Observation>

            <LessonSection id="atrasos" title="Atrasos e problemas" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I missed the bus.", "Eu perdi o ônibus."],
                        ["The train is delayed.", "O trem está atrasado."],
                        ["I’m running late.", "Estou atrasado."],
                        ["There’s a lot of traffic.", "Tem muito trânsito."],
                        ["It’s rush hour.", "É horário de pico."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="trajeto" title="Falando do seu trajeto" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How do you get to work?", "Como você chega ao trabalho?"],
                        ["What’s your commute like?", "Como é o seu trajeto diário?"],
                        ["It takes me forty minutes to get to work.", "Eu levo quarenta minutos para chegar ao trabalho."],
                        ["I take the bus and then the subway.", "Eu pego o ônibus e depois o metrô."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="combinando" title="Combinando como ir">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Let’s take a taxi.", "Vamos pegar um táxi."],
                        ["Should we take the bus or walk?", "Vamos de ônibus ou a pé?"],
                        ["Let’s meet at the station.", "Vamos nos encontrar na estação."],
                        ["I’ll see you at 8 o’clock.", "Vejo você às 8 horas."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Alguns verbos e expressões do português não têm tradução direta. Veja erros comuns:"
                rows={[
                    ["I lost the bus.", "I missed the bus.", "“Perder” o ônibus é “miss”. “Lose” é perder um objeto ou um jogo."],
                    ["It takes 40 minutes to me get here.", "It takes me 40 minutes to get here.", "A pessoa vem logo depois de “takes”: takes me."],
                    ["The traffic is very big.", "There’s a lot of traffic.", "Para trânsito intenso, diga “a lot of traffic” ou “heavy traffic”."],
                ]}
            />

            <CulturalNote>
                Em muitas cidades, o &ldquo;commute&rdquo; é um assunto cotidiano: colegas comparam o tempo
                de trajeto, as rotas e as dicas para fugir do trânsito. Perguntar &ldquo;How was your
                commute?&rdquo; é uma forma simpática de puxar assunto de manhã.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Corrija: “I lost the bus.”",
                        answer: "I missed the bus.",
                    },
                    {
                        prompt: "Corrija: “It takes 40 minutes to me get here.”",
                        answer: "It takes me 40 minutes to get here.",
                    },
                    {
                        prompt: "Como dizer “Tem muito trânsito” em inglês?",
                        answer: "There’s a lot of traffic.",
                    },
                    {
                        prompt: "O que significa “commute”?",
                        answer: "O trajeto diário de casa até o trabalho ou a escola.",
                    },
                    {
                        prompt: "Como perguntar a um colega como ele chega ao trabalho?",
                        answer: "How do you get to work?",
                    },
                    {
                        prompt: "Escreva duas frases sobre o seu trajeto diário: como você vai e quanto tempo leva.",
                        answer: "Resposta pessoal. Um exemplo: “I take the bus to work. It takes me thirty minutes.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}