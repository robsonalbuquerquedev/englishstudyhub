import type { Metadata } from "next";
import ModulosHero from "@/components/hero/ModulosHero";
import CardModuleFull from "@/components/card/CardModuleFull";
import ContinueLearning from "@/components/section/ContinueLearning";
import StudyNextSteps from "@/components/StudyNextSteps";

export const metadata: Metadata = {
    title: "Módulos de estudo de inglês: do básico ao avançado | English Study Hub",
    description:
        "Veja todos os módulos de inglês do English Study Hub, organizados por nível (básico, intermediário e avançado), e estude no seu ritmo.",
    alternates: { canonical: "/modulos" },
};

export default function ModulosPage() {
    return (
        <>
            <ModulosHero />

            {/* Quem já estudou volta direto para a última aula */}
            <div className="-mt-8 mb-12">
                <ContinueLearning />
            </div>

            <CardModuleFull />

            <StudyNextSteps
                title="Como usar os módulos de estudo"
                description="Siga os módulos na ordem proposta, revisite quando necessário e avance no seu ritmo. A constância é mais importante do que a velocidade."
                links={[
                    {
                        label: "Entenda o método de estudo",
                        href: "/metodo",
                    },
                    {
                        label: "Veja todos os níveis de aprendizado",
                        href: "/niveis",
                    },
                    {
                        label: "Consulte o glossário",
                        href: "/glossario",
                    },
                    {
                        label: "Pratique com o Countries Game",
                        href: "/countries-game",
                    },
                ]}
            />
        </>
    );
}