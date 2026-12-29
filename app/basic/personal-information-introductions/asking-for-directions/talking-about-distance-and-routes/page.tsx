import { Bus, Ruler } from "lucide-react";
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
const SC = "/basic/personal-information-introductions/starting-conversations";
const SLUG = "talking-about-distance-and-routes";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de distância e trajetos em inglês: on foot, by bus, It takes ten minutes, How far is it? e a diferença entre quilômetros e milhas.",
});

const dialogue = [
    { speaker: "Maya", text: "How do I get to the museum from here?" },
    { speaker: "Luis", text: "You can take the subway, or you can walk." },
    { speaker: "Maya", text: "How long does it take on foot?" },
    { speaker: "Luis", text: "It takes about twenty minutes. By subway, it takes ten." },
    { speaker: "Maya", text: "Is it far?" },
    { speaker: "Luis", text: "Not really. It's two kilometers from here." },
    { speaker: "Maya", text: "Thanks. I want to walk." },
];

export default function TalkingAboutDistanceAndRoutesPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-27"
            glossaryId="asking-for-directions"
            intro="Saber quanto tempo leva e como chegar é tão importante quanto saber onde fica. Aprenda a falar de distância, tempo e meios de transporte."
            objectives={[
                "Perguntar e responder sobre distância e tempo de deslocamento",
                "Usar “by” e “on foot” com meios de transporte",
                "Usar “It takes…” e “How long does it take?”",
                "Entender instruções simples de transporte público",
            ]}
            takeaways={[
                "Para o tempo: “How long does it take?” e “It takes ten minutes.”",
                "Para o meio de transporte, use “by”: by bus, by car, by train. A exceção é “on foot”.",
                "Quando vira adjetivo, “minute” fica no singular: “a ten-minute walk”.",
                "Em alguns países as distâncias são dadas em milhas, e em outros, em quilômetros.",
            ]}
            related={[
                {
                    label: "Common Direction Questions",
                    href: `${HUB}/common-direction-questions`,
                    description: "Revise “How far is it?” e outras perguntas sobre distância.",
                },
                {
                    label: "Asking Simple Questions",
                    href: `${SC}/asking-simple-questions`,
                    description: "Revise how, which e what, e as respostas curtas.",
                },
                // Aparece automaticamente quando o tópico for publicado.
                {
                    label: "Getting Around the City",
                    href: "/basic/family-transportation-daily-life/getting-around-the-city",
                    description: "Mais vocabulário de transporte público e deslocamento.",
                },
            ]}
        >
            <IntroCard title="Distância, tempo e transporte">
                <p>
                    Além de saber onde fica um lugar, a gente quer saber se é longe, quanto tempo leva e
                    qual é a melhor forma de chegar. Essas perguntas aparecem em qualquer viagem.
                </p>
                <p>
                    Nesta lição, você vai aprender a perguntar e a responder sobre tudo isso.
                </p>
            </IntroCard>

            <StorySection>
                Maya quer visitar um museu e precisa decidir como ir. Ela pergunta no hotel quanto tempo
                leva a pé e de metrô, e descobre que o museu fica a dois quilômetros. Com essa
                informação, ela escolhe ir caminhando.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["How do I get to the museum from here?", "Como eu chego ao museu daqui?"],
                    ["You can take the subway, or you can walk.", "Você pode pegar o metrô, ou pode ir a pé."],
                    ["How long does it take on foot?", "Quanto tempo leva a pé?"],
                    ["It takes about twenty minutes. By subway, it takes ten.", "Leva cerca de vinte minutos. De metrô, leva dez."],
                    ["Is it far?", "É longe?"],
                    ["Not really. It’s two kilometers from here.", "Não muito. Fica a dois quilômetros daqui."],
                    ["Thanks. I want to walk.", "Obrigada. Eu quero ir a pé."],
                ]}
            >
                Repare na pergunta &ldquo;How long does it take?&rdquo; e na resposta &ldquo;It takes…&rdquo;.
                Também note &ldquo;on foot&rdquo; para a pé e &ldquo;by subway&rdquo; para de metrô.
            </DialogueSection>

            <Observation>
                💡 Para o meio de transporte, usamos <strong>by</strong> (by bus, by car), exceto para
                caminhar, que é <strong>on foot</strong>.
            </Observation>

            <LessonSection id="transportes" title="Meios de transporte" icon={Bus}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["on foot", "a pé"],
                        ["by bus", "de ônibus"],
                        ["by car", "de carro"],
                        ["by train", "de trem"],
                        ["by subway", "de metrô"],
                        ["by taxi", "de táxi"],
                        ["by bike", "de bicicleta"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="distancia-tempo" title="Distância e tempo" icon={Ruler}>
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["It’s close.", "É perto."],
                        ["It’s far.", "É longe."],
                        ["It’s a ten-minute walk.", "É uma caminhada de dez minutos."],
                        ["It takes ten minutes by bus.", "Leva dez minutos de ônibus."],
                        ["It’s two kilometers from here.", "Fica a dois quilômetros daqui."],
                        ["It’s one mile from here.", "Fica a uma milha daqui."],
                    ]}
                />
            </LessonSection>

            <LessonSection id="perguntas" title="Perguntas úteis">
                <LessonTable
                    headers={["Pergunta", "Em português"]}
                    rows={[
                        ["How long does it take?", "Quanto tempo leva?"],
                        ["How far is it?", "A que distância fica?"],
                        ["What’s the best way to get there?", "Qual é a melhor forma de chegar lá?"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="transporte-publico" title="No transporte público">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["Take bus number 20.", "Pegue o ônibus número 20."],
                        ["Get off at the third stop.", "Desça na terceira parada."],
                        ["Change trains at Central Station.", "Faça baldeação na Estação Central."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Em português, “de ônibus” e “quanto tempo leva?” têm estruturas diferentes das do inglês. Veja erros comuns:"
                rows={[
                    ["It’s ten minutes of bus.", "It’s ten minutes by bus.", "Para o meio de transporte, use “by”."],
                    ["How much time it takes?", "How long does it take?", "A pergunta sobre o tempo usa “how long” e “does it take”."],
                    ["It’s a ten-minutes walk.", "It’s a ten-minute walk.", "Quando vira adjetivo antes de um substantivo, “minute” fica no singular."],
                ]}
            />

            <CulturalNote>
                Os Estados Unidos costumam usar milhas (<em>miles</em>) para medir distâncias, enquanto
                o Brasil e a maioria dos países usam quilômetros (<em>kilometers</em>). Se alguém disser
                um número que você não consegue imaginar, vale perguntar &ldquo;How long does it take?&rdquo;:
                o tempo costuma ser mais fácil de entender.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como perguntar “Quanto tempo leva?” em inglês?",
                        answer: "How long does it take?",
                    },
                    {
                        prompt: "Corrija: “It’s five minutes by foot.”",
                        answer: "It’s five minutes on foot.",
                    },
                    {
                        prompt: "Corrija: “It’s ten minutes of bus.”",
                        answer: "It’s ten minutes by bus.",
                    },
                    {
                        prompt: "Corrija: “It’s a ten-minutes walk.”",
                        answer: "It’s a ten-minute walk.",
                    },
                    {
                        prompt: "Como dizer “Fica a dois quilômetros daqui” em inglês?",
                        answer: "It’s two kilometers from here.",
                    },
                    {
                        prompt: "Escreva uma frase dizendo quanto tempo leva para ir da sua casa até a escola ou o trabalho.",
                        answer: "Resposta pessoal. Um exemplo: “It takes twenty minutes by bus.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}