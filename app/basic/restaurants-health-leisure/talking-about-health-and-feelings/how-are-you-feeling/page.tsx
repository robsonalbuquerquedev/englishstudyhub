import { ListChecks, Smile } from "lucide-react";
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
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const SLUG = "how-are-you-feeling";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de sentimentos em inglês: happy, sad, nervous, stressed, What’s wrong?, I’m sorry to hear that e a diferença entre bored e boring, com exercícios.",
});

const dialogue = [
    { speaker: "Bia", text: "Hey, you look sad. What's wrong?" },
    { speaker: "Leo", text: "I'm a little stressed. I have an exam tomorrow." },
    { speaker: "Bia", text: "I'm sorry to hear that. Are you nervous?" },
    { speaker: "Leo", text: "Very nervous. But I want to stay calm." },
    { speaker: "Bia", text: "You study every day. You're ready!" },
    { speaker: "Leo", text: "Thanks, Bia. I feel better now." },
];

export default function HowAreYouFeelingPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda a dizer como você se sente e a perguntar e reagir ao que os outros sentem."
            objectives={[
                "Conhecer adjetivos de sentimentos: happy, sad, nervous, stressed",
                "Perguntar How are you feeling? e What’s wrong?",
                "Mostrar empatia: I’m sorry to hear that",
                "Diferenciar adjetivos -ed e -ing: bored × boring",
            ]}
            takeaways={[
                "Para sentimentos: “I feel happy.” ou “I’m happy.”",
                "Para perguntar: “How are you feeling?” e “What’s wrong?”",
                "Para mostrar empatia: “I’m sorry to hear that.”",
                "“Bored” descreve a pessoa (I’m bored). “Boring” descreve a coisa (It’s boring).",
            ]}
            related={[
                {
                    label: "Meals of the Day",
                    href: `${FAG}/meals-of-the-day`,
                    description: "Revise “I’m hungry” e “I’m full”, outras formas de dizer como você está.",
                },
                {
                    label: "Keeping the Conversation Going",
                    href: `${SC}/keeping-the-conversation-going`,
                    description: "Aprenda reações como Really? e That’s great! para mostrar interesse.",
                },
            ]}
        >
            <IntroCard title="Como você está se sentindo?">
                <p>
                    Falar de sentimentos é uma parte importante da saúde e das conversas entre amigos.
                    &ldquo;How are you?&rdquo; muitas vezes recebe uma resposta automática, mas, com as
                    palavras certas, você consegue dizer o que realmente sente.
                </p>
                <p>
                    Nesta lição, você vai aprender adjetivos de sentimentos e como perguntar e reagir ao que
                    alguém sente.
                </p>
            </IntroCard>

            <StorySection>
                Bia percebe que o amigo está diferente e pergunta o que houve. Leo conta que está
                estressado por causa de uma prova e nervoso. Bia reage com empatia e incentiva. No fim, ele
                diz que se sente melhor: uma conversa simples fez diferença.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Hey, you look sad. What’s wrong?", "Ei, você parece triste. O que houve?"],
                    ["I’m a little stressed. I have an exam tomorrow.", "Estou um pouco estressado. Tenho uma prova amanhã."],
                    ["I’m sorry to hear that. Are you nervous?", "Sinto muito ouvir isso. Você está nervoso?"],
                    ["Very nervous. But I want to stay calm.", "Muito nervoso. Mas eu quero ficar calmo."],
                    ["You study every day. You’re ready!", "Você estuda todos os dias. Você está pronto!"],
                    ["Thanks, Bia. I feel better now.", "Obrigado, Bia. Eu me sinto melhor agora."],
                ]}
            >
                Repare em &ldquo;<strong>What&rsquo;s wrong?</strong>&rdquo; (o que houve?), em &ldquo;
                <strong>I&rsquo;m sorry to hear that</strong>&rdquo; (sinto muito ouvir isso) e em &ldquo;
                <strong>a little</strong> stressed&rdquo; (um pouco estressado).
            </DialogueSection>

            <Observation>
                💡 Para dizer a intensidade, use <strong>a little</strong> (um pouco),{" "}
                <strong>very</strong> ou <strong>really</strong> (muito) e <strong>so</strong> (tão).
            </Observation>

            <LessonSection id="sentimentos" title="Sentimentos" icon={Smile}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["happy / sad", "feliz / triste"],
                        ["angry", "bravo(a), com raiva"],
                        ["nervous / worried", "nervoso(a) / preocupado(a)"],
                        ["excited", "animado(a), empolgado(a)"],
                        ["stressed", "estressado(a)"],
                        ["tired / sleepy", "cansado(a) / com sono"],
                        ["bored", "entediado(a)"],
                        ["proud / surprised", "orgulhoso(a) / surpreso(a)"],
                        ["relaxed / calm", "relaxado(a) / calmo(a)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntar e responder" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["How are you feeling?", "Como você está se sentindo?"],
                        ["What’s wrong? / What’s the matter?", "O que houve?"],
                        ["Are you OK?", "Você está bem?"],
                        ["I’m fine, thanks.", "Estou bem, obrigado(a)."],
                        ["I’m not feeling well.", "Não estou me sentindo bem."],
                        ["I feel much better.", "Eu me sinto muito melhor."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="empatia" title="Mostrando empatia">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’m sorry to hear that.", "Sinto muito ouvir isso."],
                        ["That sounds hard.", "Parece difícil."],
                        ["I hope you feel better.", "Espero que você se sinta melhor."],
                        ["I’m here if you need anything.", "Estou aqui se você precisar de algo."],
                        ["Take care.", "Se cuide."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="ed-ing" title="Bored ou boring?">
                <LessonTable
                    headers={["Descreve a pessoa (-ed)", "Descreve a coisa (-ing)"]}
                    rows={[
                        ["I’m bored.", "The movie is boring."],
                        ["I’m excited.", "The game is exciting."],
                        ["I’m tired.", "The job is tiring."],
                        ["I’m surprised.", "The news is surprising."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “estou com sono” e “me sinto” funcionam de forma diferente. Veja erros comuns:"
                rows={[
                    ["I am boring.", "I am bored.", "“Boring” descreve o que entedia. “Bored” descreve quem está entediado."],
                    ["I’m with sleep.", "I’m sleepy.", "“Estar com sono” é “be sleepy” ou “be tired”."],
                    ["I feel me sad.", "I feel sad.", "O verbo “feel” não leva pronome reflexivo: I feel sad."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, &ldquo;How are you?&rdquo; muitas vezes é só um cumprimento, e a
                resposta é curta (&ldquo;Good, thanks&rdquo;). Mas, entre amigos, é comum falar de
                sentimentos com mais abertura. Se você ou alguém próximo se sentir mal por muito tempo, vale
                conversar com um profissional de saúde.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “O que houve?” a um amigo?",
                        answer: "What’s wrong? (ou “What’s the matter?”)",
                    },
                    {
                        prompt: "O que dizer quando alguém conta uma notícia ruim, para mostrar empatia?",
                        answer: "I’m sorry to hear that.",
                    },
                    {
                        prompt: "Corrija: “I am boring.” (para dizer que você está entediado)",
                        answer: "I am bored.",
                    },
                    {
                        prompt: "Corrija: “I’m with sleep.”",
                        answer: "I’m sleepy. (ou “I’m tired.”)",
                    },
                    {
                        prompt: "Corrija: “I feel me sad.”",
                        answer: "I feel sad.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que alguém diz que está estressado e você reage com empatia.",
                        answer: "Resposta pessoal. Um exemplo: “I’m really stressed.” / “I’m sorry to hear that. What’s wrong?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}