import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import { modulesData } from "@/data/modulesData";
import { levelsData } from "@/data/levelsData";

/** Server Component: o h1 aparece no HTML inicial, sem esperar o JavaScript. */
export default function ModulosHero() {
    const firstModule = modulesData.find((m) => m.level === "basico") ?? modulesData[0];

    const levels = levelsData
        .map((level) => ({
            ...level,
            count: modulesData.filter((m) => m.level === level.id).length,
        }))
        .filter((level) => level.count > 0);

    return (
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-16 text-center">
            <div className="text-left">
                <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Módulos de estudo" }]} />
            </div>

            <h1 className="mt-10 text-4xl font-bold text-blue-800 mb-4">Módulos de estudo</h1>

            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Escolha seu nível, siga no seu ritmo e evolua um pouco todos os dias.
                Não importa onde você começa — o importante é continuar.
            </p>

            <p className="mt-2 text-sm text-gray-500">
                {modulesData.length} módulos em {levels.length} níveis
            </p>

            {/* Atalhos para cada nível */}
            <nav aria-label="Níveis" className="mt-6 flex flex-wrap justify-center gap-2">
                {levels.map((level) => (
                    <a
                        key={level.id}
                        href={`#nivel-${level.id}`}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${level.badge}`}
                    >
                        {level.label} · {level.count}
                    </a>
                ))}
            </nav>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {firstModule && (
                    <Link
                        href={firstModule.link}
                        className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Começar pelo primeiro módulo
                        <ArrowRight
                            className="h-4 w-4 transition group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>
                )}

                <Link
                    href="/niveis"
                    className="inline-flex items-center justify-center rounded-lg border border-blue-200 px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                    Entender os níveis
                </Link>
            </div>
        </section>
    );
}