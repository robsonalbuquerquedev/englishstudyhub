import { ListChecks, Users } from "lucide-react";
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
const SLUG = "sharing-tasks";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a dividir tarefas em casa em inglês: Can you…?, It’s your turn, take turns, split the rent e como concordar ou recusar, com diálogo e exercícios.",
});

const dialogue = [
    { speaker: "Kai", text: "Let's make a chore schedule." },
    { speaker: "Dina", text: "Good idea. I do the dishes on Mondays and Tuesdays." },
    { speaker: "Kai", text: "OK. I take out the trash and clean the bathroom." },
    { speaker: "Dina", text: "Who cooks on weekends?" },
    { speaker: "Kai", text: "We take turns." },
    { speaker: "Dina", text: "Perfect. It's your turn this Saturday!" },
];

export default function SharingTasksPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda a combinar quem faz o quê em casa, a pedir ajuda e a concordar ou recusar com educação."
            objectives={[
                "Combinar a divisão das tarefas com a família ou com colegas de casa",
                "Fazer pedidos e ofertas de ajuda",
                "Concordar ou recusar com educação",
                "Falar de contas e aluguel compartilhados",
            ]}
            takeaways={[
                "Para combinar: “Let’s make a chore schedule.” e “We take turns.”",
                "Para pedir: “Can you take out the trash, please?”. Para oferecer: “Can I help you?”.",
                "“It’s your turn” significa “é a sua vez”.",
                "Colega de casa: roommate (EUA) e flatmate (Reino Unido).",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please, thank you e sorry em pedidos entre moradores.",
                },
                {
                    label: "Household Chores",
                    href: `${HUB}/household-chores`,
                    description: "Revise o vocabulário das tarefas e a diferença entre do e make.",
                },
            ]}
        >
            <IntroCard title="Dividindo as tarefas">
                <p>
                    Quando várias pessoas moram juntas, família ou colegas, é preciso combinar quem faz o
                    quê. Isso exige falar de tarefas, pedir ajuda e concordar com educação.
                </p>
                <p>
                    Nesta lição, você vai aprender as frases mais úteis para dividir tarefas sem
                    desentendimentos.
                </p>
            </IntroCard>

            <StorySection>
                Kai e Dina dividem um apartamento e decidem organizar a limpeza. Em vez de discutir, eles
                combinam um cronograma: cada um escolhe tarefas, e as de fim de semana se alternam. Tudo
                fica claro em poucas frases.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Let’s make a chore schedule.", "Vamos fazer um cronograma de tarefas."],
                    ["Good idea. I do the dishes on Mondays and Tuesdays.", "Boa ideia. Eu lavo a louça às segundas e terças."],
                    ["OK. I take out the trash and clean the bathroom.", "Certo. Eu tiro o lixo e limpo o banheiro."],
                    ["Who cooks on weekends?", "Quem cozinha nos fins de semana?"],
                    ["We take turns.", "Nós nos revezamos."],
                    ["Perfect. It’s your turn this Saturday!", "Perfeito. Neste sábado é a sua vez!"],
                ]}
            >
                Repare em &ldquo;We take turns&rdquo; (nos revezamos) e &ldquo;It&rsquo;s your turn&rdquo; (é a
                sua vez). São duas expressões muito úteis para dividir tarefas.
            </DialogueSection>

            <Observation>
                💡 Em um cronograma, o verbo normalmente fica no Present Simple: &ldquo;I do the dishes on
                Mondays.&rdquo; É um hábito combinado.
            </Observation>

            <LessonSection id="combinando" title="Combinando as tarefas" icon={Users}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Let’s make a chore schedule.", "Vamos fazer um cronograma de tarefas."],
                        ["Who does the laundry?", "Quem lava a roupa?"],
                        ["I do the dishes, and you take out the trash.", "Eu lavo a louça, e você tira o lixo."],
                        ["We take turns.", "Nós nos revezamos."],
                        ["It’s your turn.", "É a sua vez."],
                        ["We share the housework.", "Nós dividimos o trabalho da casa."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="pedidos" title="Pedidos, ofertas e respostas" icon={ListChecks}>
                <LessonTable
                    headers={["Tipo", "Frase", "Em português"]}
                    rows={[
                        ["Pedido", "Can you do the dishes tonight, please?", "Você pode lavar a louça hoje à noite, por favor?"],
                        ["Pedido", "Can you help me with the laundry?", "Você pode me ajudar com a roupa?"],
                        ["Oferta", "Can I help you?", "Posso ajudar você?"],
                        ["Aceitando", "Sure, no problem.", "Claro, sem problema."],
                        ["Recusando", "Sorry, I’m busy right now. Maybe later?", "Desculpe, estou ocupado agora. Quem sabe mais tarde?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="contas" title="Contas e aluguel">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["roommate / flatmate", "colega de casa"],
                        ["rent", "aluguel"],
                        ["bills", "contas (de luz, água etc.)"],
                        ["We split the rent.", "Nós dividimos o aluguel."],
                        ["We split the bills.", "Nós dividimos as contas."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Pedidos e combinações em português têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["Can you to help me?", "Can you help me?", "Depois de “can”, o verbo vem sem “to”."],
                    ["It’s the turn of you.", "It’s your turn.", "Em inglês, usamos o possessivo: your turn."],
                    ["Do you can take out the trash?", "Can you take out the trash?", "Com “can”, não use “do”."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, é comum dividir apartamento com colegas, e os moradores muitas
                vezes combinam as regras por escrito, em um cronograma ou em um quadro. Os pedidos costumam
                ser diretos, mas educados, com &ldquo;please&rdquo; e &ldquo;thank you&rdquo;.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “É a sua vez” em inglês?",
                        answer: "It’s your turn.",
                    },
                    {
                        prompt: "Corrija: “Can you to help me?”",
                        answer: "Can you help me?",
                    },
                    {
                        prompt: "Corrija: “Do you can take out the trash?”",
                        answer: "Can you take out the trash?",
                    },
                    {
                        prompt: "Como dizer “Nós dividimos o aluguel” em inglês?",
                        answer: "We split the rent.",
                    },
                    {
                        prompt: "Como recusar um pedido com educação?",
                        answer: "Sorry, I’m busy right now. Maybe later?",
                    },
                    {
                        prompt: "Escreva um pedido educado para alguém da casa, pedindo ajuda com uma tarefa.",
                        answer: "Resposta pessoal. Um exemplo: “Can you help me with the dishes, please?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}