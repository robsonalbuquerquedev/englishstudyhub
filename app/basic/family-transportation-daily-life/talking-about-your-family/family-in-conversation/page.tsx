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

const HUB = "/basic/family-transportation-daily-life/talking-about-your-family";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "family-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre a família em inglês: I live with my parents, I get along with my brother, We have lunch together every Sunday, com exercícios.",
});

const dialogue = [
    { speaker: "Sam", text: "Tell me about your family, Bia." },
    { speaker: "Bia", text: "We're a big family. I have two brothers and a sister." },
    { speaker: "Sam", text: "Do you live with them?" },
    { speaker: "Bia", text: "No, I live alone. But my parents live near me." },
    { speaker: "Sam", text: "Do you see them often?" },
    { speaker: "Bia", text: "Yes, we have lunch together every Sunday." },
    { speaker: "Sam", text: "That sounds great." },
];

export default function FamilyInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Junte tudo o que você aprendeu: conversas reais sobre a família, com quem você mora, como é a relação e a rotina em comum."
            objectives={[
                "Falar com quem você mora e onde a sua família vive",
                "Dizer como é a sua relação com a família",
                "Falar de rotinas em família, como almoços de domingo",
                "Responder e devolver perguntas, mantendo a conversa",
            ]}
            takeaways={[
                "Para dizer com quem mora: “I live with my parents.” ou “I live alone.”",
                "Para falar da relação: “I get along with my brother.” e “I’m close to my mother.”",
                "Para rotinas: “We have lunch together every Sunday.”",
                "No inglês americano, “family” normalmente usa o verbo no singular: “My family is big.”",
            ]}
            related={[
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
                {
                    label: "Common Expressions for Friendly Talks",
                    href: `${SC}/common-friendly-expressions`,
                    description: "Expressões para encerrar a conversa e fazer convites.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Daily Life at Home",
                    href: "/basic/family-transportation-daily-life/daily-life-at-home",
                    description: "Vocabulário para falar da rotina e das tarefas em casa.",
                },
            ]}
        >
            <IntroCard title="Conversas sobre a família">
                <p>
                    Depois de aprender o vocabulário, é hora de usar tudo em conversas reais. Falar da
                    família envolve dizer com quem você mora, quanto vê as pessoas e como é a sua relação
                    com cada uma.
                </p>
                <p>
                    Nesta lição, você vai juntar o que viu nas aulas anteriores em conversas naturais.
                </p>
            </IntroCard>

            <StorySection>
                Sam e Bia almoçam juntos e, no meio da conversa, ele pede que ela fale da família. Bia
                conta quantos irmãos tem, onde os pais moram e que a família se reúne aos domingos.
                Cada resposta traz um detalhe novo e abre espaço para a próxima pergunta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Tell me about your family, Bia.", "Fale-me da sua família, Bia."],
                    ["We’re a big family. I have two brothers and a sister.", "Somos uma família grande. Eu tenho dois irmãos e uma irmã."],
                    ["Do you live with them?", "Você mora com eles?"],
                    ["No, I live alone. But my parents live near me.", "Não, eu moro sozinha. Mas os meus pais moram perto de mim."],
                    ["Do you see them often?", "Você os vê com frequência?"],
                    ["Yes, we have lunch together every Sunday.", "Sim, nós almoçamos juntos todo domingo."],
                    ["That sounds great.", "Parece ótimo."],
                ]}
            >
                Repare que Bia responde cada pergunta e acrescenta uma informação, como ensinamos na aula
                &ldquo;Keeping the Conversation Going&rdquo;. Assim, a conversa não para.
            </DialogueSection>

            <Observation>
                💡 Para pedir que alguém fale da família, uma boa abertura é &ldquo;Tell me about your
                family.&rdquo; Ela convida a pessoa a contar o que quiser.
            </Observation>

            <LessonSection id="moradia" title="Com quem você mora" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I live with my parents.", "Eu moro com os meus pais."],
                        ["I live alone.", "Eu moro sozinho(a)."],
                        ["My parents live near me.", "Os meus pais moram perto de mim."],
                        ["My brother lives in another city.", "O meu irmão mora em outra cidade."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="relacao" title="Falando da relação" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I get along with my brother.", "Eu me dou bem com o meu irmão."],
                        ["I’m close to my mother.", "Eu sou próximo(a) da minha mãe."],
                        ["We talk every day.", "Nós conversamos todos os dias."],
                        ["I miss my family.", "Eu sinto saudade da minha família."],
                        ["My family is very important to me.", "A minha família é muito importante para mim."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="rotina" title="Rotinas em família">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["We have lunch together every Sunday.", "Nós almoçamos juntos todo domingo."],
                        ["I see my grandparents on weekends.", "Eu vejo os meus avós nos fins de semana."],
                        ["I’m the oldest child.", "Eu sou o(a) filho(a) mais velho(a)."],
                        ["She’s the youngest.", "Ela é a mais nova."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas expressões do português não têm tradução palavra por palavra. Veja erros comuns:"
                rows={[
                    ["I get along my brother.", "I get along with my brother.", "A expressão é “get along with”: não esqueça o “with”."],
                    ["We have lunch together all the Sundays.", "We have lunch together every Sunday.", "Para “todo domingo”, use “every Sunday”, sem “the” e no singular."],
                    ["My family are big.", "My family is big.", "No inglês americano, “family” normalmente usa verbo no singular. No britânico, o plural também aparece."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, o almoço de domingo e as datas como o Dia de Ação de
                Graças e o Natal são ocasiões de reunir a família. O vocabulário é parecido com o seu: os
                costumes é que variam. Falar das tradições da sua família é uma ótima forma de conversar
                com quem vem de outro país.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu moro com os meus pais” em inglês?",
                        answer: "I live with my parents.",
                    },
                    {
                        prompt: "Corrija: “I get along my brother.”",
                        answer: "I get along with my brother.",
                    },
                    {
                        prompt: "Corrija: “We have lunch together all the Sundays.”",
                        answer: "We have lunch together every Sunday.",
                    },
                    {
                        prompt: "Como dizer “Eu sinto saudade da minha família”?",
                        answer: "I miss my family.",
                    },
                    {
                        prompt: "Como pedir que alguém fale da família dele?",
                        answer: "Tell me about your family.",
                    },
                    {
                        prompt: "Escreva uma conversa curta em que você responde sobre a sua família, acrescenta um detalhe e devolve a pergunta.",
                        answer: "Resposta pessoal. Um exemplo: “I have two sisters. We talk every day. What about you?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}