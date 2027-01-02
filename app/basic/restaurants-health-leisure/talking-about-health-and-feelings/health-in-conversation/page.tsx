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

const HUB = "/basic/restaurants-health-leisure/talking-about-health-and-feelings";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "health-in-conversation";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Pratique conversas reais sobre saúde em inglês: I can’t come to work today, Get well soon, How are you feeling today?, Bless you, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Paula", text: "Hello, Mr. Brown. It's Paula. I can't come to work today." },
    { speaker: "Mr. Brown", text: "Oh no. What's wrong?" },
    { speaker: "Paula", text: "I have a fever and a bad cough. I feel very weak." },
    { speaker: "Mr. Brown", text: "I'm sorry to hear that. You should rest." },
    { speaker: "Paula", text: "Thank you. I have a doctor's appointment this afternoon." },
    { speaker: "Mr. Brown", text: "Good. Take care, and get well soon." },
];

export default function HealthInConversationPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Junte tudo o que você aprendeu: conversas reais sobre saúde, com colegas, amigos e familiares."
            objectives={[
                "Avisar que você não pode ir ao trabalho por estar doente",
                "Perguntar como alguém está se sentindo e reagir com empatia",
                "Falar da sua recuperação",
                "Desejar melhoras com expressões naturais",
            ]}
            takeaways={[
                "Para avisar: “I can’t come to work today. I’m sick.”",
                "Para perguntar: “How are you feeling today?”. Para responder: “A bit better, thanks.”",
                "Para desejar melhoras: “Get well soon!” e “I hope you feel better.”",
                "Depois de feel, use adjetivo: “I feel bad.”, e não “I feel badly.”",
            ]}
            related={[
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda a responder, acrescentar um detalhe e devolver a pergunta.",
                },
                {
                    label: "How Are You Feeling?",
                    href: `${HUB}/how-are-you-feeling`,
                    description: "Revise os adjetivos de sentimentos e as frases de empatia.",
                },
            ]}
        >
            <IntroCard title="Conversando sobre saúde">
                <p>
                    Saúde é um assunto de todos os dias: avisar que está doente, perguntar como um amigo está,
                    desejar melhoras. Essas conversas exigem frases curtas e um tom educado e atencioso.
                </p>
                <p>
                    Nesta lição, você vai juntar o vocabulário e as estruturas do tópico em conversas
                    naturais.
                </p>
            </IntroCard>

            <StorySection>
                Paula acorda com febre e tosse e liga para o chefe para avisar que não vai trabalhar. Ele
                pergunta o que houve, mostra empatia e sugere que ela descanse. Ela conta que já marcou uma
                consulta, e ele deseja melhoras. Uma conversa curta e educada resolve tudo.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hello, Mr. Brown. It’s Paula. I can’t come to work today.", "Olá, Sr. Brown. É a Paula. Eu não posso ir ao trabalho hoje."],
                    ["Oh no. What’s wrong?", "Ah, não. O que houve?"],
                    ["I have a fever and a bad cough. I feel very weak.", "Estou com febre e uma tosse forte. Eu me sinto muito fraca."],
                    ["I’m sorry to hear that. You should rest.", "Sinto muito ouvir isso. Você deveria descansar."],
                    ["Thank you. I have a doctor’s appointment this afternoon.", "Obrigada. Tenho uma consulta médica esta tarde."],
                    ["Good. Take care, and get well soon.", "Ótimo. Se cuide, e melhoras!"],
                ]}
            >
                Repare que a conversa usa frases de vários tópicos: sintomas (&ldquo;I have a fever&rdquo;),
                empatia (&ldquo;I&rsquo;m sorry to hear that&rdquo;), conselho (&ldquo;You should rest&rdquo;) e
                consulta (&ldquo;a doctor&rsquo;s appointment&rdquo;).
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Get well soon</strong>&rdquo; é a expressão padrão para desejar
                melhoras. Também se usa em cartões e mensagens.
            </Observation>

            <LessonSection id="avisando" title="Avisando que você está doente" icon={MessagesSquare}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I can’t come to work today. I’m sick.", "Eu não posso ir ao trabalho hoje. Estou doente."],
                        ["I have a doctor’s appointment.", "Eu tenho uma consulta médica."],
                        ["I need to rest today.", "Eu preciso descansar hoje."],
                        ["I’ll be back on Monday.", "Eu volto na segunda."],
                        ["Can I work from home today?", "Posso trabalhar de casa hoje?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntando" title="Perguntando e respondendo" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How are you feeling today?", "Como você está se sentindo hoje?"],
                        ["A bit better, thanks.", "Um pouco melhor, obrigado(a)."],
                        ["I still feel weak.", "Eu ainda me sinto fraco(a)."],
                        ["I feel much better now.", "Eu me sinto muito melhor agora."],
                        ["Can I get you anything?", "Posso trazer alguma coisa para você?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="desejando-melhoras" title="Desejando melhoras">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Get well soon!", "Melhoras!"],
                        ["I hope you feel better.", "Espero que você se sinta melhor."],
                        ["Take care.", "Se cuide."],
                        ["Bless you!", "Saúde! (quando alguém espirra)"],
                        ["Thank you. That’s kind of you.", "Obrigado(a). Que gentileza."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “ir ao trabalho” e “boa recuperação” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["I can’t go to the work.", "I can’t go to work.", "Em “go to work”, não usamos “the”."],
                    ["I feel badly.", "I feel bad.", "Depois de “feel”, use adjetivo: bad."],
                    ["Good recovery!", "Get well soon!", "Para desejar melhoras, a expressão natural é “Get well soon!”."],
                ]}
            />

            <CulturalNote>
                Em muitos locais de trabalho de países de língua inglesa, é comum avisar por telefone ou
                mensagem logo cedo que você não poderá ir. Algumas empresas pedem um atestado (
                <em>doctor&rsquo;s note</em>) depois de alguns dias. Quando alguém espirra, é comum dizer
                &ldquo;Bless you!&rdquo;, e a pessoa responde &ldquo;Thank you&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como avisar que você não pode ir ao trabalho hoje?",
                        answer: "I can’t come to work today. (ou “I can’t go to work today.”)",
                    },
                    {
                        prompt: "Corrija: “I can’t go to the work.”",
                        answer: "I can’t go to work.",
                    },
                    {
                        prompt: "Corrija: “I feel badly.”",
                        answer: "I feel bad.",
                    },
                    {
                        prompt: "Como desejar melhoras a um amigo doente?",
                        answer: "Get well soon! (ou “I hope you feel better.”)",
                    },
                    {
                        prompt: "O que dizer quando alguém espirra?",
                        answer: "Bless you!",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você avisa o chefe que está doente e ele reage com empatia.",
                        answer: "Resposta pessoal. Um exemplo: “I can’t come to work today. I have a fever.” / “I’m sorry to hear that. Get well soon.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}