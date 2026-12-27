import Link from "next/link";
import { ListChecks } from "lucide-react";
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
const SLUG = "introducing-yourself";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a se apresentar além do nome em inglês: dizer sua profissão, o que você estuda e do que gosta, com What do you do?, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Lia", text: "Hi! I'm Lia. I'm from Brazil, but I live in Toronto." },
    { speaker: "Sam", text: "Nice to meet you, Lia! I'm Sam. What do you do?" },
    { speaker: "Lia", text: "I'm a designer. I work in an office downtown. And you?" },
    { speaker: "Sam", text: "I'm a student. I study law." },
    { speaker: "Lia", text: "That's interesting! What do you like to do in your free time?" },
    { speaker: "Sam", text: "I like music and movies." },
];

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function IntroducingYourselfPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Vá além do nome: aprenda a dizer o que você faz e do que gosta, para dar à outra pessoa assunto para continuar a conversa."
            objectives={[
                "Dizer a sua profissão ou o que você estuda",
                "Falar de um hobby em uma frase simples",
                "Usar a pergunta “What do you do?” corretamente",
                "Montar uma apresentação com um pouco mais de detalhes",
            ]}
            takeaways={[
                "Depois do nome e da origem, acrescente um detalhe: o que você faz e do que gosta.",
                "Com profissões, use o artigo a ou an: “I’m a teacher”, “I’m an engineer”.",
                "“What do you do?” pergunta a profissão. Para dizer a profissão, use “as”: “I work as a designer”.",
                "“I like…” e “I like to…” servem para falar de hobbies.",
            ]}
            related={[
                {
                    label: "Your Name and Basic Information",
                    href: `${PREV_TOPIC}/basic-information`,
                    description: "Revise nome, origem, onde você mora e idade.",
                },
                {
                    label: "Welcome to Your First English Introduction",
                    href: `${PREV_TOPIC}/welcome`,
                    description: "A apresentação básica em três frases.",
                },
            ]}
        >
            <IntroCard title="Vá além do nome">
                <p>
                    Na aula{" "}
                    <Link href={`${PREV_TOPIC}/welcome`} className={linkClass}>
                        Welcome to Your First English Introduction
                    </Link>
                    , você aprendeu a dizer o nome e a origem. Agora vamos um passo adiante: acrescentar
                    um ou dois detalhes sobre você, como o que você faz e do que gosta.
                </p>
                <p>
                    Esses detalhes dão à outra pessoa um assunto para continuar a conversa, e deixam a
                    sua apresentação mais interessante.
                </p>
            </IntroCard>

            <StorySection>
                Você está em uma festa e já disse o seu nome. A outra pessoa sorri e espera. Se você
                acrescenta um detalhe, como a sua profissão ou um hobby, ela tem por onde continuar:
                &ldquo;Ah, você é designer? Que legal!&rdquo;.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hi! I’m Lia. I’m from Brazil, but I live in Toronto.", "Oi! Eu sou a Lia. Eu sou do Brasil, mas moro em Toronto."],
                    ["Nice to meet you, Lia! I’m Sam. What do you do?", "Prazer, Lia! Eu sou o Sam. O que você faz (qual é a sua profissão)?"],
                    ["I’m a designer. I work in an office downtown. And you?", "Eu sou designer. Eu trabalho em um escritório no centro. E você?"],
                    ["I’m a student. I study law.", "Eu sou estudante. Eu estudo Direito."],
                    ["That’s interesting! What do you like to do in your free time?", "Que interessante! O que você gosta de fazer no seu tempo livre?"],
                    ["I like music and movies.", "Eu gosto de música e filmes."],
                ]}
            >
                Repare que Lia diz a origem e onde mora, depois fala da profissão. Sam faz a mesma
                coisa e ainda pergunta pelo tempo livre. Cada resposta traz um novo detalhe.
            </DialogueSection>

            <Observation>
                💡 Você não precisa contar tudo de uma vez. Um ou dois detalhes já deixam a conversa
                muito mais rica.
            </Observation>

            <LessonSection id="o-que-voce-faz" title="O que você faz" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’m a teacher.", "Eu sou professor(a)."],
                        ["I’m an engineer.", "Eu sou engenheiro(a)."],
                        ["I work in a hospital.", "Eu trabalho em um hospital."],
                        ["I work as a designer.", "Eu trabalho como designer."],
                        ["I’m a student.", "Eu sou estudante."],
                        ["I study English.", "Eu estudo inglês."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Use <strong>an</strong> antes de som de vogal (an engineer) e <strong>a</strong> nos
                    demais casos (a teacher).
                </p>
            </LessonSection>

            <LessonSection id="do-que-voce-gosta" title="Do que você gosta">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I like music.", "Eu gosto de música."],
                        ["I like movies.", "Eu gosto de filmes."],
                        ["I like to travel.", "Eu gosto de viajar."],
                        ["I like to cook.", "Eu gosto de cozinhar."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="what-do-you-do" title="&ldquo;What do you do?&rdquo; não é &ldquo;What are you doing?&rdquo;">
                <p className="text-gray-700 leading-relaxed mb-4">
                    As duas perguntas parecem iguais, mas têm significados diferentes:
                </p>

                <LessonTable
                    headers={["Pergunta", "O que pergunta", "Resposta possível"]}
                    rows={[
                        ["What do you do?", "Qual é a sua profissão ou o que você faz da vida", "I’m a teacher."],
                        ["What are you doing?", "O que você está fazendo neste momento", "I’m reading a book."],
                    ]}
                />

                <p className="mt-4 mb-2 text-gray-700">Modelo para completar:</p>
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Hi! I’m ______. I’m from ______. I’m a ______. I like ______.
                </p>
            </LessonSection>

            <MindTheGap
                intro="Em português, dizemos apenas “sou professor”. Em inglês, o artigo faz parte da frase. Veja erros comuns:"
                rows={[
                    ["I am teacher.", "I am a teacher.", "Com profissões, o inglês usa o artigo a ou an."],
                    ["I work like a designer.", "I work as a designer.", "Para dizer a profissão, use “as”. “Like” significa “parecido com”."],
                    ["What are you doing? (para perguntar a profissão)", "What do you do?", "“What are you doing?” pergunta o que a pessoa faz neste momento."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, perguntar &ldquo;What do you do?&rdquo; é comum ao
                conhecer alguém, principalmente em eventos de trabalho. Se preferir não falar do
                trabalho, você pode mudar o assunto e falar de hobbies.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Complete: I am ____ engineer.",
                        answer: "an. “I am an engineer.” (antes de som de vogal, usamos an)",
                    },
                    {
                        prompt: "Corrija: “I am teacher.”",
                        answer: "I am a teacher.",
                    },
                    {
                        prompt: "Corrija: “I work like a nurse.”",
                        answer: "I work as a nurse.",
                    },
                    {
                        prompt: "Qual pergunta você usa para saber a profissão de alguém?",
                        answer: "What do you do?",
                    },
                    {
                        prompt: "Escreva uma frase dizendo de que você gosta.",
                        answer: "Resposta pessoal. Por exemplo: “I like music.” ou “I like to travel.”",
                    },
                    {
                        prompt: "Monte uma apresentação com quatro frases: nome, origem, profissão (ou estudo) e um hobby.",
                        answer: "Resposta pessoal. Um exemplo: “Hi! I’m Marina. I’m from Brazil. I’m a student. I like movies.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}