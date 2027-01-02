import { ListChecks, Stethoscope } from "lucide-react";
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
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const PREV_TOPIC = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "doctor-and-pharmacy";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a marcar uma consulta e usar a farmácia em inglês: I’d like to make an appointment, Where does it hurt?, prescription e Do you have something for a cough?",
});

const dialogue = [
    { speaker: "Receptionist", text: "Good morning. How can I help you?" },
    { speaker: "Maria", text: "I'd like to make an appointment, please." },
    { speaker: "Receptionist", text: "What's the problem?" },
    { speaker: "Maria", text: "I have a sore throat and a cough." },
    { speaker: "Receptionist", text: "We have an opening at three o'clock." },
    { speaker: "Maria", text: "That's perfect. Thank you." },
];

export default function DoctorAndPharmacyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda a marcar uma consulta, a responder às perguntas do médico e a pedir ajuda em uma farmácia."
            objectives={[
                "Marcar uma consulta e dizer qual é o problema",
                "Entender as perguntas mais comuns de um médico",
                "Pedir algo para um sintoma em uma farmácia",
                "Saber dizer que precisa de ajuda em uma emergência",
            ]}
            takeaways={[
                "Para marcar: “I’d like to make an appointment, please.”",
                "O médico pergunta: “What’s the problem?” e “Where does it hurt?”",
                "Na farmácia: “Do you have something for a cough?”",
                "“Receita médica” é “prescription”. “Receipt” é recibo.",
            ]}
            related={[
                {
                    label: "Polite Words in Daily Conversations",
                    href: `${PREV_TOPIC}/polite-words`,
                    description: "Revise please, thank you e excuse me, essenciais ao pedir ajuda.",
                },
                {
                    label: "Asking for Directions Politely",
                    href: `${AFD}/asking-for-directions-politely`,
                    description: "Veja como pedir informações e ajuda com educação.",
                },
            ]}
        >
            <IntroCard title="Procurando atendimento">
                <p>
                    Se você ficar doente em uma viagem ou morar em um país de língua inglesa, vai precisar
                    marcar uma consulta, explicar o que sente e, talvez, ir à farmácia. As frases são curtas,
                    mas é bom conhecê-las antes.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário e as frases mais usadas nessas situações.
                </p>
            </IntroCard>

            <StorySection>
                Maria está com dor de garganta e tosse e liga para o consultório. A recepcionista pergunta
                qual é o problema e oferece um horário naquele dia. Em poucas frases, a consulta está
                marcada, e Maria sabe o que vai dizer ao médico.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Good morning. How can I help you?", "Bom dia. Como posso ajudar?"],
                    ["I’d like to make an appointment, please.", "Eu gostaria de marcar uma consulta, por favor."],
                    ["What’s the problem?", "Qual é o problema?"],
                    ["I have a sore throat and a cough.", "Estou com dor de garganta e tosse."],
                    ["We have an opening at three o’clock.", "Temos um horário livre às três horas."],
                    ["That’s perfect. Thank you.", "Perfeito. Obrigada."],
                ]}
            >
                Repare em &ldquo;I&rsquo;d like <strong>to make an appointment</strong>&rdquo; (marcar uma
                consulta) e em &ldquo;<strong>an opening</strong>&rdquo; (um horário livre). A estrutura
                &ldquo;I&rsquo;d like to…&rdquo; você já conhece do tópico de restaurantes.
            </DialogueSection>

            <Observation>
                💡 <strong>Appointment</strong> é uma consulta marcada, ou qualquer compromisso com hora. É
                uma palavra muito usada também para cabeleireiro, dentista e reuniões.
            </Observation>

            <LessonSection id="consulta" title="Marcando uma consulta" icon={Stethoscope}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I’d like to make an appointment.", "Eu gostaria de marcar uma consulta."],
                        ["I have an appointment at three.", "Eu tenho uma consulta às três."],
                        ["Do you have any openings today?", "Vocês têm algum horário livre hoje?"],
                        ["I need to see a doctor.", "Eu preciso ver um médico."],
                        ["Can I cancel my appointment?", "Posso cancelar a minha consulta?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="medico" title="No consultório" icon={ListChecks}>
                <LessonTable
                    headers={["O médico diz", "Em português"]}
                    rows={[
                        ["What’s the problem?", "Qual é o problema?"],
                        ["Where does it hurt?", "Onde dói?"],
                        ["Do you have a fever?", "Você tem febre?"],
                        ["Do you have any allergies?", "Você tem alguma alergia?"],
                        ["Are you taking any medicine?", "Você está tomando algum remédio?"],
                        ["Open your mouth, please.", "Abra a boca, por favor."],
                        ["You need to rest.", "Você precisa descansar."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="farmacia" title="Na farmácia">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Do you have something for a cough?", "Vocês têm algo para tosse?"],
                        ["I need something for a headache.", "Eu preciso de algo para dor de cabeça."],
                        ["Do I need a prescription?", "Preciso de receita?"],
                        ["Can I take this with other medicine?", "Posso tomar isto junto com outro remédio?"],
                        ["Could you explain how to take it?", "Você poderia explicar como tomar?"],
                    ]}
                />

                <p className="mt-3 text-sm text-gray-600">
                    Ao usar um remédio, leia sempre a bula (<em>the label</em>) e siga as orientações do
                    médico ou do farmacêutico.
                </p>
            </LessonSection>

            <LessonSection id="vocabulario" title="Vocabulário de saúde">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["doctor / nurse", "médico(a) / enfermeiro(a)"],
                        ["pharmacist", "farmacêutico(a)"],
                        ["appointment", "consulta marcada"],
                        ["prescription", "receita médica"],
                        ["medicine / pill", "remédio / comprimido"],
                        ["emergency / ambulance", "emergência / ambulância"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas palavras parecem com o português, mas têm outro sentido. Veja erros comuns:"
                rows={[
                    ["I have a consult at three.", "I have an appointment at three.", "“Consulta marcada” é “appointment”. “Consult” não é usado assim."],
                    ["Where hurts?", "Where does it hurt?", "A pergunta precisa de “does it”."],
                    ["I need a receipt from the doctor.", "I need a prescription from the doctor.", "“Receita médica” é “prescription”. “Receipt” é recibo."],
                ]}
            />

            <CulturalNote>
                Em uma emergência, ligue para o número de emergência do país: <strong>911</strong> nos Estados
                Unidos e no Canadá, <strong>999</strong> no Reino Unido, <strong>112</strong> na União
                Europeia. Confira o número do lugar onde você está. Para pedir ajuda, diga: &ldquo;I need
                help!&rdquo; ou &ldquo;Call an ambulance!&rdquo;. No Reino Unido, o primeiro contato
                costuma ser o <em>GP</em> (médico de família). Esta é uma aula de inglês e não substitui
                orientação médica.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu gostaria de marcar uma consulta” em inglês?",
                        answer: "I’d like to make an appointment.",
                    },
                    {
                        prompt: "Corrija: “Where hurts?”",
                        answer: "Where does it hurt?",
                    },
                    {
                        prompt: "Corrija: “I need a receipt from the doctor.”",
                        answer: "I need a prescription from the doctor.",
                    },
                    {
                        prompt: "Como pedir algo para dor de cabeça na farmácia?",
                        answer: "Do you have something for a headache? (ou “I need something for a headache.”)",
                    },
                    {
                        prompt: "Como pedir ajuda em uma emergência?",
                        answer: "I need help! (ou “Call an ambulance!”)",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você marca uma consulta e diz qual é o problema.",
                        answer: "Resposta pessoal. Um exemplo: “I’d like to make an appointment.” / “What’s the problem?” / “I have a fever and a cough.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}