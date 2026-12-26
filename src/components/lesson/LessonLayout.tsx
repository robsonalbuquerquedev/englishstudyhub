import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Check, Target } from "lucide-react";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ETecCredits from "@/components/shared/ETecCredits";
import { moduleContents } from "@/data/moduleTopics";
import { findTopicHub, getTopicHub, topicHubs } from "@/data/topicHubs";

/** TODO: se preferir, mova para uma variável de ambiente (NEXT_PUBLIC_SITE_URL). */
const SITE_URL = "https://englishstudyhub.com.br";
const AUTHOR_NAME = "Robson Albuquerque";

export type LessonRelatedLink = {
    label: string;
    href: string;
    description?: string;
};

/** Título e posição da aula, a partir de topicHubs.ts (fonte única da ordem das aulas). */
function getLesson(hubLink: string, slug: string) {
    const hub = getTopicHub(hubLink);
    const index = hub.lessons.findIndex((l) => l.slug === slug);
    if (index < 0) {
        throw new Error(`Aula "${slug}" não encontrada no hub "${hubLink}" (src/data/topicHubs.ts).`);
    }
    return { hub, index, lesson: hub.lessons[index] };
}

/** Links para páginas "em breve" não aparecem na aula: seria levar o leitor a uma página vazia. */
function isComingSoon(href: string): boolean {
    const hub = topicHubs.find((h) => href === h.link || href.startsWith(`${h.link}/`));
    return hub?.status === "soon";
}

export function buildLessonMetadata({
    hubLink,
    slug,
    description,
}: {
    hubLink: string;
    slug: string;
    description: string;
}): Metadata {
    const { hub, lesson } = getLesson(hubLink, slug);

    return {
        title: `${lesson.title} | English Study Hub`,
        description,
        alternates: { canonical: `${hubLink}/${slug}` },
        robots: hub.status === "soon" ? { index: false, follow: true } : undefined,
    };
}

interface LessonLayoutProps {
    /** Link do hub do tópico, igual ao de topicHubs.ts */
    hubLink: string;
    /** Slug da aula, igual ao de topicHubs.ts */
    slug: string;
    /** Frase de abertura, logo abaixo do título */
    intro: string;
    objectives: string[];
    /** Resumo final: o que a pessoa aprendeu (3 a 5 itens) */
    takeaways: string[];
    /** Links curados para outras aulas, o jogo etc. (além de anterior/próxima, que são automáticos) */
    related?: LessonRelatedLink[];
    /** id do glossário em src/data/glossaries, para linkar /glossario#id */
    glossaryId?: string;
    /** Data da última revisão, no formato AAAA-MM-DD */
    updatedAt?: string;
    /** O corpo da aula */
    children: ReactNode;
}

const cardClass =
    "group flex flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

