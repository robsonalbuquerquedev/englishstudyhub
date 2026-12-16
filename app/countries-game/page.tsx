import type { Metadata } from "next";
import Link from "next/link";
import CountriesGameSection from "@/components/section/CountriesGameSection";

export const metadata: Metadata = {
    title: "Countries Game: aprenda os países em inglês jogando",
    description:
        "App gratuito, sem anúncios, com anagramas, bandeiras e criptogramas para memorizar o nome dos 194 países em inglês e treinar a ortografia.",
    alternates: { canonical: "/countries-game" },
};

const GAMES = [
    {
        title: "Anagramas",
        text: "As letras do país aparecem embaralhadas. Monte o nome em inglês, usando as dicas se precisar. Há o modo Classic (3 vidas) e o Free Practice (vidas infinitas).",
    },
    {
        title: "Bandeiras",
        text: "Uma bandeira aparece na tela e você escreve o nome do país em inglês. Funciona com os mesmos modos, níveis e dicas dos anagramas.",
    },
    {
        title: "Criptograma",
        text: "Cada símbolo esconde uma letra, e o mesmo símbolo é sempre a mesma letra. Com a dica de cada país, descubra todas as palavras. Há três níveis: fácil, médio e difícil.",
    },
] as const;

const HINTS = [
    { level: "Fácil (até 6 letras)", hints: "Continente · letra inicial · nome em português · metade das letras" },
    { level: "Médio (7 a 10 letras)", hints: "Continente · letra inicial · nome em português · uma letra a cada três" },
    { level: "Difícil (mais de 10 letras)", hints: "Continente · letra inicial · capital · início e fim de cada palavra" },
] as const;

const FAQ = [
    {
        q: "O app é gratuito?",
        a: "Sim. É gratuito, não tem anúncios e não pede cadastro.",
    },
    {
        q: "Preciso de internet para jogar?",
        a: "Não. O jogo funciona sem internet.",
    },
    {
        q: "O app guarda meus dados?",
        a: "Suas partidas ficam salvas apenas no seu aparelho. O app não envia dados para servidores.",
    },
    {
        q: "Posso treinar só um continente?",
        a: "Sim. Escolha um, vários ou todos os continentes antes de começar. Também há uma tela para consultar os países, as capitais e os nomes em português.",
    },
] as const;

export default function CountriesGamePage() {
    return (
        <main className="pb-24">
            <CountriesGameSection hideDetailsLink />

            {/* Como funciona */}
            <section aria-labelledby="como-funciona" className="max-w-5xl mx-auto mt-16 px-4">
                <h2 id="como-funciona" className="text-2xl font-bold text-blue-900">
                    Como funciona
                </h2>
                <p className="mt-2 text-gray-700">
                    Escolha o jogo, os continentes e a dificuldade. A cada rodada, você tem até
                    4 dicas, reveladas uma de cada vez. Ao responder, o app mostra o país com a
                    tradução, a capital e o continente.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {GAMES.map(({ title, text }) => (
                        <article
                            key={title}
                            className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
                        >
                            <h3 className="font-semibold text-blue-900">{title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Dicas */}
            <section aria-labelledby="dicas" className="max-w-5xl mx-auto mt-12 px-4">
                <h2 id="dicas" className="text-2xl font-bold text-blue-900">
                    Dicas que acompanham a dificuldade
                </h2>
                <p className="mt-2 text-gray-700">
                    Quanto maior o nome do país, mais econômicas ficam as dicas.
                </p>
                <ul className="mt-4 grid gap-3">
                    {HINTS.map(({ level, hints }) => (
                        <li
                            key={level}
                            className="rounded-lg border border-blue-100 bg-white p-4 text-sm"
                        >
                            <span className="block font-semibold text-blue-900">{level}</span>
                            <span className="text-gray-600">{hints}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-sm text-gray-600">
                    Se você treinar apenas um continente, a Dica 1 deixa de mostrar o continente
                    e passa a mostrar a capital (ou o nome em português, nos nomes difíceis).
                </p>
            </section>

            {/* Disponibilidade */}
            <section
                id="app"
                aria-labelledby="disponibilidade"
                className="max-w-5xl mx-auto mt-12 px-4 scroll-mt-24"
            >
                <h2 id="disponibilidade" className="text-2xl font-bold text-blue-900">
                    Onde baixar
                </h2>
                <p className="mt-2 text-gray-700">
                    O Countries Game já está disponível na Google Play. Baixe grátis e comece a
                    treinar os países em inglês agora mesmo.
                </p>
                <a
                    href="https://play.google.com/store/apps/details?id=br.com.englishstudyhub.countriesgame&utm_source=englishstudyhub&utm_medium=site&utm_campaign=countries-game"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Baixar na Google Play
                </a>
            </section>

            {/* Perguntas frequentes */}
            <section aria-labelledby="faq" className="max-w-5xl mx-auto mt-12 px-4">
                <h2 id="faq" className="text-2xl font-bold text-blue-900">
                    Perguntas frequentes
                </h2>
                <dl className="mt-4 grid gap-4">
                    {FAQ.map(({ q, a }) => (
                        <div key={q} className="rounded-lg border border-blue-100 bg-white p-4">
                            <dt className="font-semibold text-blue-900">{q}</dt>
                            <dd className="mt-1 text-sm text-gray-600">{a}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-6 text-sm text-gray-600">
                    Leia a{" "}
                    <Link
                        href="/politica-de-privacidade-countries-game"
                        className="font-semibold text-blue-700 underline-offset-4 hover:underline"
                    >
                        política de privacidade do app
                    </Link>
                    .
                </p>
            </section>
        </main>
    );
}