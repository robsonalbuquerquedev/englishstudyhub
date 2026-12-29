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

const HUB = "/basic/family-transportation-daily-life/talking-about-your-family";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "asking-about-family";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a perguntar sobre a família de alguém em inglês: Do you have any brothers or sisters?, I’m an only child, How many…? e respostas, com exercícios.",
});

const dialogue = [
    { speaker: "Leo", text: "Do you have any brothers or sisters?" },
    { speaker: "Ana", text: "Yes, I have one brother and one sister. And you?" },
    { speaker: "Leo", text: "I'm an only child." },
    { speaker: "Ana", text: "Really? Are you close to your parents?" },
    { speaker: "Leo", text: "Yes, we are very close." },
    { speaker: "Ana", text: "That's nice." },
];

export default function AskingAboutFamilyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda a perguntar sobre a família de alguém com simpatia e a responder sobre a sua."
            objectives={[
                "Perguntar se alguém tem irmãos, filhos ou outros parentes",
                "Responder sobre o tamanho da sua família",
                "Dizer I’m an only child e I have no siblings",
                "Perguntar de forma respeitosa, sem pressionar a pessoa",
            ]}
            takeaways={[
                "Para perguntar sobre irmãos: “Do you have any brothers or sisters?”.",
                "Para o número: “How many brothers and sisters do you have?”.",
                "Respostas: “I have two brothers.”, “I’m an only child.” ou “I have no siblings.”",
                "Com plural, o substantivo muda: “one sister”, “two sisters”.",
            ]}
            related={[
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise as palavras de pergunta e as respostas curtas com do.",
                },
                {
                    label: "Your Name and Basic Information",
                    href: `${PREV_TOPIC}/basic-information`,
                    description: "Revise as perguntas pessoais mais básicas.",
                },
            ]}
        >
            <IntroCard title="Perguntando sobre a família">
                <p>
                    Falar da família é uma ótima forma de conhecer alguém. Perguntas como &ldquo;Você tem
                    irmãos?&rdquo; e &ldquo;Sua família é grande?&rdquo; aparecem em muitas conversas.
                </p>
                <p>
                    Nesta lição, você vai aprender a fazer essas perguntas e a responder de forma simples
                    e natural.
                </p>
            </IntroCard>

            <StorySection>
                Leo e Ana são colegas novos no trabalho e ainda se conhecem pouco. Para quebrar o gelo,
                Leo pergunta se ela tem irmãos. A resposta abre assunto para falar de famílias grandes e
                pequenas, e a conversa segue naturalmente.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Do you have any brothers or sisters?", "Você tem irmãos ou irmãs?"],
                    ["Yes, I have one brother and one sister. And you?", "Sim, eu tenho um irmão e uma irmã. E você?"],
                    ["I’m an only child.", "Eu sou filho único."],
                    ["Really? Are you close to your parents?", "Sério? Você é próximo dos seus pais?"],
                    ["Yes, we are very close.", "Sim, nós somos muito próximos."],
                    ["That’s nice.", "Que bom."],
                ]}
            >
                Repare na pergunta &ldquo;Do you have any brothers or sisters?&rdquo;: o &ldquo;any&rdquo;
                deixa a pergunta mais natural. Ana responde com números e devolve a pergunta com &ldquo;And
                you?&rdquo;.
            </DialogueSection>

            <Observation>
                💡 Em perguntas e frases negativas, usamos <strong>any</strong> em vez de &ldquo;some&rdquo;:
                &ldquo;Do you have <strong>any</strong> brothers?&rdquo;
            </Observation>

            <LessonSection id="perguntas" title="Perguntas sobre a família" icon={HelpCircle}>
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["Do you have any brothers or sisters?", "Você tem irmãos ou irmãs?"],
                        ["How many brothers and sisters do you have?", "Quantos irmãos e irmãs você tem?"],
                        ["Is your family big?", "A sua família é grande?"],
                        ["Where does your family live?", "Onde a sua família mora?"],
                        ["What’s your mother’s name?", "Qual é o nome da sua mãe?"],
                        ["Are you close to your family?", "Você é próximo da sua família?"],
                        ["Tell me about your family.", "Fale-me da sua família."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="respostas" title="Respostas possíveis" icon={ListChecks}>
                <LessonTable
                    headers={["Resposta", "Em português"]}
                    rows={[
                        ["I have two brothers and one sister.", "Eu tenho dois irmãos e uma irmã."],
                        ["I’m an only child.", "Eu sou filho(a) único(a)."],
                        ["I have no siblings.", "Eu não tenho irmãos."],
                        ["We’re a big family.", "Nós somos uma família grande."],
                        ["Yes, I do. / No, I don’t.", "Sim, tenho. / Não, não tenho."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="casamento-e-filhos" title="Casamento e filhos">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Are you married?", "Você é casado(a)?"],
                        ["Yes, I am. I have a husband / wife.", "Sim. Eu tenho marido / esposa."],
                        ["No, I’m single.", "Não, eu sou solteiro(a)."],
                        ["Do you have any children?", "Você tem filhos?"],
                        ["Yes, I have a son.", "Sim, eu tenho um filho."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “ter irmãos” e “filho único” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["How many brothers you have?", "How many brothers do you have?", "A pergunta com “how many” precisa do auxiliar: do you have."],
                    ["I am only child.", "I’m an only child.", "Falta o artigo an."],
                    ["I have 2 brothers and 1 sisters.", "I have two brothers and one sister.", "Com “one”, o substantivo fica no singular. Com números maiores, no plural."],
                    ["I have no brothers or sisters. I live alone with my mother.", "Tudo bem: a frase é correta.", "“I have no siblings” é uma forma curta e natural de dizer o mesmo."],
                ]}
            />

            <CulturalNote>
                Perguntas sobre a família são amigáveis, mas podem tocar em assuntos sensíveis, como
                casamento, filhos ou perdas. Se a pessoa responder de forma curta, não insista. Em conversas
                com quem você acabou de conhecer, perguntas sobre irmãos e sobre onde a família mora são
                as mais seguras.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “Você tem irmãos?” em inglês?",
                        answer: "Do you have any brothers or sisters?",
                    },
                    {
                        prompt: "Corrija: “How many brothers you have?”",
                        answer: "How many brothers do you have?",
                    },
                    {
                        prompt: "Corrija: “I am only child.”",
                        answer: "I’m an only child.",
                    },
                    {
                        prompt: "Corrija: “I have 2 brothers and 1 sisters.”",
                        answer: "I have two brothers and one sister.",
                    },
                    {
                        prompt: "Como dizer “Eu não tenho irmãos” em inglês?",
                        answer: "I have no siblings. (ou “I’m an only child.”)",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você pergunta sobre os irmãos de alguém e responde sobre os seus.",
                        answer: "Resposta pessoal. Um exemplo: “Do you have any brothers or sisters?” / “Yes, I have two sisters. And you?” / “I have one brother.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}