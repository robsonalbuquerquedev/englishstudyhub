import Link from "next/link";
import {
    ArrowRight,
    Download,
    Shuffle,
    Flag,
    Puzzle,
    Lightbulb,
    Map as MapIcon,
    Trophy,
} from "lucide-react";

/**
 * Link do app na Google Play. O utm identifica no analytics os downloads vindos do site.
 */
const APP_DOWNLOAD_HREF =
    "https://play.google.com/store/apps/details?id=br.com.englishstudyhub.countriesgame&utm_source=englishstudyhub&utm_medium=site&utm_campaign=home";

const FEATURES = [
    {
        icon: Shuffle,
        title: "Anagramas",
        description: "Decifre as letras embaralhadas e escreva o país em inglês.",
    },
    {
        icon: Flag,
        title: "Bandeiras",
        description: "Veja a bandeira e escreva o nome do país em inglês.",
    },
    {
        icon: Puzzle,
        title: "Criptograma",
        description: "Cada símbolo esconde uma letra. Use as dicas e descubra os países.",
    },
    {
        icon: Lightbulb,
        title: "Dicas por nível",
        description: "Travou? As dicas aparecem aos poucos e mudam conforme a dificuldade.",
    },
    {
        icon: MapIcon,
        title: "Treino por continente",
        description: "Escolha um, vários ou todos os continentes e consulte a lista de países.",
    },
    {
        icon: Trophy,
        title: "Ranking, histórico e gráficos",
        description: "Compare seus resultados e acompanhe sua evolução ao longo do tempo.",
    },
] as const;

/** Ilustração decorativa: BRAZIL embaralhado em ZLIBRA. */
const SCRAMBLED = ["Z", "L", "I", "B", "R", "A"] as const;

type Props = {
    /** Esconde o botão "Como funciona" (usado na própria página /countries-game). */
    hideDetailsLink?: boolean;
};

export default function CountriesGameSection({ hideDetailsLink = false }: Props) {
    return (
        <section
            aria-labelledby="countries-game-title"
            className="max-w-7xl mx-auto mt-24 px-4"
        >
            <div className="grid items-center gap-10 rounded-2xl border border-blue-100 bg-white p-6 shadow-md md:grid-cols-[1.2fr_0.8fr] md:p-10">
                {/* Texto */}
                <div className="text-center md:text-left">
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                        Para praticar no celular
                    </p>

                    <h2
                        id="countries-game-title"
                        className="mt-2 text-3xl font-bold text-blue-900"
                    >
                        Countries Game: memorize os países em inglês jogando
                    </h2>

                    <p className="mt-3 text-gray-700">
                        O Countries Game é o aplicativo que complementa os estudos aqui no
                        site. São três jogos com 194 países, em anagramas, bandeiras e
                        criptogramas, para fixar o vocabulário e a ortografia dos nomes em
                        inglês de forma leve e interativa. Ideal para estudar em pequenos
                        intervalos do dia.
                    </p>

                    <ul className="mt-6 grid gap-4 text-left sm:grid-cols-2">
                        {FEATURES.map(({ icon: Icon, title, description }) => (
                            <li key={title} className="flex items-start gap-3">
                                <span className="mt-0.5 rounded-lg bg-blue-100 p-2 text-blue-700">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span>
                                    <span className="block font-semibold text-blue-900">{title}</span>
                                    <span className="block text-sm text-gray-600">{description}</span>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 text-sm text-gray-600">
                        O app é gratuito, sem anúncios e sem cadastro. Funciona sem internet,
                        tem tema claro e escuro, e seus dados ficam apenas no seu aparelho.
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                        <Link
                            href={APP_DOWNLOAD_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            <Download className="h-5 w-5" aria-hidden="true" />
                            Baixar o app
                        </Link>

                        {!hideDetailsLink && (
                            <Link
                                href="/countries-game"
                                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-5 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                                Como funciona
                                <ArrowRight
                                    className="h-4 w-4 transition group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        )}
                    </div>

                    <p className="mt-4 text-sm text-gray-600">
                        Quer ir além dos países?{" "}
                        <Link
                            href="/glossario"
                            className="font-semibold text-blue-700 underline-offset-4 hover:underline"
                        >
                            Veja os glossários por tema
                        </Link>
                        .
                    </p>
                </div>

                {/* Ilustração */}
                <div
                    role="img"
                    aria-label="Exemplo de anagrama do jogo: as letras Z, L, I, B, R, A formam a palavra Brazil"
                    className="rounded-2xl bg-blue-50 p-6 text-center"
                >
                    <div aria-hidden="true">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                            Qual é o país?
                        </p>

                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                            {SCRAMBLED.map((letter, i) => (
                                <span
                                    key={`${letter}-${i}`}
                                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-xl font-bold text-blue-900 shadow"
                                >
                                    {letter}
                                </span>
                            ))}
                        </div>

                        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-gray-700 shadow-sm">
                            <Lightbulb className="h-4 w-4 text-yellow-500" />
                            Dica: fica na América do Sul
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}