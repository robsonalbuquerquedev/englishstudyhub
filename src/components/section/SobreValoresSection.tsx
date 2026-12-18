import { Heart, Repeat, Brain, Compass } from "lucide-react";

const VALUES = [
    {
        icon: Heart,
        title: "Aprender sem pressão",
        text: "Cada pessoa tem seu tempo. Aqui, errar faz parte e não existe cobrança por perfeição.",
    },
    {
        icon: Repeat,
        title: "Constância acima de tudo",
        text: "Um pouco todos os dias cria resultados reais. O progresso acontece na repetição.",
    },
    {
        icon: Brain,
        title: "Clareza antes da complexidade",
        text: "Conceitos simples bem entendidos são mais importantes do que regras avançadas confusas.",
    },
    {
        icon: Compass,
        title: "Aprendizado com propósito",
        text: "Estudar inglês aqui tem direção: compreender, praticar e usar no mundo real.",
    },
] as const;

export default function SobreValoresSection() {
    return (
        <section aria-labelledby="valores" className="max-w-6xl mx-auto px-6 pb-24">
            <div className="text-center mb-14">
                <h2 id="valores" className="text-3xl font-bold text-blue-800 mb-4">
                    Os valores por trás do EnglishStudyHub
                </h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Este projeto não é sobre aprender rápido.
                    É sobre aprender de forma consciente, constante e possível.
                </p>
            </div>

            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {VALUES.map(({ icon: Icon, title, text }) => (
                    <li
                        key={title}
                        className="bg-white border border-blue-100 rounded-xl p-6 shadow-sm"
                    >
                        <Icon className="text-blue-700 mb-4" size={30} aria-hidden="true" />
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
                        <p className="text-gray-700 leading-relaxed">{text}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}