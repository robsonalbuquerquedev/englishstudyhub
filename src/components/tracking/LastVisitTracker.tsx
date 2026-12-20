"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { modulesData } from "@/data/modulesData";
import { moduleContents } from "@/data/moduleTopics";
import { saveLastVisit } from "@/lib/lastVisit";

function normalize(path: string): string {
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** A página atual é a própria rota ou uma subpágina dela. */
function isInside(current: string, base: string): boolean {
    const b = normalize(base);
    return current === b || current.startsWith(`${b}/`);
}

/** Título do módulo ao qual a página pertence, ou undefined se não for página de estudo. */
function findModuleTitle(current: string): string | undefined {
    const direct = modulesData.find((m) => isInside(current, m.link));
    if (direct) return direct.title;

    // Páginas de tópico cuja pasta não começa com o link do módulo
    const content = moduleContents.find((c) => c.topics.some((t) => isInside(current, t.link)));
    return content ? modulesData.find((m) => m.link === content.link)?.title : undefined;
}

/**
 * Registra a última página de módulo visitada.
 * Não renderiza nada: basta incluí-lo uma vez no layout.tsx.
 */
export default function LastVisitTracker() {
    const pathname = usePathname();

    useEffect(() => {
        if (!pathname) return;
        const current = normalize(pathname);

        const title = findModuleTitle(current);
        if (!title) return;

        saveLastVisit({
            href: current, // volta exatamente para a página em que o usuário estava
            title,
            visitedAt: Date.now(),
        });
    }, [pathname]);

    return null;
}