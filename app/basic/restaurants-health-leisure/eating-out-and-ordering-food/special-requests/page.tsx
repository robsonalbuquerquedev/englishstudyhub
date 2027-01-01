import { Leaf, ListChecks } from "lucide-react";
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
const SLUG = "special-requests";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a fazer pedidos especiais em restaurantes em inglês: vegetarian, gluten-free, without onions, on the side, instead of e I can’t eat…, com exercícios.",
});

const dialogue = [
    { speaker: "Waiter", text: "Any allergies or dietary needs?" },
    { speaker: "Nina", text: "Yes, I'm vegetarian. Is there any meat in the pasta?" },
    { speaker: "Waiter", text: "No, but the sauce has cheese." },
    { speaker: "Nina", text: "That's fine. Could I have it without onions?" },
    { speaker: "Waiter", text: "Of course." },
    { speaker: "Nina", text: "And can I have the dressing on the side?" },
    { speaker: "Waiter", text: "Sure. No problem." },
];

export default function SpecialRequestsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-01"
            glossaryId="eating-out-and-ordering-food"
            intro="Aprenda a avisar sobre alergias e restrições e a pedir mudanças em um prato, com educação."
            objectives={[
                "Dizer que você é vegetariano, vegano ou que tem alguma restrição",
                "Avisar sobre alergias",
                "Pedir um prato sem um ingrediente, ou com algo à parte",
                "Perguntar se um prato tem determinado ingrediente",
            ]}
            takeaways={[
                "Para restrições: “I’m vegetarian.”, “I’m vegan.” e “I can’t eat gluten.”",
                "Para alergias: “I’m allergic to nuts.” Se for grave, diga isso com clareza.",
                "Para mudanças: “without onions”, “on the side”, “instead of…”, “extra…”.",
                "Para conferir: “Is there any meat in this?” e “Does it have nuts?”.",
            ]}
            related={[
                {
                    label: "Food and Groceries in Real Conversations",
                    href: `${FAG}/food-in-conversation`,
                    description: "Revise I’m allergic to… e as frases sobre restrições.",
                },
                {
                    label: "Some, Any, Much and Many",
                    href: `${FAG}/some-any-much-many`,
                    description: "Revise o any em perguntas: “Is there any meat in this?”.",
                },
            ]}
        >
            <IntroCard title="Pedidos especiais">
                <p>
                    Nem todo mundo come de tudo: há quem seja vegetariano, tenha alergia ou prefira um prato
                    sem algum ingrediente. Em restaurantes de países de língua inglesa, esses pedidos são
                    comuns e bem recebidos.
                </p>
                <p>
                    Nesta lição, você vai aprender a avisar sobre restrições e a pedir mudanças com
                    educação.
                </p>
            </IntroCard>

            <StorySection>
                Nina é vegetariana e quer ter certeza de que o prato escolhido é adequado. Ela pergunta se tem
                carne, pede para tirar a cebola e para servir o molho à parte. O garçom responde a tudo com
                naturalidade, porque esses pedidos fazem parte do dia a dia.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Any allergies or dietary needs?", "Alguma alergia ou restrição alimentar?"],
                    ["Yes, I’m vegetarian. Is there any meat in the pasta?", "Sim, eu sou vegetariana. Tem carne no macarrão?"],
                    ["No, but the sauce has cheese.", "Não, mas o molho tem queijo."],
                    ["That’s fine. Could I have it without onions?", "Tudo bem. Poderia ser sem cebola?"],
                    ["Of course.", "Claro."],
                    ["And can I have the dressing on the side?", "E posso ter o molho da salada à parte?"],
                    ["Sure. No problem.", "Claro. Sem problema."],
                ]}
            >
                Repare em &ldquo;<strong>without</strong> onions&rdquo; (sem cebola) e em &ldquo;
                <strong>on the side</strong>&rdquo; (à parte). Também em &ldquo;<strong>any</strong> meat&rdquo;,
                o any das perguntas.
            </DialogueSection>

            <Observation>
                💡 &ldquo;<strong>Dietary needs</strong>&rdquo; são as necessidades alimentares de uma
                pessoa: restrições por saúde, por crença ou por escolha (como ser vegetariano).
            </Observation>

            <LessonSection id="restricoes" title="Restrições e alergias" icon={Leaf}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["I’m vegetarian.", "Eu sou vegetariano(a)."],
                        ["I’m vegan.", "Eu sou vegano(a)."],
                        ["I’m allergic to nuts.", "Eu sou alérgico(a) a nozes."],
                        ["I can’t eat gluten.", "Eu não posso comer glúten."],
                        ["I don’t eat meat.", "Eu não como carne."],
                        ["gluten-free / dairy-free", "sem glúten / sem laticínios"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="ingredientes" title="Ingredientes comuns" icon={ListChecks}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["nuts / peanuts", "nozes / amendoim"],
                        ["shellfish", "frutos do mar (crustáceos e moluscos)"],
                        ["dairy", "laticínios"],
                        ["gluten", "glúten"],
                        ["eggs", "ovos"],
                        ["onions / garlic", "cebola / alho"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="mudancas" title="Pedindo mudanças">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Could I have it without onions?", "Poderia ser sem cebola?"],
                        ["Can I have the sauce on the side?", "Posso ter o molho à parte?"],
                        ["Could I have rice instead of fries?", "Poderia ter arroz em vez de batata frita?"],
                        ["Can I have extra cheese?", "Posso ter queijo extra?"],
                        ["Not too spicy, please.", "Não muito picante, por favor."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntando sobre os ingredientes">
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["Is there any meat in this?", "Tem carne nisto?"],
                        ["Does it have nuts?", "Tem nozes?"],
                        ["Is this gluten-free?", "Isto é sem glúten?"],
                        ["What’s in the sauce?", "O que tem no molho?"],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “sem”, “à parte” e “não posso” têm estruturas próprias. Veja erros comuns:"
                rows={[
                    ["I don’t can eat nuts.", "I can’t eat nuts.", "A negativa de “can” é “can’t”, sem “do”."],
                    ["Can you put the sauce in the side?", "Can I have the sauce on the side?", "A expressão é “on the side”, com “on”."],
                    ["I want without onions.", "I’d like it without onions.", "Use “I’d like it without…” ou “Could I have it without…?”."],
                    ["Is have meat?", "Does it have meat?", "A pergunta precisa de “does it have…?” ou “is there…?”."],
                ]}
            />

            <CulturalNote>
                Em restaurantes de países de língua inglesa, é comum que o garçom pergunte sobre alergias.
                Se a sua alergia for grave, diga isso com clareza: &ldquo;I have a serious allergy to nuts.&rdquo;
                Muitos cardápios trazem informações sobre os alérgenos, mas, em caso de dúvida, sempre
                pergunte ao atendente antes de pedir.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu sou alérgico a nozes” em inglês?",
                        answer: "I’m allergic to nuts.",
                    },
                    {
                        prompt: "Corrija: “I don’t can eat nuts.”",
                        answer: "I can’t eat nuts.",
                    },
                    {
                        prompt: "Corrija: “Can you put the sauce in the side?”",
                        answer: "Can I have the sauce on the side?",
                    },
                    {
                        prompt: "Corrija: “Is have meat?”",
                        answer: "Does it have meat? (ou “Is there any meat in this?”)",
                    },
                    {
                        prompt: "Como pedir um prato sem cebola?",
                        answer: "Could I have it without onions?",
                    },
                    {
                        prompt: "Escreva duas frases para avisar o garçom sobre uma restrição e fazer uma pergunta sobre um prato.",
                        answer: "Resposta pessoal. Um exemplo: “I’m vegetarian.” e “Is there any meat in the soup?”",
                    },
                ]}
            />
        </LessonLayout>
    );
}