import type { Metadata } from "next";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import SobreHeroSplit from "@/components/hero/SobreHeroSplit";
import SobreJourneySection from "@/components/about/SobreJourneySection";
import SobreValoresSection from "@/components/section/SobreValoresSection";
import SobreProjetosSection from "@/components/section/SobreProjetosSection";
import SobreEncerramentoSection from "@/components/section/SobreEncerramentoSection";

export const metadata: Metadata = {
    title: "Sobre o projeto e o criador | English Study Hub",
    description:
        "Conheça a história do English Study Hub, um projeto independente criado por Robson Albuquerque para estudar inglês um pouco todos os dias, com constância e clareza.",
    alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
    return (
        <>
            <div className="max-w-6xl mx-auto px-6 pt-8">
                <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />
            </div>

            <SobreHeroSplit />
            <SobreJourneySection />
            <SobreValoresSection />
            <SobreProjetosSection />
            <SobreEncerramentoSection />
        </>
    );
}