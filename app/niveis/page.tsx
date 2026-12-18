import type { Metadata } from "next";
import Link from "next/link";
import { Layers, BookOpen, GraduationCap, ArrowRight } from "lucide-react";
import StudyNextSteps from "@/components/StudyNextSteps";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import { modulesData } from "@/data/modulesData";

export const metadata: Metadata = {
    title: "Níveis de aprendizado: básico, intermediário e avançado | English Study Hub",
    description:
        "Entenda como o English Study Hub organiza o estudo do inglês em três níveis e veja os módulos de cada um para escolher por onde começar.",
    alternates: { canonical: "/niveis" },
};

type Level = "basico" | "intermediario" | "avancado";

/** Lista os módulos reais do nível, vindos de modulesData, para levar o leitor direto ao conteúdo. */
function LevelModules({ level, label }: { level: Level; label: string }) {
    const modules = modulesData.filter((m) => m.level === level);
    if (modules.length === 0) return null;

    return (
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
            <h3 className="font-semibold text-blue-900">
                Módulos do nível {label} ({modules.length})
            </h3>

            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {modules.map((module) => (
                    <li key={module.link}>
                        <Link
                            href={module.link}
                            className="group flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-sm font-medium text-blue-900 shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            {module.title}
                            <ArrowRight
                                className="h-4 w-4 shrink-0 text-blue-400 transition group-hover:translate-x-1 group-hover:text-blue-700"
                                aria-hidden="true"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Niveis() {
    const count = (level: Level) => modulesData.filter((m) => m.level === level).length;
    const firstModule = modulesData.find((m) => m.level === "basico") ?? modulesData[0];

    return (
        <article className="max-w-5xl mx-auto px-6 py-20 text-gray-800">
            <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Níveis de aprendizado" }]} />

            {/* Title */}
            <header className="mt-6 mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
                    Níveis de Aprendizado no EnglishStudyHub
                </h1>
                <p className="text-lg leading-relaxed text-gray-700">
                    O <strong>EnglishStudyHub</strong> organiza o estudo do inglês em níveis progressivos para ajudar você
                    a evoluir com clareza, constância e propósito. Cada nível foi pensado para desenvolver
                    habilidades específicas, respeitando o tempo de aprendizado e a prática diária.
                </p>

                {/* Atalhos entre os níveis */}
                <nav aria-label="Níveis" className="mt-6 flex flex-wrap gap-2">
                    <a
                        href="#basico"
                        className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700 transition hover:opacity-80"
                    >
                        Básico · {count("basico")} módulos
                    </a>
                    <a
                        href="#intermediario"
                        className="rounded-full bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-yellow-700 transition hover:opacity-80"
                    >
                        Intermediário · {count("intermediario")} módulos
                    </a>
                    <a
                        href="#avancado"
                        className="rounded-full bg-red-100 px-4 py-1.5 text-sm font-semibold text-red-700 transition hover:opacity-80"
                    >
                        Avançado · {count("avancado")} módulos
                    </a>
                </nav>

                {firstModule && (
                    <p className="mt-5 text-gray-700">
                        Não sabe qual é o seu nível? Comece pelo Básico, com o módulo{" "}
                        <Link
                            href={firstModule.link}
                            className="font-semibold text-blue-700 underline-offset-4 hover:underline"
                        >
                            {firstModule.title}
                        </Link>
                        , e avance no seu ritmo.
                    </p>
                )}
            </header>

            {/* Básico */}
            <section id="basico" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">Nível Básico</h2>
                </div>
                <p className="leading-relaxed mb-4">
                    O nível básico é o ponto de partida para quem está começando ou deseja reorganizar
                    fundamentos importantes do inglês. Aqui, o foco está na construção da base:
                    vocabulário essencial, estruturas simples, apresentações pessoais e situações do
                    cotidiano.
                </p>
                <p className="leading-relaxed mb-4">
                    Neste estágio, o objetivo não é falar rápido ou dominar regras complexas, mas ganhar
                    segurança. O estudante aprende a reconhecer padrões da língua, entender frases comuns
                    e se expressar de forma simples, porém funcional.
                </p>
                <p className="leading-relaxed">
                    O nível básico cria o hábito do estudo diário e prepara o terreno para que os próximos
                    níveis sejam encarados com menos esforço e mais confiança.
                </p>
                <LevelModules level="basico" label="Básico" />
            </section>

            {/* Intermediário */}
            <section id="intermediario" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <Layers className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">Nível Intermediário</h2>
                </div>
                <p className="leading-relaxed mb-4">
                    O nível intermediário é onde o inglês começa a ganhar profundidade. O estudante já
                    consegue compreender textos, vídeos e diálogos mais longos, e passa a explorar
                    situações reais de comunicação.
                </p>
                <p className="leading-relaxed mb-4">
                    Aqui entram temas como cultura, mídia, educação, esportes e experiências pessoais.
                    A gramática é apresentada de forma contextual, ajudando o aluno a entender não apenas
                    as regras, mas quando e por que usá-las.
                </p>
                <p className="leading-relaxed">
                    Este nível fortalece a autonomia. O estudante começa a pensar mais em inglês, errar
                    com consciência e perceber evolução prática no dia a dia.
                </p>
                <LevelModules level="intermediario" label="Intermediário" />
            </section>

            {/* Avançado */}
            <section id="avancado" className="scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <GraduationCap className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">Nível Avançado</h2>
                </div>
                <p className="leading-relaxed mb-4">
                    O nível avançado é voltado para o uso real e confiante do inglês em diferentes
                    contextos. O foco está em conversas complexas, situações profissionais, viagens,
                    trabalho e comunicação natural.
                </p>
                <p className="leading-relaxed mb-4">
                    O estudante revisita tempos verbais, explora estruturas mais sofisticadas e aprende
                    a interpretar nuances da língua, como intenções, formalidade e tom.
                </p>
                <p className="leading-relaxed">
                    Neste nível, o inglês deixa de ser apenas um objeto de estudo e passa a ser uma
                    ferramenta prática para a vida cotidiana, estudos e carreira.
                </p>
                <LevelModules level="avancado" label="Avançado" />
            </section>

            <StudyNextSteps
                title="Próximo passo no seu aprendizado"
                description="Agora que você conhece os níveis do EnglishStudyHub, o próximo passo é entender o método de estudo, acessar os módulos e praticar o vocabulário."
                links={[
                    {
                        label: "Entenda o método de estudo",
                        href: "/metodo",
                    },
                    {
                        label: "Acesse os módulos de estudo",
                        href: "/modulos",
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
        </article>
    );
}