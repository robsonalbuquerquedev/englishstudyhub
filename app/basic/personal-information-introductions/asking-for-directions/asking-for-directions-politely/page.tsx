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

const HUB = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "asking-for-directions-politely";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a pedir informações e direções com educação em inglês: Excuse me, how do I get to…?, could you tell me where…? e como agradecer, com exercícios.",
});

const dialogue = [
    { speaker: "Paulo", text: "Excuse me, could you help me, please?" },
    { speaker: "Emily", text: "Of course. What do you need?" },
    { speaker: "Paulo", text: "Where is the train station?" },
    { speaker: "Emily", text: "It's near here. Go straight and turn left." },
    { speaker: "Paulo", text: "Thank you so much!" },
    { speaker: "Emily", text: "You're welcome. Have a nice day!" },
];

export default function AskingForDirectionsPolitelyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Aprenda a pedir informações a quem passa na rua, de forma educada, e a agradecer a ajuda."
            objectives={[
                "Chamar a atenção de alguém com educação",
                "Perguntar onde fica um lugar e como chegar até ele",
                "Usar frases mais educadas, como “Could you tell me where…?”",
                "Agradecer e responder a um agradecimento",
            ]}
            takeaways={[
                "Comece com “Excuse me” para chamar a atenção com educação.",
                "Para perguntar onde fica algo: “Where is the bank?”, “How do I get to the museum?”.",
                "Depois de “Could you tell me…”, a ordem volta ao normal: “where the station is”.",
                "Termine com “Thank you so much!” ou “Thanks for your help!”.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise Excuse me, please e thank you.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise as palavras de pergunta, como where e how.",
                },
            ]}
        >
            <IntroCard title="Pedir ajuda com educação">
                <p>
                    Quando estamos em um lugar novo, é muito comum precisar perguntar o caminho. Em
                    inglês, uma boa pergunta começa com uma palavra de cortesia e termina com um
                    agradecimento.
                </p>
                <p>
                    Nesta lição, você vai aprender frases prontas para pedir informações com educação,
                    em qualquer cidade.
                </p>
            </IntroCard>

            <StorySection>
                Paulo está em uma cidade que não conhece, e o celular está sem bateria. Ele olha ao
                redor, escolhe alguém com cara de quem pode ajudar, sorri e começa com &ldquo;Excuse
                me&rdquo;. Em poucos segundos, ele já sabe para onde ir.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Excuse me, could you help me, please?", "Com licença, você poderia me ajudar, por favor?"],
                    ["Of course. What do you need?", "Claro. Do que você precisa?"],
                    ["Where is the train station?", "Onde fica a estação de trem?"],
                    ["It’s near here. Go straight and turn left.", "Fica perto daqui. Siga em frente e vire à esquerda."],
                    ["Thank you so much!", "Muito obrigado!"],
                    ["You’re welcome. Have a nice day!", "De nada. Tenha um bom dia!"],
                ]}
            >
                Repare na ordem: Paulo chama a atenção, pede ajuda, faz a pergunta e agradece no final.
                A resposta de Emily já traz as primeiras instruções, que você vai estudar nas próximas
                aulas.
            </DialogueSection>

            <Observation>
                💡 Não precisa ter vergonha de perguntar. A maioria das pessoas gosta de ajudar, e uma
                frase educada faz toda a diferença.
            </Observation>

            <LessonSection id="como-pedir" title="Como pedir informação com educação" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português", "Quando usar"]}
                    rows={[
                        ["Excuse me, where is the bank?", "Com licença, onde fica o banco?", "Pergunta direta e educada"],
                        ["Excuse me, how do I get to the museum?", "Com licença, como eu chego ao museu?", "Muito comum para pedir o caminho"],
                        ["Excuse me, is there a pharmacy near here?", "Com licença, tem uma farmácia por aqui?", "Para saber se existe algo por perto"],
                        ["Excuse me, could you tell me where the station is?", "Com licença, você poderia me dizer onde fica a estação?", "Mais educada"],
                        ["Sorry to bother you, but could you help me?", "Desculpe incomodar, mas você poderia me ajudar?", "Muito educada"],
                    ]}
                />

                <p className="mt-4 mb-2 text-gray-700">Modelo para completar:</p>
                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Excuse me, where is the ______?
                </p>
            </LessonSection>

            <LessonSection id="agradecendo" title="Agradecendo e respondendo">
                <LessonTable
                    headers={["Expressão", "Em português"]}
                    rows={[
                        ["Thank you so much!", "Muito obrigado(a)!"],
                        ["Thanks for your help!", "Obrigado(a) pela ajuda!"],
                        ["You’re welcome.", "De nada."],
                        ["No problem.", "Sem problema."],
                        ["Have a nice day!", "Tenha um bom dia!"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Um pequeno detalhe na ordem das palavras muda a pergunta. Veja erros comuns:"
                rows={[
                    ["Where is the station? (sem nenhuma palavra de cortesia)", "Excuse me, where is the station?", "Começar com “Excuse me” deixa o pedido educado."],
                    ["Where the station is?", "Where is the station?", "Em perguntas diretas, o verbo is vem antes do sujeito."],
                    ["Excuse me, could you tell me where is the station?", "Excuse me, could you tell me where the station is?", "Depois de “could you tell me”, a ordem volta ao normal: where the station is."],
                ]}
            />

            <CulturalNote>
                Em muitos países de língua inglesa, é comum e bem aceito perguntar o caminho a
                desconhecidos. Mesmo assim, comece sempre com &ldquo;Excuse me&rdquo; e agradeça no final.
                Hoje muita gente usa o celular para se orientar, mas perguntar a alguém continua sendo
                uma ótima forma de praticar o inglês.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Qual expressão você usa para chamar a atenção de alguém antes de perguntar o caminho?",
                        answer: "Excuse me.",
                    },
                    {
                        prompt: "Como perguntar “Onde fica o banco?” em inglês?",
                        answer: "Where is the bank? (com educação: “Excuse me, where is the bank?”)",
                    },
                    {
                        prompt: "Corrija: “Where the station is?”",
                        answer: "Where is the station? Nas perguntas diretas, o verbo is vem antes do sujeito.",
                    },
                    {
                        prompt: "Corrija: “Could you tell me where is the station?”",
                        answer: "Could you tell me where the station is? A ordem volta ao normal depois de “could you tell me”.",
                    },
                    {
                        prompt: "Como perguntar “Tem uma farmácia por aqui?” em inglês?",
                        answer: "Is there a pharmacy near here?",
                    },
                    {
                        prompt: "Escreva uma pergunta educada para saber onde fica um museu.",
                        answer: "Por exemplo: “Excuse me, how do I get to the museum?” ou “Excuse me, where is the museum?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}