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

const HUB = "/basic/family-transportation-daily-life/daily-life-at-home";
const SC = "/basic/personal-information-introductions/starting-conversations";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "home-life-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre a vida em casa em inglês: I live in an apartment, We share the chores, I get home at six, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Lucy", text: "Do you live in a house or an apartment?" },
    { speaker: "Rafa", text: "I live in an apartment with my brother." },
    { speaker: "Lucy", text: "Nice! Who cleans?" },
    { speaker: "Rafa", text: "We share the chores. I usually cook, and he does the dishes." },
    { speaker: "Lucy", text: "What time do you get home?" },
    { speaker: "Rafa", text: "Around six. Then we have dinner together." },
    { speaker: "Lucy", text: "That sounds like a good routine." },
];

export default function HomeLifeInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Junte tudo o que você aprendeu: conversas reais sobre a casa, as tarefas, a rotina e quem mora com você."
            objectives={[
                "Falar de onde e com quem você mora",
                "Descrever a rotina em casa e as tarefas que você faz",
                "Perguntar sobre a rotina de outra pessoa",
                "Usar o Present Simple e os advérbios de frequência em conversas",
            ]}
            takeaways={[
                "Para falar de moradia: “I live in an apartment with my brother.”",
                "Para chegar em casa: “I get home at six.” (e não “arrive home”).",
                "Para dividir as tarefas: “We share the chores.”",
                "Para perguntar sobre a rotina: “What do you usually do at home?”.",
            ]}
            related={[
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
                {
                    label: "Talking About Family in Real Conversations",
                    href: `${TAY}/family-in-conversation`,
                    description: "Veja como falar da família em conversas reais.",
                },
                {
                    label: "Adverbs of Frequency",
                    href: `${HUB}/adverbs-of-frequency`,
                    description: "Revise always, usually, sometimes e never.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre a vida em casa">
                <p>
                    A vida em casa é um assunto que todo mundo tem: onde você mora, com quem, quem cozinha,
                    a que horas você chega. É um tema ótimo para praticar o inglês com colegas e amigos.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas dos tópicos anteriores em
                    conversas naturais.
                </p>
            </IntroCard>

            <StorySection>
                Em um intervalo no trabalho, Lucy e Rafa trocam informações sobre a rotina em casa. Ele
                conta com quem mora, como dividem as tarefas e a que horas chega. Cada resposta traz um
                novo detalhe, e a conversa flui sem esforço.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Do you live in a house or an apartment?", "Você mora em uma casa ou em um apartamento?"],
                    ["I live in an apartment with my brother.", "Eu moro em um apartamento com o meu irmão."],
                    ["Nice! Who cleans?", "Legal! Quem limpa?"],
                    ["We share the chores. I usually cook, and he does the dishes.", "Nós dividimos as tarefas. Eu geralmente cozinho, e ele lava a louça."],
                    ["What time do you get home?", "A que horas você chega em casa?"],
                    ["Around six. Then we have dinner together.", "Por volta das seis. Depois, nós jantamos juntos."],
                    ["That sounds like a good routine.", "Parece uma boa rotina."],
                ]}
            >
                Repare no uso de &ldquo;<strong>get home</strong>&rdquo; (chegar em casa), de
                &ldquo;<strong>usually</strong>&rdquo; antes do verbo e de &ldquo;<strong>have dinner</strong>&rdquo;
                para jantar.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Around</strong> six&rdquo; significa &ldquo;por volta das seis&rdquo;. É uma
                forma natural de dar um horário aproximado.
            </Observation>

            <LessonSection id="moradia" title="Falando da sua moradia" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I live in a house.", "Eu moro em uma casa."],
                        ["I live in an apartment with my brother.", "Eu moro em um apartamento com o meu irmão."],
                        ["I live alone.", "Eu moro sozinho(a)."],
                        ["My home has two bedrooms.", "A minha casa tem dois quartos."],
                        ["It’s small but cozy.", "É pequena, mas aconchegante."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="dia-a-dia" title="O dia a dia em casa" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I get home at six.", "Eu chego em casa às seis."],
                        ["I usually cook dinner.", "Eu geralmente cozinho o jantar."],
                        ["We share the chores.", "Nós dividimos as tarefas."],
                        ["I relax on the sofa in the evening.", "Eu relaxo no sofá à noite."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas para conversar">
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["Do you live in a house or an apartment?", "Você mora em uma casa ou em um apartamento?"],
                        ["Who do you live with?", "Com quem você mora?"],
                        ["What do you usually do at home?", "O que você costuma fazer em casa?"],
                        ["What’s your favorite room?", "Qual é o seu cômodo favorito?"],
                        ["How often do you cook?", "Com que frequência você cozinha?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas expressões do português não têm tradução palavra por palavra. Veja erros comuns:"
                rows={[
                    ["I live in house.", "I live in a house.", "Falta o artigo a ou an antes de house e apartment."],
                    ["I arrive home at six.", "I get home at six.", "Para “chegar em casa”, use “get home”, sem “to”."],
                    ["I am live with my brother.", "I live with my brother.", "Não use “am” com um verbo de ação."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, perguntar &ldquo;Do you live in a house or an
                apartment?&rdquo; é comum, mas evite perguntas sobre o aluguel ou o preço da casa
                com quem você acabou de conhecer. No Reino Unido, também se usa &ldquo;flat&rdquo; para
                apartamento.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Corrija: “I live in house.”",
                        answer: "I live in a house.",
                    },
                    {
                        prompt: "Corrija: “I arrive home at six.”",
                        answer: "I get home at six.",
                    },
                    {
                        prompt: "Corrija: “I am live with my brother.”",
                        answer: "I live with my brother.",
                    },
                    {
                        prompt: "Como perguntar “Com quem você mora?” em inglês?",
                        answer: "Who do you live with?",
                    },
                    {
                        prompt: "Como dizer “Nós dividimos as tarefas” em inglês?",
                        answer: "We share the chores.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você diz onde mora, com quem e uma tarefa que você faz.",
                        answer: "Resposta pessoal. Um exemplo: “I live in an apartment with my sister. We share the chores. I usually cook.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}