function formatDate(iso: string): string {
    return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

/**
 * Estrutura comum a todas as aulas: breadcrumb, cabeçalho, objetivos, corpo, resumo,
 * links curados e navegação anterior/próxima (calculada a partir de topicHubs.ts).
 * Server Component.
 */
export default function LessonLayout({
    hubLink,
    slug,
    intro,
    objectives,
    takeaways,
    related = [],
    glossaryId,
    updatedAt,
    children,
}: LessonLayoutProps) {
    const { hub, index, lesson } = getLesson(hubLink, slug);
    const module = moduleContents.find((m) => m.topics.some((t) => t.link === hubLink));

    // Aula anterior e próxima
    const prevLesson = index > 0 ? hub.lessons[index - 1] : undefined;
    const nextLesson = index < hub.lessons.length - 1 ? hub.lessons[index + 1] : undefined;

    const prev = prevLesson
        ? { href: `${hubLink}/${prevLesson.slug}`, title: prevLesson.title, label: "Aula anterior" }
        : { href: hubLink, title: hub.title, label: "Voltar ao tópico" };

    // Na última aula do tópico: segue para o próximo tópico se ele estiver pronto, senão volta ao módulo
    const topicIndex = module ? module.topics.findIndex((t) => t.link === hubLink) : -1;
    const nextTopic = module && topicIndex >= 0 ? module.topics[topicIndex + 1] : undefined;
    const nextTopicReady = nextTopic ? findTopicHub(nextTopic.link)?.status === "ready" : false;

    const next = nextLesson
        ? { href: `${hubLink}/${nextLesson.slug}`, title: nextLesson.title, label: "Próxima aula" }
        : nextTopic && nextTopicReady
          ? { href: nextTopic.link, title: nextTopic.title, label: "Próximo tópico" }
          : module
            ? { href: module.link, title: module.title, label: "Voltar ao módulo" }
            : undefined;

    const visibleRelated = related.filter((link) => !isComingSoon(link.href));

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: lesson.title,
        description: intro,
        inLanguage: "pt-BR",
        author: { "@type": "Person", name: AUTHOR_NAME },
        mainEntityOfPage: `${SITE_URL}${hubLink}/${slug}`,
        ...(updatedAt ? { dateModified: updatedAt } : {}),
    };

    return (
        <>
            <div className="max-w-4xl mx-auto px-6 pt-8">
                <Breadcrumb
                    items={[
                        { label: "Início", href: "/" },
                        { label: "Módulos", href: "/modulos" },
                        ...(module ? [{ label: module.title, href: module.link }] : []),
                        { label: hub.title, href: hubLink },
                        { label: lesson.title },
                    ]}
                />
            </div>

            <article className="max-w-4xl mx-auto px-6 py-10 bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-lg border border-blue-100 mt-6">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                    }}
                />

                {/* Cabeçalho */}
                <header className="text-center mb-10">
                    <div className="flex justify-center mb-3">
                        <BookOpen className="w-12 h-12 text-blue-700" aria-hidden="true" />
                    </div>

                    <h1 className="text-3xl font-bold text-blue-700 mb-2">{lesson.title}</h1>

                    <p className="text-gray-700 max-w-2xl mx-auto">{intro}</p>

                    <p className="mt-3 text-xs text-gray-500">
                        Aula {index + 1} de {hub.lessons.length} ·{" "}
                        <Link href={hubLink} className="font-semibold text-blue-700 hover:underline">
                            {hub.title}
                        </Link>
                        {updatedAt && <> · Atualizada em {formatDate(updatedAt)}</>}
                    </p>
                </header>

                {/* Objetivos */}
                <section aria-labelledby="objetivos" className="mb-10">
                    <div className="flex items-center gap-2 mb-3">
                        <Target className="text-blue-600 w-6 h-6" aria-hidden="true" />
                        <h2 id="objetivos" className="text-2xl font-semibold text-blue-700">
                            Objetivos
                        </h2>
                    </div>

                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        {objectives.map((objective) => (
                            <li key={objective}>{objective}</li>
                        ))}
                    </ul>
                </section>

                {/* Corpo da aula */}
                {children}

                {/* Resumo */}
                <section
                    aria-labelledby="resumo"
                    className="mb-10 rounded-2xl border border-green-200 bg-green-50 p-6"
                >
                    <h2 id="resumo" className="text-xl font-bold text-green-800 mb-3">
                        O que você aprendeu
                    </h2>

                    <ul className="space-y-2">
                        {takeaways.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-gray-700">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Links curados */}
                {(visibleRelated.length > 0 || glossaryId) && (
                    <section aria-labelledby="continue-estudando" className="mb-10">
                        <h2 id="continue-estudando" className="text-2xl font-semibold text-blue-700 mb-4">
                            Continue estudando
                        </h2>

                        <ul className="grid gap-4 sm:grid-cols-2">
                            {visibleRelated.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={`${cardClass} h-full`}>
                                        <span className="font-semibold text-blue-900">{link.label}</span>
                                        {link.description && (
                                            <span className="mt-1 text-sm text-gray-600">{link.description}</span>
                                        )}
                                    </Link>
                                </li>
                            ))}

                            {glossaryId && (
                                <li>
                                    <Link href={`/glossario#${glossaryId}`} className={`${cardClass} h-full`}>
                                        <span className="font-semibold text-blue-900">
                                            Glossário: {hub.title}
                                        </span>
                                        <span className="mt-1 text-sm text-gray-600">
                                            Revise todo o vocabulário deste tópico, com tradução.
                                        </span>
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </section>
                )}

                {/* Anterior e próxima */}
                <nav aria-label="Navegação entre aulas">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Link href={prev.href} className={cardClass}>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                <ArrowLeft
                                    className="h-4 w-4 transition group-hover:-translate-x-1"
                                    aria-hidden="true"
                                />
                                {prev.label}
                            </span>
                            <span className="mt-1 font-semibold text-blue-900">{prev.title}</span>
                        </Link>

                        {next ? (
                            <Link href={next.href} className={`${cardClass} sm:items-end sm:text-right`}>
                                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                    {next.label}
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
                </nav>

                {/* Transparência sobre como o conteúdo é produzido */}
                <div className="mt-10">
                    <ETecCredits />
                </div>
            </article>
        </>
    );
}