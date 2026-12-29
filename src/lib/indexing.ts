import type { ModuleContent } from "@/data/moduleTopics";
import { findTopicHub } from "@/data/topicHubs";

/**
 * Um módulo cujos tópicos estão todos "em breve" ainda não tem conteúdo próprio.
 * Regra única, usada pelo noindex da página do módulo e pelo sitemap.
 */
export function isModuleComingSoon(content: ModuleContent): boolean {
    return (
        content.topics.length > 0 &&
        content.topics.every((topic) => findTopicHub(topic.link)?.status === "soon")
    );
}