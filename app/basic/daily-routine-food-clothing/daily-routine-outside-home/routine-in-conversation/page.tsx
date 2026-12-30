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

const HUB = "/basic/daily-routine-food-clothing/daily-routine-outside-home";
const SC = "/basic/personal-information-introductions/starting-conversations";
const DLH = "/basic/family-transportation-daily-life/daily-life-at-home";
const SLUG = "routine-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre a sua rotina em inglês: I’m busy this week, I work from nine to five, Are you free on Friday?, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Jo", text: "How's your week going?" },
    { speaker: "Rita", text: "Busy! I work from nine to five, and I study English on Tuesdays and Thursdays." },
    { speaker: "Jo", text: "Wow. When do you have time to relax?" },
    { speaker: "Rita", text: "On weekends. I usually go for a walk or meet friends." },
    { speaker: "Jo", text: "That sounds nice. I'm always tired after work." },
    { speaker: "Rita", text: "Me too! But the weekend is almost here." },
];

export default function RoutineInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Junte tudo o que você aprendeu: conversas reais sobre a rotina, a semana corrida, o tempo livre e os planos."
            objectives={[
                "Falar da sua semana: se está cheia, tranquila ou corrida",
                "Descrever a rotina de trabalho e estudo com horários",
                "Conversar sobre tempo livre e planos para o fim de semana",
                "Perguntar se alguém está livre e combinar um encontro",
            ]}
            takeaways={[
                "Para a semana: “I’m busy this week.” (sem preposição antes de “this week”).",
                "Para o horário de trabalho: “I work from nine to five.”",
                "Para combinar: “Are you free on Friday?” e “Let’s have lunch on Wednesday.”",
                "Use as reações da aula de conversa: “Really?”, “Me too!” e “That sounds nice.”",
            ]}
            related={[
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
                {
                    label: "Daily Life at Home in Real Conversations",
                    href: `${DLH}/home-life-in-conversation`,
                    description: "Veja conversas sobre a rotina dentro de casa.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre a rotina">
                <p>
                    Contar como está a sua semana é um dos assuntos mais comuns entre colegas, amigos e
                    vizinhos: &ldquo;Como vai a sua semana?&rdquo;, &ldquo;Você tem tempo livre?&rdquo;.
                </p>
                <p>
                    Nesta lição, você vai juntar tudo o que viu neste tópico em conversas naturais.
                </p>
            </IntroCard>

            <StorySection>
                Em um intervalo de trabalho, Jo pergunta a Rita como está a semana. Ela conta que está
                ocupada, mas que sempre tem tempo livre no fim de semana. A conversa passa do trabalho e dos
                estudos para o descanso, e termina com uma reação simpática.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How’s your week going?", "Como vai a sua semana?"],
                    ["Busy! I work from nine to five, and I study English on Tuesdays and Thursdays.", "Corrida! Eu trabalho das nove às cinco, e estudo inglês às terças e quintas."],
                    ["Wow. When do you have time to relax?", "Nossa. Quando você tem tempo para relaxar?"],
                    ["On weekends. I usually go for a walk or meet friends.", "Nos fins de semana. Eu geralmente dou uma caminhada ou encontro amigos."],
                    ["That sounds nice. I’m always tired after work.", "Parece bom. Eu estou sempre cansado depois do trabalho."],
                    ["Me too! But the weekend is almost here.", "Eu também! Mas o fim de semana está quase chegando."],
                ]}
            >
                Repare em &ldquo;from nine to five&rdquo; (das nove às cinco), em &ldquo;on Tuesdays and
                Thursdays&rdquo; e em reações como &ldquo;Wow&rdquo;, &ldquo;That sounds nice&rdquo; e
                &ldquo;Me too!&rdquo;.
            </DialogueSection>

            <Observation>
                💡 &ldquo;How&rsquo;s your week going?&rdquo; é uma pergunta de conversa leve. A resposta
                costuma ser curta: &ldquo;Busy!&rdquo;, &ldquo;Good, thanks.&rdquo; ou &ldquo;Pretty
                quiet.&rdquo;
            </Observation>

            <LessonSection id="semana" title="Falando da sua semana" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’m busy this week.", "Eu estou ocupado nesta semana."],
                        ["It’s a quiet week.", "É uma semana tranquila."],
                        ["I work from nine to five.", "Eu trabalho das nove às cinco."],
                        ["I have a lot to do.", "Eu tenho muita coisa para fazer."],
                        ["I’m tired after work.", "Eu estou cansado depois do trabalho."],
                        ["The weekend is almost here.", "O fim de semana está quase chegando."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="combinando" title="Combinando um encontro" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Are you free on Friday?", "Você está livre na sexta?"],
                        ["I’m free after six.", "Eu estou livre depois das seis."],
                        ["Let’s have lunch on Wednesday.", "Vamos almoçar na quarta."],
                        ["Sorry, I’m busy on Wednesday. How about Thursday?", "Desculpe, estou ocupado na quarta. Que tal na quinta?"],
                        ["Thursday works for me.", "Quinta funciona para mim."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="tempo-livre" title="Tempo livre e descanso">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["What do you do in your free time?", "O que você faz no seu tempo livre?"],
                        ["I usually relax at home.", "Eu geralmente relaxo em casa."],
                        ["I go out with friends on Saturdays.", "Eu saio com amigos aos sábados."],
                        ["I like to stay home on Sundays.", "Eu gosto de ficar em casa aos domingos."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas expressões de tempo do português não têm tradução direta. Veja erros comuns:"
                rows={[
                    ["I am busy in this week.", "I’m busy this week.", "Com “this”, “next” e “every”, não usamos preposição."],
                    ["I work of nine to five.", "I work from nine to five.", "Para o intervalo de horas, use “from… to…”."],
                    ["I’m free in Friday.", "I’m free on Friday.", "Para dias da semana, use “on”."],
                    ["I am always tired after of work.", "I’m always tired after work.", "“After” não leva “of”."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, responder &ldquo;Busy!&rdquo; é quase um hábito, mesmo entre
                colegas. É uma resposta simpática, não uma reclamação. Para convidar alguém, costuma-se
                oferecer duas opções de dia, e responder com &ldquo;How about…?&rdquo; quando o dia sugerido
                não é possível.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu trabalho das nove às cinco” em inglês?",
                        answer: "I work from nine to five.",
                    },
                    {
                        prompt: "Corrija: “I am busy in this week.”",
                        answer: "I’m busy this week.",
                    },
                    {
                        prompt: "Corrija: “I’m free in Friday.”",
                        answer: "I’m free on Friday.",
                    },
                    {
                        prompt: "Como perguntar a alguém se ele está livre na sexta?",
                        answer: "Are you free on Friday?",
                    },
                    {
                        prompt: "Como sugerir outro dia depois de recusar um convite?",
                        answer: "Sorry, I’m busy on Wednesday. How about Thursday?",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você conta como está a sua semana e combina um encontro.",
                        answer: "Resposta pessoal. Um exemplo: “How’s your week?” / “Busy! Are you free on Friday?” / “Yes, after six.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}