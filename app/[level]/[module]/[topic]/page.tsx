import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopicHubPage, { buildTopicHubMetadata } from "@/components/modules/TopicHubPage";
import { findTopicHub, topicHubs } from "@/data/topicHubs";

/**
 * Uma única rota atende todos os hubs de tópico cadastrados em topicHubs.ts:
 *   /<nível>/<módulo>/<tópico>
 * Páginas estáticas que já existirem (como o hub de introducing-yourself) continuam tendo prioridade.
 * Endereços que não estão em topicHubs.ts retornam 404.
 */
type Params = { level: string; module: string; topic: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
    return topicHubs.map((hub) => {
        const [, level, module, topic] = hub.link.split("/");
        return { level, module, topic };
    });
}

function hubFromParams({ level, module, topic }: Params) {
    return findTopicHub(`/${level}/${module}/${topic}`);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
    const hub = hubFromParams(await params);
    return hub ? buildTopicHubMetadata(hub) : {};
}

export default async function TopicRoutePage({ params }: { params: Promise<Params> }) {
    const hub = hubFromParams(await params);
    if (!hub) notFound();

    return <TopicHubPage hub={hub} />;
}