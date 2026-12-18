import Link from "next/link";

export type BreadcrumbItem = {
    label: string;
    /** Omitir no último item (a página atual). */
    href?: string;
};

/** TODO: se preferir, mova para uma variável de ambiente (NEXT_PUBLIC_SITE_URL). */
const SITE_URL = "https://englishstudyhub.com.br";

/**
 * Trilha de navegação visível + dados estruturados (BreadcrumbList) para os buscadores.
 * Server Component.
 */
export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
        })),
    };

    return (
        <nav aria-label="Você está em" className="text-sm text-gray-600">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />

            <ol className="flex flex-wrap items-center gap-1.5">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                            {item.href && !isLast ? (
                                <Link
                                    href={item.href}
                                    className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span aria-current={isLast ? "page" : undefined} className="font-semibold text-blue-900">
                                    {item.label}
                                </span>
                            )}
                            {!isLast && <span aria-hidden="true">/</span>}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}