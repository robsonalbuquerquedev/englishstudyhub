import { Lightbulb, ListChecks } from "lucide-react";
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
const CAS = "/basic/daily-routine-food-clothing/clothes-and-shopping";
const SLUG = "health-advice";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a dar conselhos de saúde em inglês com should: You should rest, You shouldn’t…, What should I do? e Why don’t you…?, com exemplos e exercícios.",
});

const dialogue = [
    { speaker: "Ana", text: "I have a terrible headache." },
    { speaker: "Leo", text: "Do you drink enough water?" },
    { speaker: "Ana", text: "Not really. And I don't sleep well." },
    { speaker: "Leo", text: "You should drink more water. And you shouldn't use your phone in bed." },
    { speaker: "Ana", text: "That's a good idea." },
    { speaker: "Leo", text: "You should also talk to a doctor." },
];

export default function HealthAdvicePage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2027-01-02"
            glossaryId="talking-about-health-and-feelings"
            intro="Aprenda a dar e a pedir conselhos com should e shouldn’t, o jeito mais comum de aconselhar em inglês."
            objectives={[
                "Dar conselhos com You should… e You shouldn’t…",
                "Pedir conselhos com What should I do?",
                "Suavizar o conselho com I think you should… e Maybe you should…",
                "Usar Why don’t you…? como sugestão",
            ]}
            takeaways={[
                "“Should” dá um conselho: “You should rest.” “Shouldn’t” é o conselho negativo.",
                "Depois de should, o verbo fica na forma base: “You should drink water.”",
                "Para perguntar: “What should I do?” e “Should I see a doctor?”",
                "Para suavizar: “I think you should…” ou “Maybe you should…”.",
            ]}
            related={[
                {
                    label: "Choosing What to Wear",
                    href: `${CAS}/choosing-what-to-wear`,
                    description: "Você já usou should para dar conselhos de roupa. Veja a mesma regra.",
                },
                {
                    label: "Common Symptoms and Illnesses",
                    href: `${HUB}/symptoms-and-illnesses`,
                    description: "Revise os sintomas sobre os quais você vai aconselhar.",
                },
            ]}
        >
            <IntroCard title="Dando um conselho">
                <p>
                    Quando alguém diz que não está bem, a reação natural é dar um conselho: descansar, beber
                    água, procurar um médico. Em inglês, o verbo para isso é <strong>should</strong>.
                </p>
                <p>
                    Nesta lição, você vai aprender a estrutura completa e as formas de suavizar um conselho.
                    Os exemplos servem para praticar inglês e não substituem a orientação de um profissional
                    de saúde.
                </p>
            </IntroCard>

            <StorySection>
                Ana conta que está com muita dor de cabeça e que dorme mal. Leo pergunta sobre os hábitos e
                dá conselhos simples: beber mais água, evitar o celular na cama e conversar com um médico. Ele
                usa sempre a mesma estrutura: <em>you should</em>.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["I have a terrible headache.", "Estou com uma dor de cabeça terrível."],
                    ["Do you drink enough water?", "Você bebe água suficiente?"],
                    ["Not really. And I don’t sleep well.", "Na verdade, não. E eu não durmo bem."],
                    ["You should drink more water. And you shouldn’t use your phone in bed.", "Você deveria beber mais água. E não deveria usar o celular na cama."],
                    ["That’s a good idea.", "É uma boa ideia."],
                    ["You should also talk to a doctor.", "Você também deveria conversar com um médico."],
                ]}
            >
                Repare que <strong>should</strong> e <strong>shouldn&rsquo;t</strong> vêm antes do verbo
                base (&ldquo;should <em>drink</em>&rdquo;, &ldquo;shouldn&rsquo;t <em>use</em>&rdquo;), sem{" "}
                <em>to</em> e sem <em>-s</em>.
            </DialogueSection>

            <Observation>
                💡 <strong>Should</strong> é igual para todas as pessoas: I should, you should, he should,
                she should, we should, they should.
            </Observation>

            <LessonSection id="estrutura" title="A estrutura do should" icon={Lightbulb}>
                <LessonTable
                    headers={["Tipo", "Estrutura", "Exemplo"]}
                    rows={[
                        ["Afirmativa", "sujeito + should + verbo base", "You should rest."],
                        ["Negativa", "sujeito + shouldn’t + verbo base", "You shouldn’t work so much."],
                        ["Pergunta", "Should + sujeito + verbo base?", "Should I see a doctor?"],
                        ["Resposta curta (sim)", "Yes, + sujeito + should.", "Yes, you should."],
                        ["Resposta curta (não)", "No, + sujeito + shouldn’t.", "No, you shouldn’t."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="exemplos" title="Conselhos comuns" icon={ListChecks}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["You should drink more water.", "Você deveria beber mais água."],
                        ["You should get some rest.", "Você deveria descansar um pouco."],
                        ["You should talk to a doctor.", "Você deveria conversar com um médico."],
                        ["You shouldn’t use your phone in bed.", "Você não deveria usar o celular na cama."],
                        ["You shouldn’t skip meals.", "Você não deveria pular refeições."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="suavizando" title="Suavizando e pedindo conselhos">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["What should I do?", "O que eu devo fazer?"],
                        ["I think you should rest.", "Eu acho que você deveria descansar."],
                        ["Maybe you should see a doctor.", "Talvez você devesse ver um médico."],
                        ["Why don’t you go to bed early?", "Por que você não vai dormir cedo?"],
                        ["It’s a good idea to drink water.", "É uma boa ideia beber água."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “deveria” funciona como um verbo que muda. Em inglês, should nunca muda. Veja erros comuns:"
                rows={[
                    ["You should to rest.", "You should rest.", "Depois de “should”, não use “to”."],
                    ["You should drinking water.", "You should drink water.", "Depois de “should”, o verbo fica na forma base, sem -ing."],
                    ["He shoulds rest.", "He should rest.", "“Should” não leva -s."],
                    ["You don’t should work so much.", "You shouldn’t work so much.", "A negativa é “shouldn’t”, e não “don’t should”."],
                ]}
            />

            <CulturalNote>
                Em inglês, dar conselhos diretos pode soar autoritário. Por isso, muita gente suaviza com
                &ldquo;I think you should…&rdquo; ou &ldquo;Maybe you should…&rdquo;. Conselhos de saúde entre
                amigos são normais, mas, para qualquer problema sério ou persistente, a melhor sugestão é
                procurar um médico.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Você deveria descansar” em inglês?",
                        answer: "You should rest.",
                    },
                    {
                        prompt: "Corrija: “You should to rest.”",
                        answer: "You should rest.",
                    },
                    {
                        prompt: "Corrija: “You should drinking water.”",
                        answer: "You should drink water.",
                    },
                    {
                        prompt: "Corrija: “You don’t should work so much.”",
                        answer: "You shouldn’t work so much.",
                    },
                    {
                        prompt: "Como perguntar “Eu devo ver um médico?” em inglês?",
                        answer: "Should I see a doctor?",
                    },
                    {
                        prompt: "Escreva dois conselhos para um amigo que está cansado, um afirmativo e um negativo.",
                        answer: "Resposta pessoal. Um exemplo: “You should go to bed early. You shouldn’t drink coffee at night.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}