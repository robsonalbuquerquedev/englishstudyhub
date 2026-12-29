import type { MetadataRoute } from "next";
import { modulesData } from "@/data/modulesData";
import { moduleContents } from "@/data/moduleTopics";
import { topicHubs } from "@/data/topicHubs";
import { isModuleComingSoon } from "@/lib/indexing";

const BASE_URL = "https://englishstudyhub.com.br";

/** Páginas institucionais e de navegação. */
const staticRoutes = [
    "/",
    "/modulos",
    "/niveis",
    "/metodo",
    "/glossario",
    "/countries-game",
    "/professoras",
    "/sobre",
    "/contato",
    "/politica-de-cookies",
    "/politica-programa-afiliados",
    "/termos-de-uso",
    "/politica-de-privacidade"
];

/**
 * O sitemap é gerado a partir dos dados do site. Entram apenas páginas prontas:
 *  - módulos com pelo menos um tópico "ready";
 *  - tópicos (hubs) "ready" e todas as suas aulas.
 * Tópicos "soon" ficam de fora, de acordo com o noindex que já têm.
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const moduleRoutes = modulesData
        .filter((module) => {
            const content = moduleContents.find((c) => c.link === module.link);
            return !content || !isModuleComingSoon(content);
        })
        .map((module) => module.link);

    const readyHubs = topicHubs.filter((hub) => hub.status === "ready");
    const hubRoutes = readyHubs.map((hub) => hub.link);
    const lessonRoutes = readyHubs.flatMap((hub) =>
        hub.lessons.map((lesson) => `${hub.link}/${lesson.slug}`)
    );

    const paths = Array.from(
        new Set([...staticRoutes, ...moduleRoutes, ...hubRoutes, ...lessonRoutes])
    );

    // lastModified foi omitido de propósito: o Google ignora datas que mudam a cada build sem que
    // a página tenha mudado. Se quiser, acrescente a data real quando ela existir nos dados.
    return paths.map((path) => ({ url: `${BASE_URL}${path}` }));
}