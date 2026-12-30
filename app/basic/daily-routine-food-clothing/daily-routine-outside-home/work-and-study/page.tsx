import { Briefcase, GraduationCap } from "lucide-react";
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

const HUB = "/basic/daily-routine-food-clothing/daily-routine-outside-home";
const SC = "/basic/personal-information-introductions/starting-conversations";
const TAY = "/basic/family-transportation-daily-life/talking-about-your-family";
const SLUG = "work-and-study";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda a falar de trabalho e estudo em inglês: full-time, part-time, boss, colleague, class, homework, e a diferença entre tired e tiring, com exercícios.",
});

const dialogue = [
    { speaker: "Noah", text: "What do you do, Carla?" },
    { speaker: "Carla", text: "I work as an accountant, and I study English in the evening." },
    { speaker: "Noah", text: "Do you work full-time?" },
    { speaker: "Carla", text: "Yes, I do. I start at nine and finish at five." },
    { speaker: "Noah", text: "I work part-time and study at the university." },
    { speaker: "Carla", text: "What do you study?" },
    { speaker: "Noah", text: "I study design." },
];

export default function WorkAndStudyPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-30"
            glossaryId="daily-routine-outside-home"
            intro="Aprenda a falar do seu trabalho e dos seus estudos: o que você faz, em que horário e como é a sua semana."
            objectives={[
                "Dizer onde e como você trabalha e estuda",
                "Usar full-time, part-time e work from home",
                "Falar de horários de início e fim",
                "Usar o vocabulário de trabalho e de estudo",
            ]}
            takeaways={[
                "Para a profissão: “I work as an accountant.”",
                "Para o horário: “I start at nine and finish at five.”",
                "Para estudar: “I study design.” e “I study at the university.”",
                "“Tired” descreve a pessoa, e “tiring” descreve a coisa que cansa.",
            ]}
            related={[
                {
                    label: "Introducing Yourself: Job and Hobbies",
                    href: `${SC}/introducing-yourself`,
                    description: "Revise as profissões e o uso de a e an.",
                },
                {
                    label: "Talking About Ages and Jobs",
                    href: `${TAY}/ages-and-jobs`,
                    description: "Veja como falar da profissão de outras pessoas.",
                },
            ]}
        >
            <IntroCard title="Trabalho e estudo">
                <p>
                    Para muita gente, trabalho e estudo ocupam a maior parte do dia. Por isso, falar deles é
                    um dos assuntos mais comuns em qualquer conversa em inglês.
                </p>
                <p>
                    Nesta lição, você vai aprender a descrever o seu trabalho e os seus estudos, com
                    horários e vocabulário.
                </p>
            </IntroCard>

            <StorySection>
                Noah e Carla acabaram de se conhecer em um evento. Eles trocam informações sobre o que
                fazem: ela é contadora e estuda inglês à noite; ele trabalha meio período e faz faculdade
                de design. Em poucas frases, descobrem o que têm em comum.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["What do you do, Carla?", "O que você faz, Carla? (qual é a sua profissão?)"],
                    ["I work as an accountant, and I study English in the evening.", "Eu trabalho como contadora e estudo inglês à noite."],
                    ["Do you work full-time?", "Você trabalha em período integral?"],
                    ["Yes, I do. I start at nine and finish at five.", "Sim. Eu começo às nove e termino às cinco."],
                    ["I work part-time and study at the university.", "Eu trabalho meio período e estudo na universidade."],
                    ["What do you study?", "O que você estuda?"],
                    ["I study design.", "Eu estudo design."],
                ]}
            >
                Repare em &ldquo;I work <strong>as</strong> an accountant&rdquo; (a profissão) e em
                &ldquo;I study <strong>design</strong>&rdquo; (a matéria). Os horários usam{" "}
                <strong>start</strong> e <strong>finish</strong>.
            </DialogueSection>

            <Observation>
                💡 &ldquo;Full-time&rdquo; é período integral e &ldquo;part-time&rdquo; é meio período. Já
                &ldquo;work from home&rdquo; é trabalhar de casa.
            </Observation>

            <LessonSection id="trabalho" title="Vocabulário de trabalho" icon={Briefcase}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["job", "emprego, trabalho"],
                        ["company", "empresa"],
                        ["boss", "chefe"],
                        ["colleague / coworker", "colega de trabalho"],
                        ["meeting", "reunião"],
                        ["full-time / part-time", "período integral / meio período"],
                        ["work from home", "trabalhar de casa"],
                        ["start work / finish work", "começar / terminar o trabalho"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="estudo" title="Vocabulário de estudo" icon={GraduationCap}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["class", "aula"],
                        ["teacher / professor", "professor(a)"],
                        ["classmate", "colega de classe"],
                        ["homework", "lição de casa"],
                        ["exam", "prova"],
                        ["course", "curso"],
                        ["university / college", "universidade / faculdade"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="frases" title="Frases úteis">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["I work as a teacher.", "Eu trabalho como professor(a)."],
                        ["I work for a big company.", "Eu trabalho para uma empresa grande."],
                        ["I start at nine and finish at five.", "Eu começo às nove e termino às cinco."],
                        ["I have classes in the morning.", "Eu tenho aulas de manhã."],
                        ["I study design at the university.", "Eu estudo design na universidade."],
                        ["I have a meeting at ten.", "Eu tenho uma reunião às dez."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="Algumas expressões do português mudam em inglês. Veja erros comuns:"
                rows={[
                    ["My job is very tired.", "My job is very tiring.", "“Tired” descreve a pessoa (I’m tired). “Tiring” descreve o que cansa (a tiring job)."],
                    ["I make homework every night.", "I do homework every night.", "Com “homework”, usamos “do”."],
                    ["I study in the university.", "I study at the university.", "Para o local de estudo, o mais comum é “at”."],
                ]}
            />

            <CulturalNote>
                Em países de língua inglesa, é comum que as pessoas se apresentem pelo que fazem, então
                &ldquo;What do you do?&rdquo; aparece cedo nas conversas. Mesmo assim, quem prefere falar
                menos do trabalho pode mudar de assunto com educação. Também é comum chamar o chefe pelo
                primeiro nome.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como dizer “Eu trabalho meio período” em inglês?",
                        answer: "I work part-time.",
                    },
                    {
                        prompt: "Corrija: “My job is very tired.”",
                        answer: "My job is very tiring.",
                    },
                    {
                        prompt: "Corrija: “I make homework every night.”",
                        answer: "I do homework every night.",
                    },
                    {
                        prompt: "Como perguntar o que alguém estuda?",
                        answer: "What do you study?",
                    },
                    {
                        prompt: "Complete: I work ____ a teacher. (como)",
                        answer: "as. “I work as a teacher.”",
                    },
                    {
                        prompt: "Escreva três frases sobre o seu trabalho ou os seus estudos, com horários.",
                        answer: "Resposta pessoal. Um exemplo: “I work as a designer. I start at nine and finish at five. I study English in the evening.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}