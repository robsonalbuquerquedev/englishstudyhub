import { Handshake, ListChecks } from "lucide-react";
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
const SLUG = "introducing-relatives";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a apresentar parentes em inglês: This is my…, Meet my…, I’d like you to meet… e como responder, com diálogo, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Julia", text: "Mark, this is my brother, Pedro." },
    { speaker: "Mark", text: "Nice to meet you, Pedro." },
    { speaker: "Pedro", text: "Nice to meet you too, Mark." },
    { speaker: "Julia", text: "Mark is my classmate. We study together." },
    { speaker: "Pedro", text: "Oh, nice! Julia always talks about you." },
];

export default function IntroducingRelativesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="talking-about-your-family"
            intro="Aprenda a apresentar um parente a um amigo, em situações informais e um pouco mais formais."
            objectives={[
                "Apresentar um parente com This is my… e Meet my…",
                "Usar frases um pouco mais formais, como “I’d like you to meet…”",
                "Responder a uma apresentação com educação",
                "Acrescentar uma informação simples sobre a pessoa apresentada",
            ]}
            takeaways={[
                "Para apresentar: “This is my brother, Pedro.” ou “Meet my brother, Pedro.”",
                "Para mais de uma pessoa: “These are my parents.”",
                "Uma forma mais formal: “I’d like you to meet my mother.”",
                "Responda com “Nice to meet you.” e acrescente algo simples sobre a pessoa.",
            ]}
            related={[
                {
                    label: "Greetings and First Impressions",
                    href: `${SC}/greetings-and-first-impressions`,
                    description: "Revise Nice to meet you e as variações formais.",
                },
                {
                    label: "Welcome to Your First English Introduction",
                    href: `${PREV_TOPIC}/welcome`,
                    description: "Revise como se apresentar em três frases.",
                },
            ]}
        >
            <IntroCard title="Apresentando alguém da família">
                <p>
                    Em algum momento, você vai querer apresentar um irmão, a sua mãe ou o seu marido a um
                    amigo. Em inglês, essa apresentação é simples e segue um padrão fácil de repetir.
                </p>
                <p>
                    Nesta lição, você vai aprender a apresentar os seus parentes e a responder quando
                    alguém apresentar os dele.
                </p>
            </IntroCard>

            <StorySection>
                Julia encontra um amigo da faculdade e o irmão dela aparece no mesmo lugar. Em vez de os
                dois ficarem sem jeito, ela faz uma apresentação rápida e simpática: diz quem é cada um e
                como se conhecem. Em instantes, os três estão conversando.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Mark, this is my brother, Pedro.", "Mark, este é o meu irmão, Pedro."],
                    ["Nice to meet you, Pedro.", "Prazer em conhecer você, Pedro."],
                    ["Nice to meet you too, Mark.", "Prazer em conhecer você também, Mark."],
                    ["Mark is my classmate. We study together.", "O Mark é meu colega de classe. Nós estudamos juntos."],
                    ["Oh, nice! Julia always talks about you.", "Ah, que legal! A Julia sempre fala de você."],
                ]}
            >
                Repare no padrão: Julia diz o nome de quem está apresentando e o parentesco (&ldquo;this is
                my brother, Pedro&rdquo;). Depois, acrescenta uma informação sobre Mark, para a conversa
                ter assunto.
            </DialogueSection>

            <Observation>
                💡 Depois de apresentar alguém, acrescente uma informação simples: de onde conhece a
                pessoa, o que ela faz ou algo em comum. Isso ajuda a conversa a fluir.
            </Observation>

            <LessonSection id="apresentando" title="Como apresentar um parente" icon={Handshake}>
                <LessonTable
                    headers={["Frase", "Em português", "Tom"]}
                    rows={[
                        ["This is my sister, Ana.", "Esta é a minha irmã, Ana.", "Neutro, o mais comum"],
                        ["Meet my brother, Paulo.", "Conheça o meu irmão, Paulo.", "Informal"],
                        ["I’d like you to meet my parents.", "Gostaria que você conhecesse os meus pais.", "Um pouco mais formal"],
                        ["Let me introduce you to my mother.", "Deixe-me apresentar você à minha mãe.", "Mais formal"],
                        ["These are my cousins.", "Estes são os meus primos.", "Para mais de uma pessoa"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="explicando-o-parentesco" title="Explicando o parentesco" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["He’s my brother.", "Ele é o meu irmão."],
                        ["She’s my mother’s sister.", "Ela é a irmã da minha mãe."],
                        ["He’s my cousin. His father is my uncle.", "Ele é o meu primo. O pai dele é o meu tio."],
                        ["She’s my husband’s mother.", "Ela é a mãe do meu marido."],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    O <strong>’s</strong> em &ldquo;my mother’s sister&rdquo; indica posse: a irmã da minha
                    mãe.
                </p>
            </LessonSection>

            <LessonSection id="respondendo" title="Respondendo a uma apresentação">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Nice to meet you.", "Prazer em conhecer você."],
                        ["Nice to meet you too.", "Prazer em conhecer você também."],
                        ["It’s a pleasure to meet you.", "É um prazer conhecê-lo(a)."],
                        ["I’ve heard a lot about you.", "Eu ouvi falar muito de você."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “apresentar” e “meu pai” funcionam de forma um pouco diferente. Veja erros comuns:"
                rows={[
                    ["He is my brother Pedro.", "This is my brother, Pedro.", "Para apresentar alguém, o padrão é “This is…”, e não “He is…”."],
                    ["She is the sister of my mother.", "She is my mother’s sister.", "Em inglês, o “’s” é a forma natural de mostrar posse com pessoas."],
                    ["I present you my father.", "I’d like you to meet my father.", "“Present” não é “apresentar uma pessoa”. Use “introduce” ou “meet”."],
                ]}
            />

            <CulturalNote>
                Em encontros informais em países de língua inglesa, é comum apresentar os parentes de forma
                rápida e descontraída, muitas vezes só com o primeiro nome. Em situações mais formais,
                prefira &ldquo;I’d like you to meet…&rdquo;. A resposta padrão é sempre &ldquo;Nice to meet
                you&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como apresentar a sua irmã Ana a um amigo?",
                        answer: "This is my sister, Ana.",
                    },
                    {
                        prompt: "Qual é uma forma um pouco mais formal de apresentar os seus pais?",
                        answer: "I’d like you to meet my parents.",
                    },
                    {
                        prompt: "Corrija: “I present you my father.”",
                        answer: "I’d like you to meet my father. (ou “This is my father.”)",
                    },
                    {
                        prompt: "Como dizer “Ela é a irmã da minha mãe” em inglês?",
                        answer: "She is my mother’s sister. (ou “She’s my aunt.”)",
                    },
                    {
                        prompt: "O que responder quando alguém apresenta o irmão dele a você?",
                        answer: "Nice to meet you.",
                    },
                    {
                        prompt: "Escreva uma apresentação de um parente seu a um amigo, com uma informação extra.",
                        answer: "Resposta pessoal. Um exemplo: “Ana, this is my cousin, Rui. He’s a student.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}