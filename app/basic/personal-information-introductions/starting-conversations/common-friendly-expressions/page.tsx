import { CalendarHeart, ListChecks } from "lucide-react";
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
const SLUG = "common-friendly-expressions";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda expressões amigáveis em inglês para encerrar conversas, manter contato e convidar alguém: Let’s keep in touch, Would you like to grab a coffee? e mais.",
});

const dialogue = [
    { speaker: "Tara", text: "It was great talking to you, Leo!" },
    { speaker: "Leo", text: "You too! Let's keep in touch." },
    { speaker: "Tara", text: "Sure! Would you like to grab a coffee sometime?" },
    { speaker: "Leo", text: "I'd love to! Here's my number." },
    { speaker: "Tara", text: "Great. See you soon!" },
    { speaker: "Leo", text: "See you! Take care." },
];

export default function CommonFriendlyExpressionsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="starting-conversations"
            intro="Aprenda expressões que ajudam a encerrar uma conversa com simpatia, manter contato e transformar um bom papo em amizade."
            objectives={[
                "Encerrar uma conversa de forma amigável",
                "Propor manter contato e fazer um convite",
                "Aceitar ou recusar um convite com educação",
                "Evitar erros comuns em despedidas e convites",
            ]}
            takeaways={[
                "Antes de se despedir, diga algo amigável: “It was nice talking to you.”",
                "Use “I have to go now” para dizer que precisa ir, e “Let’s keep in touch” para manter contato.",
                "Para convidar: “Would you like to grab a coffee?”. Para aceitar: “Sounds good!” ou “I’d love to!”.",
                "“Let’s hang out sometime” pode ser só simpatia. Para marcar de verdade, combine dia e hora.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please, thank you e sorry para recusar um convite com educação.",
                },
                {
                    label: "Breaking the Ice",
                    href: `${HUB}/breaking-the-ice`,
                    description: "Volte ao começo: como puxar assunto com alguém.",
                },
            ]}
        >
            <IntroCard title="Da conversa à amizade">
                <p>
                    Uma boa conversa não termina com um simples &ldquo;bye&rdquo;. Algumas frases
                    amigáveis ajudam a deixar uma boa impressão e abrem espaço para um novo encontro.
                </p>
                <p>
                    Nesta lição, você vai aprender expressões para encerrar uma conversa, manter contato
                    e fazer ou responder a um convite.
                </p>
            </IntroCard>

            <StorySection>
                A conversa foi boa, e está na hora de ir embora. Em vez de apenas dizer &ldquo;bye&rdquo;,
                Tara usa expressões amigáveis: elogia a conversa, propõe manter contato e faz um
                convite.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["It was great talking to you, Leo!", "Foi ótimo conversar com você, Leo!"],
                    ["You too! Let’s keep in touch.", "Igualmente! Vamos manter contato."],
                    ["Sure! Would you like to grab a coffee sometime?", "Claro! Você gostaria de tomar um café qualquer dia?"],
                    ["I’d love to! Here’s my number.", "Eu adoraria! Aqui está o meu número."],
                    ["Great. See you soon!", "Ótimo. Até breve!"],
                    ["See you! Take care.", "Até! Se cuide."],
                ]}
            >
                Repare que a conversa segue uma ordem natural: elogio à conversa, proposta de manter
                contato, convite, resposta e despedida.
            </DialogueSection>

            <Observation>
                💡 Despedidas amigáveis em inglês costumam ser curtas. Você não precisa de frases longas:
                uma simpatia e uma despedida já bastam.
            </Observation>

            <LessonSection id="encerrando" title="Encerrando a conversa" icon={ListChecks}>
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["It was nice talking to you.", "Foi bom conversar com você."],
                        ["I have to go now.", "Eu preciso ir agora."],
                        ["See you later!", "Até mais!"],
                        ["Take care!", "Se cuide!"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="convites" title="Fazendo planos e convites" icon={CalendarHeart}>
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["Let’s keep in touch.", "Vamos manter contato."],
                        ["Would you like to grab a coffee?", "Você gostaria de tomar um café?"],
                        ["Let’s hang out sometime.", "Vamos sair qualquer dia."],
                        ["Here’s my number.", "Aqui está o meu número."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="respondendo" title="Respondendo a um convite">
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["Sounds good!", "Parece ótimo!"],
                        ["I’d love to!", "Eu adoraria!"],
                        ["Sorry, I can’t. Maybe next time?", "Desculpe, não posso. Quem sabe na próxima?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas frases em português não podem ser traduzidas palavra por palavra. Veja erros comuns:"
                rows={[
                    ["I go now.", "I have to go now.", "“I have to go” (ou “I need to go”) é a forma natural de dizer que precisa ir."],
                    ["Let’s keep contact.", "Let’s keep in touch.", "A expressão é “keep in touch”, e não “keep contact”."],
                    ["Bye. (e mais nada, depois de uma boa conversa)", "It was nice talking to you. See you later!", "Uma frase amigável antes de se despedir deixa uma boa impressão."],
                ]}
            />

            <CulturalNote>
                &ldquo;Hang out&rdquo; significa passar um tempo juntos de modo informal. Já &ldquo;go out
                with&rdquo; pode ter sentido de namoro, dependendo do contexto. Além disso, frases como
                &ldquo;Let’s hang out sometime&rdquo; podem ser só uma forma simpática de se despedir. Se
                quiser marcar de verdade, combine dia e hora.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu preciso ir agora” em inglês?",
                        answer: "I have to go now.",
                    },
                    {
                        prompt: "Corrija: “Let’s keep contact.”",
                        answer: "Let’s keep in touch.",
                    },
                    {
                        prompt: "Alguém diz “Would you like to grab a coffee?”. Aceite o convite.",
                        answer: "“I’d love to!” ou “Sounds good!”",
                    },
                    {
                        prompt: "Como se despedir de forma amigável depois de uma boa conversa?",
                        answer: "Por exemplo: “It was nice talking to you. Take care!”",
                    },
                    {
                        prompt: "Como recusar um convite com educação?",
                        answer: "Sorry, I can’t. Maybe next time?",
                    },
                    {
                        prompt: "Escreva um convite para tomar um café.",
                        answer: "Would you like to grab a coffee sometime?",
                    },
                ]}
            />
        </LessonLayout>
    );
}