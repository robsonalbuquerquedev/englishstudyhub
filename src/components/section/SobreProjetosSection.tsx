import Link from "next/link";
import { ArrowRight, BookOpen, Gamepad2, GraduationCap } from "lucide-react";

const PROJECTS = [
    {
        icon: Gamepad2,
        title: "Countries Game",
        text: "O aplicativo que complementa os estudos: um jogo gratuito para memorizar os nomes dos países em inglês e treinar a ortografia.",
        href: "/countries-game",
        cta: "Conhecer o jogo",
    },
    {
        icon: GraduationCap,
        title: "Professoras parceiras",
        text: "Professoras de inglês que recomendam o Countries Game aos seus alunos e divulgam o seu trabalho aqui no site.",
        href: "/professoras",
        cta: "Conhecer as professoras",
    },
    {
        icon: BookOpen,
        title: "Glossário",
        text: "O vocabulário de todas as aulas reunido em um só lugar, com tradução e busca.",
        href: "/glossario",
        cta: "Abrir o glossário",
    },
] as const;

export default function SobreProjetosSection() {
    return (
        <section aria-labelledby="mais-do-projeto" className="max-w-6xl mx-auto px-6 pb-24">
            <div className="text-center mb-14">
                <h2 id="mais-do-projeto" className="text-3xl font-bold text-blue-800 mb-4">
                    Mais do que um site
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Além dos módulos, o EnglishStudyHub reúne outras formas de estudar e praticar.
                </p>
            </div>

            <ul className="grid gap-8 md:grid-cols-3">
                {PROJECTS.map(({ icon: Icon, title, text, href, cta }) => (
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