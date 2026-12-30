import { ListChecks, Sparkles } from "lucide-react";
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
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "household-chores";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário das tarefas domésticas em inglês: do the dishes, do the laundry, take out the trash, make the bed, e a diferença entre do e make.",
});

const dialogue = [
    { speaker: "Mom", text: "Lucas, can you help me with the chores?" },
    { speaker: "Lucas", text: "Sure. What do I need to do?" },
    { speaker: "Mom", text: "Please wash the dishes and take out the trash." },
    { speaker: "Lucas", text: "OK. Should I make my bed too?" },
    { speaker: "Mom", text: "Yes, please. I do the laundry on Saturdays." },
    { speaker: "Lucas", text: "Great. I clean my room on Saturdays too." },
];

export default function HouseholdChoresPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda o vocabulário das tarefas de casa, os verbos certos para cada uma e como pedir ajuda."
            objectives={[
                "Conhecer as tarefas domésticas mais comuns em inglês",
                "Usar os verbos do e make corretamente",
                "Pedir e oferecer ajuda com as tarefas",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "As tarefas mais comuns: do the dishes, do the laundry, clean the house e take out the trash.",
                "Use “do” com tarefas (do the laundry) e “make” com a cama e refeições (make the bed).",
                "Para pedir ajuda: “Can you help me with the chores?”.",
                "Lixo: trash ou garbage (EUA) e rubbish (Reino Unido).",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please e thank you ao pedir ajuda em casa.",
                },
                {
                    label: "Daily Habits with the Present Simple",
                    href: `${HUB}/daily-habits`,
                    description: "Use o Present Simple para falar das tarefas que você faz.",
                },
            ]}
        >
            <IntroCard title="As tarefas de casa">
                <p>
                    Lavar a louça, tirar o lixo, arrumar a cama: as tarefas domésticas fazem parte da rotina
                    de todo mundo. Em inglês, cada uma tem o seu verbo, e a escolha entre <em>do</em> e{" "}
                    <em>make</em> costuma confundir.
                </p>
                <p>
                    Nesta lição, você vai aprender as tarefas mais comuns, os verbos certos e como pedir
                    ajuda.
                </p>
            </IntroCard>

            <StorySection>
                Em uma tarde de sábado, a mãe de Lucas pede ajuda com a limpeza da casa. Ela diz o que
                precisa ser feito e ele pergunta o que fazer. Com poucas frases curtas, os dois dividem as
                tarefas.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Lucas, can you help me with the chores?", "Lucas, você pode me ajudar com as tarefas?"],
                    ["Sure. What do I need to do?", "Claro. O que eu preciso fazer?"],
                    ["Please wash the dishes and take out the trash.", "Por favor, lave a louça e tire o lixo."],
                    ["OK. Should I make my bed too?", "Certo. Eu devo arrumar a minha cama também?"],
                    ["Yes, please. I do the laundry on Saturdays.", "Sim, por favor. Eu lavo a roupa aos sábados."],
                    ["Great. I clean my room on Saturdays too.", "Ótimo. Eu limpo o meu quarto aos sábados também."],
                ]}
            >
                Repare nos verbos de cada tarefa: <strong>wash</strong> the dishes, <strong>take out</strong>{" "}
                the trash, <strong>make</strong> the bed e <strong>do</strong> the laundry.
            </DialogueSection>

            <Observation>
                💡 <strong>Chores</strong> são as tarefas domésticas. <strong>Housework</strong> é a palavra
                geral para o trabalho da casa.
            </Observation>

            <LessonSection id="tarefas" title="Tarefas domésticas" icon={Sparkles}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["wash / do the dishes", "lavar a louça"],
                        ["do the laundry", "lavar a roupa"],
                        ["iron clothes", "passar roupa"],
                        ["clean the house", "limpar a casa"],
                        ["sweep the floor", "varrer o chão"],
                        ["mop the floor", "passar pano no chão"],
                        ["vacuum the carpet", "passar aspirador no tapete"],
                        ["take out the trash", "tirar o lixo"],
                        ["make the bed", "arrumar a cama"],
                        ["cook dinner", "cozinhar o jantar"],
                        ["water the plants", "regar as plantas"],
                        ["feed the dog", "dar comida ao cachorro"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="do-make" title="Do ou make?" icon={ListChecks}>
                <LessonTable
                    headers={["Verbo", "Usado com", "Exemplos"]}
                    rows={[
                        ["do", "tarefas e trabalhos", "do the dishes, do the laundry, do the housework"],
                        ["make", "criar ou preparar algo", "make the bed, make breakfast, make dinner"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pedindo-ajuda" title="Pedindo e oferecendo ajuda">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Can you help me with the chores?", "Você pode me ajudar com as tarefas?"],
                        ["Can you take out the trash, please?", "Você pode tirar o lixo, por favor?"],
                        ["Can I help you?", "Posso ajudar você?"],
                        ["Sure, no problem.", "Claro, sem problema."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, usamos “fazer” para quase tudo. Em inglês, cada tarefa tem o seu verbo. Veja erros comuns:"
                rows={[
                    ["I do my bed every morning.", "I make my bed every morning.", "Com a cama, usamos “make”: make the bed."],
                    ["I make the laundry.", "I do the laundry.", "Com a roupa, usamos “do”: do the laundry."],
                    ["I clean the dishes.", "I wash the dishes. (ou “I do the dishes.”)", "Para a louça, o mais natural é “wash” ou “do”."],
                ]}
            />

            <CulturalNote>
                O lixo tem nomes diferentes: <strong>trash</strong> ou <strong>garbage</strong> nos
                Estados Unidos e <strong>rubbish</strong> no Reino Unido. Em muitas casas, as tarefas são
                divididas entre os moradores, e é comum falar em &ldquo;chores&rdquo; com os filhos pequenos,
                como parte da rotina.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “lavar a louça” em inglês?",
                        answer: "Wash the dishes (ou do the dishes).",
                    },
                    {
                        prompt: "Corrija: “I do my bed every morning.”",
                        answer: "I make my bed every morning.",
                    },
                    {
                        prompt: "Corrija: “I make the laundry.”",
                        answer: "I do the laundry.",
                    },
                    {
                        prompt: "Como pedir educadamente a alguém que tire o lixo?",
                        answer: "Can you take out the trash, please?",
                    },
                    {
                        prompt: "Qual palavra significa “tarefas domésticas”?",
                        answer: "Chores (ou housework).",
                    },
                    {
                        prompt: "Escreva três tarefas que você faz em casa, usando o Present Simple.",
                        answer: "Resposta pessoal. Um exemplo: “I wash the dishes. I make my bed. I take out the trash on Mondays.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}