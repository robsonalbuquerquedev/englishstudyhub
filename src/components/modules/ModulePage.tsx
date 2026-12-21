import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ModuleIntroView from "@/components/modules/ModuleIntroView";
import { modulesData } from "@/data/modulesData";
import { levelsData } from "@/data/levelsData";
import type { ModuleContent } from "@/data/moduleTopics";
import { findTopicHub } from "@/data/topicHubs";

/** Título, descrição e canonical da página do módulo, a partir dos dados. */
export function buildModuleMetadata(content: ModuleContent): Metadata {
    const levelId = modulesData.find((m) => m.link === content.link)?.level;
    const level = levelsData.find((l) => l.id === levelId);

    // Módulo cujos tópicos estão todos "em breve" ainda não tem conteúdo próprio: não indexar.
    // Assim que um tópico for para "ready", o módulo passa a ser indexado automaticamente.
    const allSoon =
        content.topics.length > 0 &&
        content.topics.every((topic) => findTopicHub(topic.link)?.status === "soon");

    return {
        title: `${content.title}${level ? ` · Nível ${level.label}` : ""} | English Study Hub`,
        description: content.description,
        alternates: { canonical: content.link },
        robots: allSoon ? { index: false, follow: true } : undefined,
    };
}

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

const cardClass =
    "group flex flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

/** Server Component: breadcrumb, conteúdo do módulo e navegação para os módulos vizinhos. */
export default function ModulePage({ content }: { content: ModuleContent }) {
    const index = modulesData.findIndex((m) => m.link === content.link);
    const prev = index > 0 ? modulesData[index - 1] : undefined;
    const next = index >= 0 && index < modulesData.length - 1 ? modulesData[index + 1] : undefined;

    return (
        <>
            <div className="max-w-6xl mx-auto px-6 pt-8">
                <Breadcrumb
                    items={[
                        { label: "Início", href: "/" },
                        { label: "Módulos", href: "/modulos" },
                        { label: content.title },
                    ]}
                />
            </div>

            <ModuleIntroView content={content} />

            {/* Continue estudando */}
            <nav aria-label="Outros módulos" className="max-w-6xl mx-auto px-6 pb-20">
                <div className="grid gap-4 sm:grid-cols-2">
                    {prev ? (
                        <Link href={prev.link} className={cardClass}>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                <ArrowLeft
                                    className="h-4 w-4 transition group-hover:-translate-x-1"
                                    aria-hidden="true"
                                />
                                Módulo anterior
                            </span>
                            <span className="mt-1 font-semibold text-blue-900">{prev.title}</span>
                        </Link>
                    ) : (
                        <div />
                    )}

                    {next ? (
                        <Link href={next.link} className={`${cardClass} sm:items-end sm:text-right`}>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                Próximo módulo
                                <ArrowRight
                                    className="h-4 w-4 transition group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </span>
                            <span className="mt-1 font-semibold text-blue-900">{next.title}</span>
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>

                <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-gray-600">
                    <Link href="/modulos" className={linkClass}>
                        Todos os módulos
                    </Link>
                    <span aria-hidden="true">·</span>
                    <Link href="/glossario" className={linkClass}>
                        Glossário
                    </Link>
                    <span aria-hidden="true">·</span>
                    <Link href="/niveis" className={linkClass}>
                        Níveis
                    </Link>
                    <span aria-hidden="true">·</span>
                    <Link href="/metodo" className={linkClass}>
                        Método de estudo
                    </Link>
                </p>
            </nav>
        </>
    );
}