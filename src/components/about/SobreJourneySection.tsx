import Link from "next/link";
import { BookOpen, TrendingUp, Layers, ArrowRight } from "lucide-react";

const CARDS = [
    {
        icon: BookOpen,
        title: "Estudo diário",
        text: "O foco está na constância. Um pouco todos os dias vale mais do que longos períodos sem estudar.",
        href: "/metodo",
        cta: "Conheça o método",
    },
    {
        icon: TrendingUp,
        title: "Evolução contínua",
        text: "Conforme novos conceitos são aprendidos, o conteúdo é ajustado, melhorado e expandido.",
        href: "/modulos",
        cta: "Veja os módulos",
    },
    {
        icon: Layers,
        title: "Conteúdo por módulos",
        text: "A plataforma é organizada em níveis: básico, intermediário e avançado, respeitando o ritmo de cada estudante.",
        href: "/niveis",
        cta: "Entenda os níveis",
    },
] as const;

export default function SobreJourneySection() {
    return (
        <section aria-labelledby="como-funciona" className="max-w-6xl mx-auto px-6 pb-24">
            <div className="text-center mb-14">
                <h2 id="como-funciona" className="text-3xl font-bold text-blue-800 mb-4">
                    Como o EnglishStudyHub funciona
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Este projeto não nasceu pronto. Ele evolui com estudo,
                    prática e pequenos avanços diários.
                </p>
            </div>

            <ul className="grid gap-8 md:grid-cols-3">
                {CARDS.map(({ icon: Icon, title, text, href, cta }) => (
                    <li
                        key={title}
                        className="flex flex-col bg-white border border-blue-100 rounded-xl p-6 shadow-sm"
                    >
                        <Icon className="text-blue-700 mb-4" size={32} aria-hidden="true" />
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
                        <p className="text-gray-700 leading-relaxed">{text}</p>

                        <Link
                            href={href}
                            className="group mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            {cta}
                            <ArrowRight
                                className="h-4 w-4 transition group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}