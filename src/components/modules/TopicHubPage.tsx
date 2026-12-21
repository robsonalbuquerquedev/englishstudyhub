import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Briefcase,
    Building,
    Calendar,
    CalendarClock,
    CalendarDays,
    ClipboardList,
    Clock,
    CloudSun,
    DollarSign,
    Dumbbell,
    Film,
    Flag,
    Globe,
    GraduationCap,
    Handshake,
    HeartPulse,
    HelpCircle,
    History,
    Home,
    Languages,
    Lightbulb,
    Mail,
    Map,
    MapPin,
    MessageCircle,
    Navigation,
    PartyPopper,
    PhoneCall,
    Plane,
    Route,
    ShieldCheck,
    ShoppingBag,
    Smile,
    Sparkles,
    Target,
    Tv,
    User,
    Users,
    Utensils,
    Wrench,
    type LucideIcon,
} from "lucide-react";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ModuleTopics from "@/components/modules/ModuleTopics";
import UnderDevelopment from "@/components/UnderDevelopment";
import { moduleContents } from "@/data/moduleTopics";
import type { HubIconName, TopicHub } from "@/data/topicHubs";

const ICONS: Record<HubIconName, LucideIcon> = {
    BookOpen,
    Handshake,
    Smile,
    Flag,
    Users,
    User,
    Globe,
    Languages,
    Navigation,
    HelpCircle,
    MapPin,
    Map,
    Building,
    ArrowRight,
    Route,
    Lightbulb,
    CalendarClock,
    Tv,
    Sparkles,
    History,
    HeartPulse,
    DollarSign,
    PartyPopper,
    ShieldCheck,
    Wrench,
    Briefcase,
    CloudSun,
    Dumbbell,
    Calendar,
    CalendarDays,
    Clock,
    Film,
    MessageCircle,
    PhoneCall,
    ClipboardList,
    GraduationCap,
    Plane,
    Mail,
    ShoppingBag,
    Utensils,
    Target,
    Home,
};

/** Descobre a que módulo o tópico pertence e quais são os tópicos vizinhos. */
function findContext(hubLink: string) {
    const module = moduleContents.find((m) => m.topics.some((t) => t.link === hubLink));
    const index = module ? module.topics.findIndex((t) => t.link === hubLink) : -1;

    return {
        module,
        topic: module && index >= 0 ? module.topics[index] : undefined,
        prev: module && index > 0 ? module.topics[index - 1] : undefined,
        next: module && index >= 0 && index < module.topics.length - 1 ? module.topics[index + 1] : undefined,
    };
}

/** Título, descrição e canonical do tópico. Páginas "em breve" não são indexadas. */
export function buildTopicHubMetadata(hub: TopicHub): Metadata {
    const { topic } = findContext(hub.link);

    return {
        title: `${hub.title} | English Study Hub`,
        description: topic?.description,
        alternates: { canonical: hub.link },
        robots: hub.status === "soon" ? { index: false, follow: true } : undefined,
    };
}

const cardClass =
    "group flex flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

/** Server Component: breadcrumb, lista de aulas do tópico e navegação para o módulo e os tópicos vizinhos. */
export default function TopicHubPage({ hub }: { hub: TopicHub }) {
    const { module, prev, next } = findContext(hub.link);

    const topics = hub.lessons.map((lesson) => {
        const Icon = ICONS[lesson.icon];
        return { title: lesson.title, icon: <Icon />, link: lesson.slug };
    });

    return (
        <>
            <div className="max-w-6xl mx-auto px-6 pt-8">
                <Breadcrumb
                    items={[
                        { label: "Início", href: "/" },
                        { label: "Módulos", href: "/modulos" },
                        ...(module ? [{ label: module.title, href: module.link }] : []),
                        { label: hub.title },
                    ]}
                />
            </div>

            {hub.status === "ready" ? (
                <ModuleTopics title={hub.title} basePath={hub.link} topics={topics} />
            ) : (
                <UnderDevelopment />
            )}

            {/* Voltar ao módulo e seguir para os tópicos vizinhos */}
            {module && (
                <nav aria-label="Navegação do módulo" className="max-w-6xl mx-auto px-6 pb-20">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {prev ? (
                            <Link href={prev.link} className={cardClass}>
                                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                    <ArrowLeft
                                        className="h-4 w-4 transition group-hover:-translate-x-1"
                                        aria-hidden="true"
                                    />
                                    Tópico anterior
                                </span>
                                <span className="mt-1 font-semibold text-blue-900">{prev.title}</span>
                            </Link>
                        ) : (
                            <div />
                        )}

                        {next ? (
                            <Link href={next.link} className={`${cardClass} sm:items-end sm:text-right`}>
                                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                    Próximo tópico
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

                    <p className="mt-6 text-center text-sm">
                        <Link
                            href={module.link}
                            className="font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            Voltar ao módulo {module.title}
                        </Link>
                    </p>
                </nav>
            )}
        </>
    );
}