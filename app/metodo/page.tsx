import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Route, Repeat } from "lucide-react";
import StudyNextSteps from "@/components/StudyNextSteps";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import { modulesData } from "@/data/modulesData";

export const metadata: Metadata = {
    title: "Método de estudo: como aprender inglês com constância | English Study Hub",
    description:
        "Conheça o método do English Study Hub: como estudar inglês um pouco por dia, usar as trilhas de estudo e manter a constância e a organização.",
    alternates: { canonical: "/metodo" },
};

const linkClass =
    "font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

export default function Metodo() {
    const firstModule = modulesData.find((m) => m.level === "basico") ?? modulesData[0];

    return (
        <article className="max-w-5xl mx-auto px-6 py-20 text-gray-800">
            <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Método de estudo" }]} />

            {/* Title */}
            <header className="mt-6 mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
                    O Método de Estudo do EnglishStudyHub
                </h1>
                <p className="text-lg leading-relaxed text-gray-700">
                    O <strong>EnglishStudyHub</strong> foi pensado para ajudar você a estudar inglês de forma consciente,
                    organizada e possível no dia a dia. O método não depende de pressa, mas de constância,
                    clareza e prática real ao longo do tempo.
                </p>

                {/* Neste guia */}
                <nav aria-label="Neste guia" className="mt-6 flex flex-wrap gap-2">
                    {[
                        { href: "#como-estudar", label: "Como estudar" },
                        { href: "#trilhas", label: "Trilhas de estudo" },
                        { href: "#constancia", label: "Constância e prática" },
                    ].map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-800 transition hover:opacity-80"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </header>

            {/* Como estudar */}
            <section id="como-estudar" className="mb-12 scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <Compass className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">Como estudar inglês</h2>
                </div>
                <p className="leading-relaxed mb-4">
                    Estudar inglês de forma eficiente não significa passar horas seguidas decorando regras.
                    No <strong>EnglishStudyHub</strong>, o foco está em entender aos poucos, revisar com frequência e aplicar
                    o que foi aprendido em contextos reais.
                </p>
                <p className="leading-relaxed mb-4">
                    A recomendação é escolher um horário simples e realista, mesmo que seja curto.
                    Quinze ou vinte minutos diários são suficientes quando o estudo é direcionado e
                    organizado. O importante é criar contato frequente com a língua.
                </p>
                <p className="leading-relaxed">
                    Ler, ouvir, repetir e refletir fazem parte do processo. Errar é esperado e faz parte
                    do aprendizado. O progresso vem da continuidade, não da perfeição.
                </p>
            </section>

            {/* Chamada para agir */}
            {firstModule && (
                <aside className="mb-16 rounded-2xl border border-blue-100 bg-blue-50 p-6">
                    <p className="font-semibold text-blue-900">Que tal começar hoje?</p>
                    <p className="mt-1 text-sm text-gray-700">
                        Separe 15 minutos e abra o primeiro módulo do nível Básico:{" "}
                        <Link href={firstModule.link} className={linkClass}>
                            {firstModule.title}
                        </Link>
                        .
                    </p>
                </aside>
            )}

            {/* Como usar as trilhas */}
            <section id="trilhas" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <Route className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">Como usar as trilhas de estudo</h2>
                </div>
                <p className="leading-relaxed mb-4">
                    As trilhas de estudo organizam o conteúdo em uma sequência lógica, do básico ao
                    avançado. Cada trilha reúne módulos que se complementam, ajudando o estudante a
                    avançar sem lacunas importantes.
                </p>
                <p className="leading-relaxed mb-4">
                    O ideal é seguir a ordem proposta, respeitando o tempo de cada módulo. Não é necessário
                    entender tudo de forma imediata. Revisitar conteúdos faz parte do método e fortalece
                    a memorização.
                </p>
                <p className="leading-relaxed mb-4">
                    As trilhas funcionam como um guia. Elas mostram o caminho, mas o ritmo é seu.
                    Avançar com consciência evita frustrações e torna o aprendizado mais leve.
                </p>
                <p className="leading-relaxed">
                    Não sabe por onde começar? Conheça os{" "}
                    <Link href="/niveis" className={linkClass}>
                        níveis de aprendizado
                    </Link>{" "}
                    ou veja todos os{" "}
                    <Link href="/modulos" className={linkClass}>
                        módulos de estudo
                    </Link>{" "}
                    e escolha o ponto de partida que combina com você.
                </p>
            </section>

            {/* Constância, prática e organização */}
            <section id="constancia" className="scroll-mt-24">
                <div className="flex items-center gap-2 mb-4">
                    <Repeat className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <h2 className="text-2xl font-semibold text-blue-800">
                        Constância, prática e organização
                    </h2>
                </div>
                <p className="leading-relaxed mb-4">
                    O principal pilar do método é a constância. Aprender um idioma é um processo acumulativo.
                    Pequenos avanços diários geram resultados mais sólidos do que longos períodos de estudo
                    esporádico.
                </p>
                <p className="leading-relaxed mb-4">
                    A prática frequente ajuda o cérebro a reconhecer padrões e ganhar naturalidade.
                    Mesmo atividades simples, como reler um conteúdo ou revisar vocabulário, fortalecem
                    o aprendizado.
                </p>
                <p className="leading-relaxed mb-4">
                    A organização evita sobrecarga. Saber o que estudar, em que ordem e com qual objetivo
                    torna o processo mais claro, motivador e sustentável ao longo do tempo.
                </p>
                <p className="leading-relaxed">
                    Para praticar entre uma aula e outra, consulte o{" "}
                    <Link href="/glossario" className={linkClass}>
                        glossário
                    </Link>{" "}
                    para revisar o vocabulário e jogue o{" "}
                    <Link href="/countries-game" className={linkClass}>
                        Countries Game
                    </Link>{" "}
                    para fixar os nomes dos países em inglês.
                </p>
            </section>

            <StudyNextSteps
                title="Próximos passos no seu estudo"
                description="Agora que você entende como estudar e usar o método, o próximo passo é conhecer os níveis, escolher sua trilha e praticar o vocabulário."
                links={[
                    {
                        label: "Conheça os níveis de aprendizado",
                        href: "/niveis",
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