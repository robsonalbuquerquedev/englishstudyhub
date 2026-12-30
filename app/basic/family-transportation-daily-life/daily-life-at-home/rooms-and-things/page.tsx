import { Home, ListChecks } from "lucide-react";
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
const AFD = "/basic/personal-information-introductions/asking-for-directions";
const SLUG = "rooms-and-things";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda o vocabulário da casa em inglês: living room, kitchen, bedroom, bathroom, sofa, fridge e mais, com There is e There are, erros comuns e exercícios.",
});

const dialogue = [
    { speaker: "Bruno", text: "Welcome to my apartment!" },
    { speaker: "Alice", text: "Thanks! It's nice. Where's the kitchen?" },
    { speaker: "Bruno", text: "It's next to the living room." },
    { speaker: "Alice", text: "And where's your bedroom?" },
    { speaker: "Bruno", text: "It's at the end of the hall. There's a bed, a wardrobe and a desk." },
    { speaker: "Alice", text: "I love your sofa!" },
    { speaker: "Bruno", text: "Thanks! It's very comfortable." },
];

export default function RoomsAndThingsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-29"
            glossaryId="daily-life-at-home"
            intro="Aprenda o nome dos cômodos e dos objetos da casa e a descrever onde cada coisa fica."
            objectives={[
                "Conhecer o nome dos cômodos da casa",
                "Conhecer os móveis e objetos mais comuns de cada cômodo",
                "Descrever a casa com There is, There are e preposições de lugar",
                "Perceber diferenças de vocabulário entre os EUA e o Reino Unido",
            ]}
            takeaways={[
                "Cômodos: living room, kitchen, bedroom, bathroom, dining room e garden/yard.",
                "Use “There is” com uma coisa e “There are” com várias para descrever o que há em um cômodo.",
                "Use as preposições de lugar para dizer onde algo fica: next to, between, in front of.",
                "Apartment (EUA) e flat (Reino Unido) significam apartamento.",
            ]}
            related={[
                {
                    label: "Prepositions of Place",
                    href: `${AFD}/prepositions-of-place`,
                    description: "Revise next to, between, in front of e behind.",
                },
                {
                    label: "Places Around the City",
                    href: `${AFD}/places-around-the-city`,
                    description: "Revise There is e There are com lugares da cidade.",
                },
            ]}
        >
            <IntroCard title="A casa em inglês">
                <p>
                    Falar da rotina em casa começa pelo lugar: em que cômodo as coisas acontecem e o que
                    existe em cada um. Para isso, você precisa do vocabulário da casa.
                </p>
                <p>
                    Nesta lição, você vai aprender os cômodos, os móveis e os objetos mais comuns e vai
                    descrever a sua casa.
                </p>
            </IntroCard>

            <StorySection>
                Bruno recebe uma amiga no apartamento novo e faz um tour rápido. Ele diz onde fica a
                cozinha, onde é o quarto e o que tem nele. Com poucas palavras e as preposições certas, a
                amiga já se sente em casa.
            </StorySection>

            <DialogueSection
                lines={dialogue}
                translation={[
                    ["Welcome to my apartment!", "Bem-vinda ao meu apartamento!"],
                    ["Thanks! It’s nice. Where’s the kitchen?", "Obrigada! É bonito. Onde fica a cozinha?"],
                    ["It’s next to the living room.", "Fica ao lado da sala de estar."],
                    ["And where’s your bedroom?", "E onde fica o seu quarto?"],
                    ["It’s at the end of the hall. There’s a bed, a wardrobe and a desk.", "Fica no fim do corredor. Tem uma cama, um guarda-roupa e uma escrivaninha."],
                    ["I love your sofa!", "Eu adorei o seu sofá!"],
                    ["Thanks! It’s very comfortable.", "Obrigado! É muito confortável."],
                ]}
            >
                Repare em &ldquo;There&rsquo;s a bed, a wardrobe and a desk&rdquo;: &ldquo;There is&rdquo; (There&rsquo;s)
                lista o que existe no cômodo, e &ldquo;next to&rdquo; diz onde algo fica.
            </DialogueSection>

            <Observation>
                💡 <strong>Where&rsquo;s</strong> é a forma curta de <strong>where is</strong>. É muito
                comum na fala e em textos informais.
            </Observation>

            <LessonSection id="comodos" title="Cômodos" icon={Home}>
                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["living room", "sala de estar"],
                        ["kitchen", "cozinha"],
                        ["bedroom", "quarto"],
                        ["bathroom", "banheiro"],
                        ["dining room", "sala de jantar"],
                        ["hall / hallway", "corredor"],
                        ["garage", "garagem"],
                        ["garden / yard", "jardim / quintal"],
                        ["balcony", "varanda"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="objetos" title="O que há em cada cômodo" icon={ListChecks}>
                <LessonTable
                    headers={["Cômodo", "Objetos"]}
                    rows={[
                        ["kitchen", "fridge (geladeira), stove (fogão), oven (forno), microwave (micro-ondas), sink (pia)"],
                        ["bedroom", "bed (cama), wardrobe / closet (guarda-roupa), pillow (travesseiro), desk (escrivaninha)"],
                        ["bathroom", "shower (chuveiro), toilet (vaso sanitário), mirror (espelho), towel (toalha)"],
                        ["living room", "sofa (sofá), TV (televisão), bookshelf (estante), lamp (luminária)"],
                    ]}
                />
            </LessonSection>

            <LessonSection id="descrevendo" title="Descrevendo a casa">
                <LessonTable
                    headers={["Frase", "Em português"]}
                    rows={[
                        ["There is a sofa in the living room.", "Tem um sofá na sala de estar."],
                        ["There are two bedrooms.", "Tem dois quartos."],
                        ["The lamp is next to the bed.", "A luminária fica ao lado da cama."],
                        ["The kitchen is on the left.", "A cozinha fica à esquerda."],
                        ["My house is small but cozy.", "A minha casa é pequena, mas aconchegante."],
                    ]}
                />
            </LessonSection>

            <MindTheGap
                intro="As estruturas de “tem” e de lugar mudam do português para o inglês. Veja erros comuns:"
                rows={[
                    ["I live in a apartment.", "I live in an apartment.", "Use an antes de som de vogal."],
                    ["There have a sofa in the living room.", "There is a sofa in the living room.", "“Tem” em inglês é “there is” ou “there are”, e não “have”."],
                    ["The kitchen is in the left.", "The kitchen is on the left.", "Para esquerda e direita, use “on”."],
                ]}
            />

            <CulturalNote>
                Algumas palavras da casa variam entre os países: <strong>apartment</strong> (EUA) e{" "}
                <strong>flat</strong> (Reino Unido); <strong>closet</strong> (EUA) e{" "}
                <strong>wardrobe</strong> (Reino Unido); <strong>yard</strong> (EUA) e{" "}
                <strong>garden</strong> (Reino Unido). E atenção: o <strong>first floor</strong> nos
                Estados Unidos é o térreo, mas no Reino Unido é o andar acima do térreo.
            </CulturalNote>

            <LessonExercises
                items={[
                    {
                        prompt: "Como se diz “sala de estar” em inglês?",
                        answer: "Living room.",
                    },
                    {
                        prompt: "Corrija: “I live in a apartment.”",
                        answer: "I live in an apartment.",
                    },
                    {
                        prompt: "Corrija: “There have a sofa in the living room.”",
                        answer: "There is a sofa in the living room.",
                    },
                    {
                        prompt: "Complete: The lamp is ____ to the bed. (ao lado)",
                        answer: "next. “The lamp is next to the bed.”",
                    },
                    {
                        prompt: "Qual é a diferença entre apartment e flat?",
                        answer: "São a mesma coisa: apartment é mais usado nos EUA, e flat, no Reino Unido.",
                    },
                    {
                        prompt: "Escreva duas frases descrevendo o seu quarto com There is ou There are.",
                        answer: "Resposta pessoal. Um exemplo: “There is a bed next to the window. There are two shelves on the wall.”",
                    },
                ]}
            />
        </LessonLayout>
    );
}