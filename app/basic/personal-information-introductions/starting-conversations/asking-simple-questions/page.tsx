import { HelpCircle, ListChecks } from "lucide-react";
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
const SLUG = "asking-simple-questions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a fazer perguntas simples em inglês: what, where, who, when, why e how, perguntas de sim ou não, respostas curtas e como pedir para repetir.",
});

const dialogue = [
    { speaker: "Nina", text: "Hi, I'm Nina. What's your name?" },
    { speaker: "Omar", text: "I'm Omar. Nice to meet you." },
    { speaker: "Nina", text: "Where are you from, Omar?" },
    { speaker: "Omar", text: "I'm from Egypt. And you?" },
    { speaker: "Nina", text: "I'm from Brazil. Do you like coffee?" },
    { speaker: "Omar", text: "Yes, I do. I love it!" },
];

export default function AskingSimpleQuestionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Perguntar é uma das melhores formas de manter uma conversa. Aprenda as perguntas mais simples e como responder."
            objectives={[
                "Conhecer as palavras de pergunta: what, where, who, when, why e how",
                "Fazer perguntas de sim ou não e responder de forma curta",
                "Pedir para a pessoa repetir ou falar mais devagar",
                "Evitar erros comuns ao formar perguntas",
            ]}
            takeaways={[
                "What, where, who, when, why e how abrem as perguntas mais comuns.",
                "Nas respostas curtas, repita o verbo: “Yes, I am”, “Yes, I do”, “No, I don’t”.",
                "Quando não entender, diga: “Sorry, can you repeat that, please?”.",
                "Perguntas simples mostram interesse e mantêm a conversa viva.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${PREV_TOPIC}/verb-to-be`,
                    description: "Revise as perguntas com am, is e are.",
                },
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Use please e sorry ao pedir que repitam.",
                },
            ]}
        >
            <IntroCard title="Perguntar mostra interesse">
                <p>
                    Todo mundo gosta de falar sobre si mesmo. Por isso, fazer perguntas simples é uma
                    das melhores formas de começar e manter uma conversa em inglês.
                </p>
                <p>
                    Nesta lição, você vai aprender as palavras de pergunta mais comuns e a responder
                    com respostas curtas e naturais.
                </p>
            </IntroCard>

            <StorySection>
                Em um café, duas pessoas se apresentam. Em poucos segundos, uma pergunta simples leva
                à outra: nome, origem, gostos. Cada resposta abre espaço para uma nova pergunta.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi, I’m Nina. What’s your name?", "Oi, eu sou a Nina. Qual é o seu nome?"],
                    ["I’m Omar. Nice to meet you.", "Eu sou o Omar. Prazer em conhecer você."],
                    ["Where are you from, Omar?", "De onde você é, Omar?"],
                    ["I’m from Egypt. And you?", "Eu sou do Egito. E você?"],
                    ["I’m from Brazil. Do you like coffee?", "Eu sou do Brasil. Você gosta de café?"],
                    ["Yes, I do. I love it!", "Sim, gosto. Eu adoro!"],
                ]}
            >
                Repare nas três perguntas de Nina: &ldquo;What&rsquo;s your name?&rdquo; (nome),
                &ldquo;Where are you from?&rdquo; (origem) e &ldquo;Do you like coffee?&rdquo; (gosto). A
                resposta de Omar a esta última é curta: &ldquo;Yes, I do.&rdquo;
            </DialogueSection>

            <Observation>
                💡 Em perguntas com <strong>do</strong>, como &ldquo;Do you like coffee?&rdquo;, você vai
                estudar a estrutura com mais detalhes ao longo dos módulos. Por enquanto, memorize
                como frases prontas.
            </Observation>

            <LessonSection id="palavras-de-pergunta" title="Palavras de pergunta" icon={ListChecks}>
                <LessonTable
                    headers={["Palavra", "Significado", "Exemplo", "Em português"]}
                    rows={[
                        ["What", "o quê / qual", "What’s your name?", "Qual é o seu nome?"],
                        ["Where", "onde", "Where do you live?", "Onde você mora?"],
                        ["Who", "quem", "Who is your teacher?", "Quem é o seu professor?"],
                        ["When", "quando", "When is the class?", "Quando é a aula?"],
                        ["Why", "por que", "Why do you study English?", "Por que você estuda inglês?"],
                        ["How", "como", "How are you?", "Como você está?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="sim-ou-nao" title="Perguntas de sim ou não" icon={HelpCircle}>
                <LessonTable
                    headers={["Pergunta", "Resposta curta (sim)", "Resposta curta (não)"]}
                    rows={[
                        ["Are you a student?", "Yes, I am.", "No, I’m not."],
                        ["Is this your book?", "Yes, it is.", "No, it isn’t."],
                        ["Do you like coffee?", "Yes, I do.", "No, I don’t."],
                        ["Do you speak English?", "Yes, I do.", "No, I don’t."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pedir-ajuda" title="Quando você não entender">
                <p className="text-gray-700 leading-relaxed mb-4">
                    É normal não entender tudo. Estas frases ajudam a continuar a conversa sem
                    constrangimento:
                </p>

                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Sorry, can you repeat that, please?", "Desculpe, você pode repetir, por favor?"],
                        ["Could you speak more slowly, please?", "Você poderia falar mais devagar, por favor?"],
                        ["What does “downtown” mean?", "O que significa “downtown”?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, a pergunta quase não muda a ordem das palavras. Em inglês, há estruturas próprias. Veja erros comuns:"
                rows={[
                    ["What your name?", "What’s your name?", "Faltou o verbo to be: what is → what’s."],
                    ["Where you live?", "Where do you live?", "Quando o verbo não é to be (como live), a pergunta usa do."],
                    ["Yes, I like.", "Yes, I do.", "Nas respostas curtas, repita o verbo auxiliar: Yes, I do."],
                ]}
            />

            <CulturalNote>
                Ao conhecer alguém, evite perguntas muito pessoais, como salário, idade ou peso. No
                começo, prefira assuntos leves: nome, origem, trabalho ou estudo e gostos.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: ____ is your name?",
                        answer: "What. “What is your name?” ou “What’s your name?”",
                    },
                    {
                        prompt: "Corrija: “Where you live?”",
                        answer: "Where do you live?",
                    },
                    {
                        prompt: "Responda “sim” a: “Do you like coffee?”",
                        answer: "Yes, I do.",
                    },
                    {
                        prompt: "Qual palavra de pergunta significa “por que”?",
                        answer: "Why.",
                    },
                    {
                        prompt: "Como pedir que alguém repita o que disse?",
                        answer: "Sorry, can you repeat that, please?",
                    },
                    {
                        prompt: "Escreva três perguntas para fazer a alguém que você acabou de conhecer.",
                        answer: "Resposta pessoal. Por exemplo: “What’s your name?”, “Where are you from?” e “Do you like music?”.",
                    },
                ]}
            />
        </LessonLayout>
    );
}