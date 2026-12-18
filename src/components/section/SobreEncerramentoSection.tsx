import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SobreEncerramentoSection() {
    return (
        <section aria-labelledby="encerramento" className="bg-blue-50 border-t border-blue-100">
            <div className="max-w-4xl mx-auto px-6 py-24 text-center">

                <h2 id="encerramento" className="text-3xl font-bold text-blue-800 mb-6">
                    Aprender inglês é um processo contínuo
                </h2>

                <p className="text-lg text-gray-700 leading-relaxed mb-10">
                    Não existe linha de chegada imediata.
                    Existe prática, repetição e pequenos avanços diários.
                    Se você melhorar apenas 1% hoje, isso já é progresso.
                </p>

                <Link
                    href="/modulos"
                    className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-medium shadow transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                    Começar pelos módulos
                    <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <p className="mt-6 text-sm text-gray-600">
                    Tem dúvidas ou sugestões?{" "}
                    <Link
                        href="/contato"
                        className="font-semibold text-blue-700 underline-offset-4 hover:underline"
                    >
                        Fale comigo
                    </Link>
                    .
                </p>
            </div>
        </section>
    );
}