import { ListChecks, Utensils } from "lucide-react";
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

const HUB = "/basic/restaurants-health-leisure/eating-out-and-ordering-food";
const FAG = "/basic/daily-routine-food-clothing/food-and-groceries";
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const SLUG = "restaurant-vocabulary";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário de restaurante em inglês: menu, waiter, reservation, bill, starter, main course e dessert, e como pedir uma mesa, com exercícios.",
});

const dialogue = [
    { speaker: "Host", text: "Good evening. Do you have a reservation?" },
    { speaker: "Carla", text: "Yes, a table for two under Carla Silva." },
    { speaker: "Host", text: "Perfect. Please follow me." },
    { speaker: "Carla", text: "Can we sit by the window?" },
    { speaker: "Host", text: "Of course. Here you are." },
    { speaker: "Carla", text: "Thank you." },
];

export default function RestaurantVocabularyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda as palavras que você vai ouvir e usar ao chegar a um restaurante, do pedido de mesa à conta."
            objectives={[
                "Conhecer as pessoas, os objetos e as partes de uma refeição em restaurante",
                "Pedir uma mesa e dizer que tem reserva",
                "Diferenciar dine in, takeout e delivery",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Pessoas: waiter / waitress (ou server), host, chef e customer.",
                "Partes da refeição: starter, main course, side dish, dessert e drinks.",
                "Para pedir uma mesa: “A table for two, please.” e “I have a reservation.”",
                "“Account” não é a conta do restaurante: use bill (Reino Unido) ou check (EUA).",
            ]}
            related={[
                {
                    label: "Food and Drink Vocabulary",
                    href: `${FAG}/food-and-drink`,
                    description: "Revise o vocabulário de comidas e bebidas.",
                },
                {
                    label: "Places Around the City",
                    href: `${AFD}/places-around-the-city`,
                    description: "Revise restaurant, café e outros lugares da cidade.",
                },
            ]}
        >
            <IntroCard title="Chegando ao restaurante">
                <p>
                    Comer fora é uma das situações em que mais precisamos do inglês em uma viagem. Antes de
                    pedir a comida, é preciso entender quem é quem, o que tem na mesa e como pedir um lugar.
                </p>
                <p>
                    Nesta lição, você vai aprender o vocabulário básico de um restaurante e as frases de
                    chegada.
                </p>
            </IntroCard>

            <StorySection>
                Carla chega a um restaurante para jantar com uma amiga. Ela diz ao recepcionista que tem
                reserva, escolhe uma mesa perto da janela e agradece. Em poucas frases, ela já está
                sentada, pronta para ver o cardápio.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Good evening. Do you have a reservation?", "Boa noite. Vocês têm reserva?"],
                    ["Yes, a table for two under Carla Silva.", "Sim, uma mesa para dois no nome de Carla Silva."],
                    ["Perfect. Please follow me.", "Perfeito. Por favor, me acompanhe."],
                    ["Can we sit by the window?", "Podemos sentar perto da janela?"],
                    ["Of course. Here you are.", "Claro. Aqui está."],
                    ["Thank you.", "Obrigada."],
                ]}
            >
                Repare em &ldquo;a table <strong>for</strong> two&rdquo; e em &ldquo;<strong>under</strong> Carla
                Silva&rdquo;: a reserva fica registrada no nome da pessoa.
            </DialogueSection>

            <Observation>
                💡 <strong>Reservation</strong> (ou <strong>booking</strong>, no Reino Unido) é o
                substantivo: &ldquo;I have a reservation&rdquo;. O verbo é <strong>reserve</strong> ou{" "}
                <strong>book</strong>: &ldquo;I want to book a table&rdquo;.
            </Observation>

            <LessonSection id="pessoas" title="Pessoas" icon={Utensils}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["waiter / waitress / server", "garçom / garçonete / atendente"],
                        ["host / hostess", "recepcionista"],
                        ["chef", "chef, cozinheiro(a)"],
                        ["customer / guest", "cliente / convidado"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="na-mesa" title="O que há na mesa" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["menu", "cardápio"],
                        ["table", "mesa"],
                        ["plate", "prato"],
                        ["glass / cup", "copo / xícara"],
                        ["fork / knife / spoon", "garfo / faca / colher"],
                        ["napkin", "guardanapo"],
                        ["bill / check", "conta"],
                        ["tip", "gorjeta"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="refeicao" title="As partes da refeição">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["starter / appetizer", "entrada"],
                        ["main course / main dish", "prato principal"],
                        ["side dish", "acompanhamento"],
                        ["dessert", "sobremesa"],
                        ["drinks", "bebidas"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="como-comer" title="Comer no local, levar ou pedir entrega">
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["dine in / eat in", "comer no local"],
                        ["takeout (EUA) / takeaway (Reino Unido)", "para viagem"],
                        ["delivery", "entrega"],
                        ["A table for two, please.", "Uma mesa para dois, por favor."],
                        ["I have a reservation.", "Eu tenho uma reserva."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas palavras parecem com o português, mas têm outro uso. Veja erros comuns:"
                rows={[
                    ["A table to two.", "A table for two.", "Para o número de pessoas, use “for”."],
                    ["I have a reserve.", "I have a reservation.", "“Reserve” é verbo. O substantivo é “reservation”."],
                    ["The account, please.", "The check, please. / The bill, please.", "“Account” não é a conta do restaurante. Use “check” (EUA) ou “bill” (Reino Unido)."],
                ]}
            />

            <CulturalNote>
                Algumas palavras de restaurante variam entre os países: <strong>check</strong> (EUA) e{" "}
                <strong>bill</strong> (Reino Unido); <strong>appetizer</strong> (EUA) e{" "}
                <strong>starter</strong> (Reino Unido); <strong>server</strong> é comum nos EUA como
                forma neutra de dizer garçom ou garçonete. Atenção também a <strong>entrée</strong>: nos
                Estados Unidos, é o prato principal; no Reino Unido e na França, é a entrada.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “cardápio” em inglês?",
                        answer: "Menu.",
                    },
                    {
                        prompt: "Corrija: “A table to two.”",
                        answer: "A table for two.",
                    },
                    {
                        prompt: "Corrija: “The account, please.”",
                        answer: "The check, please. (ou “The bill, please.”)",
                    },
                    {
                        prompt: "O que é “takeout” (ou “takeaway”)?",
                        answer: "Comida para viagem, para levar.",
                    },
                    {
                        prompt: "Como dizer “Eu tenho uma reserva” em inglês?",
                        answer: "I have a reservation.",
                    },
                    {
                        prompt: "Escreva uma pequena conversa em que você chega a um restaurante e pede uma mesa para três.",
                        answer: "Resposta pessoal. Um exemplo: “Good evening. A table for three, please.” / “Do you have a reservation?” / “No, we don’t.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}