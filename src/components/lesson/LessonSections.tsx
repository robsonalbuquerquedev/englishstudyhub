import type { ComponentProps, ReactNode } from "react";
import { BookText, MessageCircle, type LucideIcon } from "lucide-react";
import { DialogueBox, LessonTable } from "@/components/lesson/LessonBlocks";

/**
 * Blocos reutilizáveis do corpo de uma aula. Mantêm o visual e a acessibilidade iguais em todas as páginas
 * e deixam o arquivo da aula só com o conteúdo.
 * Cada bloco já usa um id de título próprio ("story", "dialogue", "mind-the-gap", "cultural-note"):
 * use cada um no máximo uma vez por página.
 */

/** Cartão de abertura: por que esta lição importa. Os filhos são parágrafos <p>. */
export function IntroCard({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-10">
            <h2 className="text-xl font-bold text-blue-700 mb-3">{title}</h2>
            <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
        </section>
    );
}

/** Pequena história que contextualiza a lição. Os filhos são texto em linha. */
export function StorySection({ children }: { children: ReactNode }) {
    return (
        <section aria-labelledby="story" className="mb-10">
            <div className="flex items-center gap-2 mb-3">
                <BookText className="text-blue-600 w-6 h-6" aria-hidden="true" />
                <h2 id="story" className="text-2xl font-semibold text-blue-700">
                    Story
                </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mt-6">{children}</p>
        </section>
    );
}

/** Diálogo + comentário (filhos) + tradução em tabela. */
export function DialogueSection({
    lines,
    translation,
    children,
}: {
    lines: ComponentProps<typeof DialogueBox>["lines"];
    translation: string[][];
    children?: ReactNode;
}) {
    return (
        <section aria-labelledby="dialogue" className="mb-10">
            <div className="flex items-center gap-2 mb-3">
                <MessageCircle className="text-blue-600 w-6 h-6" aria-hidden="true" />
                <h2 id="dialogue" className="text-2xl font-semibold text-blue-700">
                    Dialogue
                </h2>
            </div>

            <DialogueBox lines={lines} />

            {children && <p className="mt-6 text-gray-700 leading-relaxed">{children}</p>}

            <h3 className="mt-6 mb-3 text-lg font-semibold text-blue-700">O diálogo em português</h3>

            <LessonTable headers={["Em inglês", "Em português"]} rows={translation} />
        </section>
    );
}

/** Observação curta, com a barra azul lateral. */
export function Observation({ children }: { children: ReactNode }) {
    return (
        <p className="mb-10 text-gray-700 leading-relaxed text-sm border-l-4 border-blue-400 pl-3 italic">
            {children}
        </p>
    );
}

/** Seção comum, com título h2 e ícone opcional. */
export function LessonSection({
    id,
    title,
    icon: Icon,
    children,
}: {
    id: string;
    title: ReactNode;
    icon?: LucideIcon;
    children: ReactNode;
}) {
    return (
        <section aria-labelledby={id} className="mb-10">
            <div className="flex items-center gap-2 mb-3">
                {Icon && <Icon className="text-blue-600 w-6 h-6" aria-hidden="true" />}
                <h2 id={id} className="text-2xl font-semibold text-blue-700">
                    {title}
                </h2>
            </div>
            {children}
        </section>
    );
}

/** Mind the Gap: texto de abertura + tabela Evite / Prefira / Por quê. */
export function MindTheGap({
    intro,
    rows,
    footer,
}: {
    intro: ReactNode;
    rows: string[][];
    footer?: ReactNode;
}) {
    return (
        <section
            aria-labelledby="mind-the-gap"
            className="bg-yellow-50 border border-yellow-300 p-5 rounded-xl shadow text-gray-800 mb-10"
        >
            <h2 id="mind-the-gap" className="font-semibold text-lg text-yellow-800 mb-2">
                Mind the Gap
            </h2>

            <p className="leading-relaxed text-sm mb-4">{intro}</p>

            <LessonTable headers={["Evite", "Prefira", "Por quê"]} rows={rows} />

            {footer && <p className="mt-4 text-sm">{footer}</p>}
        </section>
    );
}

/** Nota cultural. */
export function CulturalNote({ children }: { children: ReactNode }) {
    return (
        <section
            aria-labelledby="cultural-note"
            className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow mb-10"
        >
            <h2 id="cultural-note" className="text-blue-800 font-semibold text-lg mb-3">
                Cultural Note
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">{children}</p>
        </section>
    );
}