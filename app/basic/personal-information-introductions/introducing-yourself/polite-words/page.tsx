import { BookText, ListChecks, MessageCircle } from "lucide-react";
import LessonLayout, { buildLessonMetadata } from "@/components/lesson/LessonLayout";
import LessonExercises from "@/components/lesson/LessonExercises";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

const HUB = "/basic/personal-information-introductions/introducing-yourself";
const SLUG = "polite-words";

export const metadata = buildLessonMetadata({
    hubLink: HUB,
    slug: SLUG,
    description:
        "Aprenda palavras de cortesia em inglês: please, thank you, excuse me e sorry. Veja quando usar cada uma, como responder a um agradecimento e pratique.",
});

const dialogue03 = [
    { speaker: "Sarah", text: "Excuse me, can you help me?" },
    { speaker: "Mark", text: "Of course! What do you need?" },
    { speaker: "Sarah", text: "Thank you very much." },
    { speaker: "Mark", text: "You're welcome!" },
];

export default function PoliteWordsPage() {
    return (
        <LessonLayout
            hubLink={HUB}
            slug={SLUG}
            updatedAt="2026-12-26"
            glossaryId="introducing-yourself"
            intro="Aprenda palavras e expressões simples que tornam sua comunicação em inglês mais educada, natural e respeitosa."
            objectives={[
                "Aprender palavras de cortesia usadas no dia a dia",
                "Entender quando usar expressões educadas em inglês",
                "Diferenciar “Excuse me” de “Sorry”",
                "Soar mais natural e respeitoso em conversas simples",
            ]}
            takeaways={[
                "Palavras de cortesia deixam pedidos e conversas mais agradáveis.",
                "“Excuse me” serve para chamar a atenção ou pedir licença. “Sorry” serve para pedir desculpas.",
                "A resposta mais comum a “Thank you” é “You’re welcome”. “No problem” e “My pleasure” também funcionam.",
                "“Please” pode aparecer no começo ou no final da frase, sem mudar o significado.",
            ]}
            related={[
                {
                    label: "The Verb To Be in Real Life",
                    href: `${HUB}/verb-to-be`,
                    description: "“You’re welcome” e “I’m sorry” usam o verbo to be. Veja como ele funciona.",
                },
                {
                    label: "Subject Pronouns Made Simple",
                    href: `${HUB}/subject-pronouns`,
                    description: "Entenda o I, o you e os outros pronomes que aparecem nas frases.",
                },
                // Os dois links abaixo aparecem automaticamente quando esses tópicos forem publicados.
                {
                    label: "Asking for and Giving Directions",
                    href: "/basic/personal-information-introductions/asking-for-directions",
                    description: "Use “Excuse me” para pedir ajuda e informações na rua.",
                },
                {
                    label: "Eating Out and Ordering Food",
                    href: "/basic/restaurants-health-leisure/eating-out-and-ordering-food",
                    description: "Pedidos educados em restaurantes e cafés, com “please” e “thank you”.",
                },
            ]}
        >
            {/* Conteúdo introdutório */}
            <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
                <h2 className="text-xl font-bold text-blue-700 mb-3">
                    Pequenas palavras, grande diferença
                </h2>

                <p className="text-gray-700 leading-relaxed mb-2">
                    Em inglês, palavras educadas são muito importantes. Mesmo frases
                    curtas podem soar rudes se não usarmos expressões de cortesia como
                    &ldquo;please&rdquo; ou &ldquo;thank you&rdquo;.
                </p>

                <p className="text-gray-700 leading-relaxed">
                    A boa notícia é que essas palavras são fáceis de aprender e aparecem
                    o tempo todo em conversas do cotidiano.
                </p>
            </section>

            {/* Story */}
            <section aria-labelledby="story" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <BookText className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="story" className="text-2xl font-semibold text-blue-700">
                        Story
                    </h2>
                </div>

                <p className="text-gray-700 leading-relaxed mt-6">
                    Imagine pedir ajuda em um lugar novo. Ao dizer &ldquo;Excuse me&rdquo; antes de
                    falar, a outra pessoa já percebe que você está sendo educado e
                    respeitoso.
                </p>
            </section>

            {/* Dialogue */}
            <section aria-labelledby="dialogue" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <MessageCircle className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="dialogue" className="text-2xl font-semibold text-blue-700">
                        Dialogue
                    </h2>
                </div>

                <DialogueBox lines={dialogue03} />

                <p className="mt-6 text-gray-700 leading-relaxed">
                    Repare na ordem: Sarah chama a atenção com &ldquo;Excuse me&rdquo;, pede ajuda,
                    agradece com &ldquo;Thank you very much&rdquo; e Mark responde com &ldquo;You’re welcome&rdquo;.
                    Essas quatro frases cobrem boa parte das situações de cortesia do dia a dia.
                </p>

                <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">
                    O diálogo em português
                </h3>

                <LessonTable
                    headers={["Em inglês", "Em português"]}
                    rows={[
                        ["Excuse me, can you help me?", "Com licença, você pode me ajudar?"],
                        ["Of course! What do you need?", "Claro! Do que você precisa?"],
                        ["Thank you very much.", "Muito obrigada."],
                        ["You’re welcome!", "De nada!"],
                    ]}
                />
            </section>

            {/* Observação */}
            <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
                Usar palavras educadas não deixa a conversa mais formal — deixa mais
                agradável.
            </p>

            {/* Tabela de palavras */}
            <section aria-labelledby="palavras" className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="text-blue-600 w-6 h-6" aria-hidden="true" />
                    <h2 id="palavras" className="text-2xl font-semibold text-blue-700">
                        Palavras educadas mais comuns
                    </h2>
                </div>

                <LessonTable
                    headers={["Polite word", "Uso em português"]}
                    rows={[
                        ["Please", "Usado para pedir algo de forma educada"],
                        ["Thank you", "Usado para agradecer"],
                        ["Thanks", "Forma mais informal de agradecer"],
                        ["You’re welcome", "Resposta a um agradecimento"],
                        ["Excuse me", "Para chamar atenção ou pedir licença"],
                        ["Sorry", "Para pedir desculpas"],
                    ]}
                />
            </section>

            {/* Agradecer e responder */}
            <section aria-labelledby="agradecer" className="mb-10">
                <h2 id="agradecer" className="text-2xl font-semibold text-blue-700 mb-3">
                    Agradecendo e respondendo
                </h2>

                <LessonTable
                    headers={["Expressão", "Quando usar"]}
                    rows={[
                        ["Thanks", "Informal, entre amigos e no dia a dia"],
                        ["Thank you", "Neutra, serve em quase todas as situações"],
                        ["Thank you very much", "Mais enfática, para agradecer de verdade"],
                        ["You’re welcome", "A resposta mais comum a um agradecimento"],
                        ["No problem", "Resposta informal: “sem problema”"],
                        ["My pleasure", "Resposta educada: “foi um prazer ajudar”"],
                    ]}
                />
            </section>

            {/* Excuse me ou Sorry */}
            <section aria-labelledby="excuse-sorry" className="mb-10">
                <h2 id="excuse-sorry" className="text-2xl font-semibold text-blue-700 mb-3">
                    &ldquo;Excuse me&rdquo; ou &ldquo;Sorry&rdquo;?
                </h2>

                <p className="text-gray-700 leading-relaxed mb-4">
                    Em português, usamos &ldquo;desculpa&rdquo; e &ldquo;com licença&rdquo; em
                    situações parecidas. Em inglês, cada expressão tem o seu momento:
                </p>

                <LessonTable
                    headers={["Expressão", "Quando usar", "Exemplo"]}
                    rows={[
                        ["Excuse me", "Chamar a atenção, pedir passagem ou interromper com educação", "Excuse me, where is the bathroom?"],
                        ["Sorry / I’m sorry", "Pedir desculpas depois de um erro ou de esbarrar em alguém", "Sorry! I didn’t see you."],
                    ]}
                />
            </section>

            {/* Pedidos educados */}
            <section aria-labelledby="pedidos" className="mb-10">
                <h2 id="pedidos" className="text-2xl font-semibold text-blue-700 mb-3">
                    Como fazer um pedido educado
                </h2>

                <p className="text-gray-700 leading-relaxed mb-3">
                    Um bom modelo é juntar três partes: chamar a atenção, fazer o pedido e fechar
                    com &ldquo;please&rdquo;.
                </p>

                <p className="rounded-xl border-2 border-dashed border-blue-300 bg-white p-4 text-center font-semibold text-blue-800">
                    Excuse me, can I have ______, please?
                </p>

                <p className="mt-3 text-sm text-gray-700">
                    Exemplo: &ldquo;Excuse me, can I have some water, please?&rdquo;
                </p>
            </section>

            {/* MIND THE GAP */}
            <section
                aria-labelledby="mind-the-gap"
                className="bg-yellow-50 border border-yellow-300 p-5 rounded-xl shadow text-gray-800 mb-10"
            >
                <h2 id="mind-the-gap" className="font-semibold text-lg text-yellow-800 mb-2">
                    Mind the Gap
                </h2>

                <p className="leading-relaxed text-sm mb-4">
                    Diferente do português, em inglês &ldquo;please&rdquo; pode aparecer no começo ou
                    no final da frase, sem mudar o significado. Veja também alguns erros comuns:
                </p>

                <LessonTable
                    headers={["Evite", "Prefira", "Por quê"]}
                    rows={[
                        ["Give me a glass of water.", "Can I have a glass of water, please?", "Pedidos diretos, sem palavras de cortesia, podem soar ríspidos."],
                        ["Excuse me! (depois de esbarrar em alguém)", "Sorry!", "Ao esbarrar em alguém, o mais comum é pedir desculpas com “Sorry”."],
                        ["Thanks you.", "Thank you. / Thanks.", "Use uma das duas formas e não misture “thanks” com “you”."],
                    ]}
                />
            </section>

            {/* CULTURAL NOTE */}
            <section
                aria-labelledby="cultural-note"
                className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow mb-10"
            >
                <h2 id="cultural-note" className="text-blue-800 font-semibold text-lg mb-3">
                    Cultural Note
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">
                    Em países de língua inglesa, usar palavras educadas é esperado até em
                    situações rápidas, como pedir informação na rua ou comprar algo.
                </p>
            </section>

            {/* Exercícios */}
            <LessonExercises
                items={[
                    {
                        prompt: "Qual expressão usar para chamar a atenção de alguém na rua?",
                        answer: "Excuse me.",
                    },
                    {
                        prompt: "Você esbarrou em alguém sem querer. O que você diz?",
                        answer: "Sorry! (ou “I’m sorry!”)",
                    },
                    {
                        prompt: "Alguém diz “Thank you!”. Cite duas respostas possíveis.",
                        answer: "You’re welcome. / No problem. / My pleasure. (qualquer duas delas)",
                    },
                    {
                        prompt: "Reescreva de forma educada: “Give me a glass of water.”",
                        answer: "Can I have a glass of water, please?",
                    },
                    {
                        prompt: "Corrija: “Thanks you.”",
                        answer: "Thank you. ou Thanks. Use uma das duas formas.",
                    },
                    {
                        prompt: "Mostre duas posições possíveis para “please” na frase “Sit down”.",
                        answer: "Please sit down. / Sit down, please.",
                    },
                ]}
            />
        </LessonLayout>
    );
}