import { PencilLine } from "lucide-react";

export type LessonExercise = {
    prompt: string;
    answer: string;
};

/**
 * Exercícios com resposta escondida em <details>: funciona sem JavaScript e mantém a pessoa na página.
 * Server Component.
 */
export default function LessonExercises({
    title = "Pratique",
    intro = "Tente responder antes de abrir a resposta.",
    items,
}: {
    title?: string;
    intro?: string;
    items: LessonExercise[];
}) {
    return (
        <section aria-labelledby="pratique" className="mb-10">
            <div className="flex items-center gap-2 mb-3">
                <PencilLine className="text-blue-600 w-6 h-6" aria-hidden="true" />
                <h2 id="pratique" className="text-2xl font-semibold text-blue-700">
                    {title}
                </h2>
            </div>

            <p className="mb-4 text-gray-700">{intro}</p>

            <ol className="space-y-4">
                {items.map((item, index) => (
                    <li
                        key={item.prompt}
                        className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
                    >
                        <p className="font-semibold text-blue-900">
                            {index + 1}. {item.prompt}
                        </p>

                        <details className="group mt-3">
                            <summary className="cursor-pointer text-sm font-semibold text-blue-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600">
                                Ver resposta
                            </summary>
                            <p className="mt-2 rounded-lg bg-green-50 p-3 text-sm text-gray-800">
                                {item.answer}
                            </p>
                        </details>
                    </li>
                ))}
            </ol>
        </section>
    );
}