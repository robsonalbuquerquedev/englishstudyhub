"use client";

import {
    BookOpen,
    Brain,
    Briefcase,
    Calendar,
    CalendarClock,
    CalendarDays,
    Camera,
    Clapperboard,
    ClipboardList,
    Clock,
    CloudSun,
    Cross,
    DollarSign,
    Dumbbell,
    FileClock,
    Film,
    GraduationCap,
    HeartPulse,
    HelpCircle,
    History,
    Home,
    Landmark,
    LampDesk,
    Luggage,
    MessageCircle,
    Mountain,
    Music,
    Navigation,
    PartyPopper,
    PhoneCall,
    Plane,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Tv,
    UserCircle,
    Users,
    Utensils,
    UtensilsCrossed,
    Wrench,
    type LucideIcon,
} from "lucide-react";
import ModuleIntro from "@/components/modules/ModuleIntro";
import ETecCredits from "@/components/shared/ETecCredits";
import type { ContentIconName, ModuleContent } from "@/data/moduleTopics";
import { findTopicHub } from "@/data/topicHubs";

const ICONS: Record<ContentIconName, LucideIcon> = {
    BookOpen,
    UserCircle,
    Users,
    Navigation,
    Clock,
    Home,
    Calendar,
    Utensils,
    ShoppingBag,
    UtensilsCrossed,
    HeartPulse,
    PartyPopper,
    Landmark,
    Luggage,
    Sparkles,
    Music,
    Tv,
    DollarSign,
    CalendarDays,
    Camera,
    Mountain,
    Cross,
    GraduationCap,
    Clapperboard,
    History,
    Film,
    Wrench,
    HelpCircle,
    ClipboardList,
    Briefcase,
    Brain,
    ShieldCheck,
    CalendarClock,
    FileClock,
    CloudSun,
    Dumbbell,
    LampDesk,
    MessageCircle,
    PhoneCall,
    Plane,
};

/**
 * Mesmo visual de antes: só monta os ícones a partir dos dados e entrega ao ModuleIntro.
 * Fica como Client Component, então funciona mesmo se o ModuleIntro usar hooks ou animações.
 */
export default function ModuleIntroView({ content }: { content: ModuleContent }) {
    const topics = content.topics.map((topic) => {
        const Icon = ICONS[topic.icon];
        return {
            id: topic.id,
            title: topic.title,
            description: topic.description,
            // Tópicos ainda em desenvolvimento ganham o selo "Em breve"
            icon:
                findTopicHub(topic.link)?.status === "soon" ? (
                    <span className="inline-flex items-center gap-2">
                        <Icon className={`w-8 h-8 ${topic.color}`} />
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                            Em breve
                        </span>
                    </span>
                ) : (
                    <Icon className={`w-8 h-8 ${topic.color}`} />
                ),
            link: topic.link,
        };
    });

    return (
        <ModuleIntro
            icon={<BookOpen className="w-12 h-12 text-blue-700" />}
            title={content.title}
            subtitle={content.subtitle}
            description={content.description}
            topics={topics}
            credits={<ETecCredits />}
        />
    );
}