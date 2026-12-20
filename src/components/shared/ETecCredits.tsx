import Link from "next/link";

/**
 * Nota de transparência exibida no fim de cada módulo.
 * Mantive o nome do componente para não quebrar os imports existentes.
 * Se quiser, renomeie depois para ContentCredits (e atualize os imports).
 */
export default function ETecCredits() {
    return (
        <aside
            aria-label="Como este conteúdo foi produzido"
            className="max-w-3xl mx-auto rounded-xl border border-blue-100 bg-blue-50/60 p-5 text-center"
        >
            <p className="leading-relaxed text-gray-700">
                Os conteúdos deste módulo são produzidos com apoio de inteligência artificial, a partir
                de temas e tópicos de estudo escolhidos por mim para o EnglishStudyHub. Os textos são
                escritos ou reescritos do zero para este site, com foco em clareza, acessibilidade e uso
                do inglês no mundo real.
                {/* TODO: se houver revisão humana, acrescente aqui, por exemplo:
                    " Cada tópico é revisado por Robson Albuquerque antes de ser publicado." */}
            </p>

            <p className="mt-3 text-sm text-gray-600">
                Encontrou algum erro ou tem uma sugestão?{" "}
                <Link
                    href="/contato?assunto=sugestao"
                    className="font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                    Fale comigo
                </Link>
                {" "}ou conheça o{" "}
                <Link
                    href="/sobre"
                    className="font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                    projeto
                </Link>
                .
            </p>
        </aside>
    );
}