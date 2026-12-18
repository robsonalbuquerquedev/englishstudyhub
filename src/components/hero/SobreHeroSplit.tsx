import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Server Component: o h1 e o texto aparecem no HTML inicial, sem esperar o JavaScript. */
export default function SobreHeroSplit() {
    return (
        <section className="max-w-6xl mx-auto px-6 pt-10 pb-20">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-12">

                {/* Text */}
                <div className="flex-1">
                    <h1 className="text-4xl font-bold text-blue-800 mb-6">
                        Sobre o EnglishStudyHub
                    </h1>

                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        O <strong>EnglishStudyHub</strong> é um projeto independente que
                        representa minha própria jornada de estudo do inglês.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        Aqui, acredito que <strong>1% de esforço diário já é aprendizado</strong>.
                        Não se trata de estudar horas sem parar, mas de evoluir um pouco todos os dias.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        O conteúdo é organizado em módulos — <strong>básico, intermediário e avançado</strong> —
                        combinando pesquisas, prática e reflexão para criar uma experiência clara,
                        progressiva e acessível.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed">
                        Este espaço cresce junto comigo. Se eu aprendo, o projeto evolui.
                        Se o projeto evolui, todos aprendem juntos. 🚀
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/metodo"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                            Conhecer o método
                            <ArrowRight
                                className="h-4 w-4 transition group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </Link>
                        <Link
                            href="/modulos"
                            className="inline-flex items-center justify-center rounded-lg border border-blue-200 px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                            Ver os módulos
                        </Link>
                    </div>
                </div>

                {/* Creator Image */}
                <div className="flex-1 flex justify-center">
                    <Image
                        src="/robson.png"
                        alt="Robson Albuquerque - Criador do EnglishStudyHub"
                        width={320}
                        height={320}
                        priority
                        className="rounded-2xl shadow-lg object-cover"
                    />
                </div>

            </div>
        </section>
    );
}