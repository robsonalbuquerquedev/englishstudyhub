import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
    title: "Contato | English Study Hub",
    description:
        "Fale com o English Study Hub: dúvidas sobre os estudos, sugestões de conteúdo, suporte do Countries Game e parcerias com professoras de inglês.",
    alternates: { canonical: "/contato" },
};

const HELP_LINKS = [
    { href: "/metodo", label: "Como estudar: conheça o método" },
    { href: "/countries-game", label: "Dúvidas sobre o Countries Game" },
    { href: "/professoras", label: "Sou professora: veja a parceria" },
] as const;

export default function ContatoPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-6 py-12">
            <div className="mx-auto max-w-6xl mb-6">
                <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />
            </div>

            <section
                className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-xl border border-blue-100 p-10"
                aria-labelledby="contact-title"
            >
                {/* LEFT SIDE – HERO CONTENT */}
                <div className="space-y-6">
                    <Mail className="w-14 h-14 text-blue-700" aria-hidden="true" />

                    <h1
                        id="contact-title"
                        className="text-4xl font-bold text-blue-800 leading-tight"
                    >
                        Vamos conversar?
                    </h1>

                    <p className="text-gray-600 text-lg">
                        Dúvidas, sugestões ou ideias são sempre bem-vindas.
                        Preencha o formulário e eu responderei o mais breve possível.
                    </p>

                    <div>
                        <p className="text-sm font-semibold text-gray-700">Antes de escrever, talvez ajude:</p>
                        <ul className="mt-2 space-y-1">
                            {HELP_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                                    >
                                        {link.label} →
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* TODO: alinhe esta frase com a sua política de privacidade quando ela existir */}
                    <p className="text-sm text-gray-500">
                        Ao enviar, sua mensagem é entregue por e-mail ao responsável pelo projeto,
                        que a usa para responder a você.
                    </p>

                    <p className="text-sm text-gray-500">
                        EnglishStudyHub · Comunicação aberta e transparente
                    </p>
                </div>

                {/* RIGHT SIDE – FORM */}
                <ContactForm />
            </section>
        </main>
    );
}