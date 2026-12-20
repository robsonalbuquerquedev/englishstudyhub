import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { modulesData } from "@/data/modulesData";
import { levelsData } from "@/data/levelsData";
import { moduleIcons } from "@/components/icons/modulesIcons";
import ModuleLink from "@/components/modules/ModuleLink";

/**
 * Campos opcionais para enriquecer os cards.
 * Adicione-os aos itens de modulesData aos poucos: o que não existir simplesmente não aparece.
 */
type ModuleItem = (typeof modulesData)[number] & {
    description?: string;
    lessonsCount?: number;
    duration?: string; // ex.: "2 h"
};

/** Catálogo completo, em ordem de estudo. Server Component: tudo fica no HTML. */
export default function CardModuleFull() {
    const modules = modulesData as ModuleItem[];

    const groups = levelsData
        .map((level) => ({
            ...level,
            items: modules.filter((m) => m.level === level.id),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <section className="max-w-6xl mx-auto px-6 pb-24 space-y-16">
            {groups.map((group, groupIndex) => (
                <section
                    key={group.id}
                    id={`nivel-${group.id}`}
                    aria-labelledby={`titulo-${group.id}`}
                    className="scroll-mt-24"
                >
                    {/* Cabeçalho do nível */}
                    <div className="mb-8">
                        <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${group.badge}`}
                        >
                            {group.items.length} {group.items.length === 1 ? "módulo" : "módulos"}
                        </span>

                        <h2
                            id={`titulo-${group.id}`}
                            className="mt-2 text-3xl font-bold text-blue-900"
                        >
                            Nível {group.label}: {group.headline}
                        </h2>

                        <p className="mt-2 max-w-3xl text-gray-600">{group.intro}</p>

                        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Foco do nível ${group.label}`}>
                            {group.focus.map((item) => (
                                <li
                                    key={item}
                                    className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-blue-800"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <p className="mt-4">
                            <Link
                                href={`/niveis#${group.id}`}
                                className="group inline-flex items-center gap-1 text-sm font-semibold text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                                Entenda o nível {group.label}
                                <ArrowRight
                                    className="h-4 w-4 transition group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </p>
                    </div>

                    {/* Módulos do nível, numerados na ordem de estudo */}
                    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((module, index) => {
                            const Icon = moduleIcons[module.icon];
                            const isStartHere = groupIndex === 0 && index === 0;

                            return (
                                <li key={module.link}>
                                    <ModuleLink href={module.link}>
                                        <article className="group relative h-full rounded-xl bg-white p-6 shadow-md flex flex-col gap-4 transition hover:shadow-lg hover:-translate-y-1">
                                            {isStartHere && (
                                                <span className="absolute -top-3 right-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow">
                                                    Comece por aqui
                                                </span>
                                            )}

                                            <div className="flex items-center justify-between">
                                                <Icon className="h-7 w-7 text-blue-600" aria-hidden="true" />
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${group.badge}`}
                                                >
                                                    Módulo {String(index + 1).padStart(2, "0")} de{" "}
                                                    {String(group.items.length).padStart(2, "0")}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-semibold text-blue-900">
                                                {module.title}
                                            </h3>

                                            {module.description && (
                                                <p className="text-sm text-gray-600">{module.description}</p>
                                            )}

                                            {(module.lessonsCount || module.duration) && (
                                                <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                                                    {module.lessonsCount ? (
                                                        <span className="inline-flex items-center gap-1">
                                                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                                            {module.lessonsCount}{" "}
                                                            {module.lessonsCount === 1 ? "tópico" : "tópicos"}
                                                        </span>
                                                    ) : null}
                                                    {module.duration ? (
                                                        <span className="inline-flex items-center gap-1">
                                                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                                            {module.duration}
                                                        </span>
                                                    ) : null}
                                                </p>
                                            )}

                                            <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-blue-700">
                                                Estudar módulo
                                                <ArrowRight
                                                    className="h-4 w-4 transition group-hover:translate-x-1"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </article>
                                    </ModuleLink>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            ))}
        </section>
    );
}