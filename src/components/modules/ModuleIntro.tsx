import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ModuleIntroTopic {
    id: number;
    title: string;
    description: string;
    icon: ReactNode;
    link: string;
}

interface ModuleIntroProps {
    icon: ReactNode;
    title: string;
    subtitle: string;
    description: string;
    topics: ModuleIntroTopic[];
    credits?: ReactNode;
}

/**
 * Apresentação de um módulo: título, subtítulo, descrição e os cards dos tópicos.
 * Props iguais às que as páginas de módulo já usavam.
 */
export default function ModuleIntro({
    icon,
    title,
    subtitle,
    description,
    topics,
    credits,
}: ModuleIntroProps) {
    return (
        <section className="max-w-6xl mx-auto px-6 py-12">
            {/* Cabeçalho do módulo */}
            <header className="text-center">
                <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                    {icon}
                </span>

                <h1 className="text-3xl md:text-4xl font-bold text-blue-800">{title}</h1>

                <p className="mt-3 text-lg font-medium text-blue-700">{subtitle}</p>

                <p className="mx-auto mt-5 max-w-3xl text-gray-700 leading-relaxed">
                    {description}
                </p>
            </header>

            {/* Tópicos */}
            <div className="mt-14">
                <h2 className="mb-6 text-center text-2xl font-semibold text-blue-900">
                    Tópicos deste módulo
                </h2>

                <ul className="grid gap-6 md:grid-cols-3">
                    {topics.map((topic, index) => (
                        <li key={topic.id}>
                            <Link
                                href={topic.link}
                                className="group flex h-full flex-col gap-3 rounded-xl border border-blue-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                                <div className="flex items-center justify-between">
                                    {topic.icon}
                                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Tópico {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-blue-900">{topic.title}</h3>

                                <p className="text-sm text-gray-600">{topic.description}</p>

                                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-blue-700">
                                    Estudar tópico
                                    <ArrowRight
                                        className="h-4 w-4 transition group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Créditos */}
            {credits && <div className="mt-12">{credits}</div>}
        </section>
    );
}