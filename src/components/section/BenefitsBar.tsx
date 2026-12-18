import Link from "next/link";
import { Layers, Clock, Smartphone, Gamepad2 } from "lucide-react";

/**
 * Faixa de benefícios logo abaixo do hero.
 * Server Component: sem estado, sem framer-motion, 100% indexável.
 * Cada benefício leva a um destino diferente, para não repetir os links de módulos
 * (o hero e a seção de módulos logo abaixo já cuidam disso).
 */
const PLAY_STORE_HREF =
    "https://play.google.com/store/apps/details?id=br.com.englishstudyhub.countriesgame&utm_source=englishstudyhub&utm_medium=site&utm_campaign=benefits";

const BENEFITS = [
    {
        icon: Layers,
        title: "Organizado por nível",
        description: "Do iniciante ao avançado, com uma ordem clara de estudo.",
        href: "/niveis",
        cta: "Conhecer os níveis",
    },
    {
        icon: Clock,
        title: "No seu ritmo",
        description: "Lições curtas e objetivas, para estudar em qualquer horário.",
        href: "/metodo",
        cta: "Entender o método",
    },
    {
        icon: Gamepad2,
        title: "Aprenda jogando",
        description: "Fixe vocabulário e ortografia com o Countries Game.",
        href: "/countries-game",
        cta: "Conhecer o jogo",
    },
    {
        icon: Smartphone,
        title: "Também no app",
        description: "O Countries Game na Google Play: grátis, sem anúncios e sem cadastro.",
        href: PLAY_STORE_HREF,
        cta: "Baixar na Google Play",
    },
] as const;

const linkClass =
    "mt-auto text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function BenefitsBar() {
    return (
        <section
            aria-labelledby="benefits-title"
            className="border-y border-blue-100 bg-blue-50/60"
        >
            <div className="max-w-7xl mx-auto px-4 py-10">
                <h2 id="benefits-title" className="sr-only">
                    Por que estudar no EnglishStudyHub
                </h2>

                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {BENEFITS.map(({ icon: Icon, title, description, href, cta }) => {
                        // Links para fora do site abrem em nova aba
                        const external = href.startsWith("http");

                        return (
                            <li key={title} className="flex flex-col gap-3">
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                </span>

                                <div>
                                    <h3 className="font-semibold text-blue-900">{title}</h3>
                                    <p className="mt-1 text-sm text-gray-700">{description}</p>
                                </div>

                                {external ? (
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={linkClass}
                                    >
                                        {cta} →
                                        <span className="sr-only"> (abre em nova aba)</span>
                                    </a>
                                ) : (
                                    <Link href={href} className={linkClass}>
                                        {cta} →
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}