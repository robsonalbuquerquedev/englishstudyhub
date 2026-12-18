"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";

const ENDPOINT = "https://formsubmit.co/ajax/00e62b2eb50670b440cf470c86da243f";

const SUBJECTS = [
    { value: "duvida", label: "Dúvida sobre os estudos" },
    { value: "sugestao", label: "Sugestão de conteúdo" },
    { value: "app", label: "Countries Game (app)" },
    { value: "parceria", label: "Sou professora e quero ser parceira" },
    { value: "outro", label: "Outro assunto" },
] as const;

type SubjectValue = (typeof SUBJECTS)[number]["value"];
type Status = "idle" | "enviando" | "success" | "error";

const fieldClass =
    "w-full p-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100";

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");
    const [subject, setSubject] = useState<SubjectValue>("duvida");

    // Permite abrir o formulário já com o assunto escolhido, ex.: /contato?assunto=parceria
    useEffect(() => {
        const value = new URLSearchParams(window.location.search).get("assunto");
        const found = SUBJECTS.find((s) => s.value === value);
        if (found) setSubject(found.value);
    }, []);

    const subjectLabel = SUBJECTS.find((s) => s.value === subject)?.label ?? "";

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("enviando");

        const form = e.currentTarget; // salva o form antes do await
        const formData = new FormData(form);

        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" },
            });

            if (res.ok) {
                setStatus("success");
                form.reset();
                setSubject("duvida");
            } else {
                setStatus("error");
            }
        } catch {
            // Sem internet ou serviço fora do ar
            setStatus("error");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
                <label htmlFor="contact-name" className="mb-1 block text-sm font-semibold text-gray-700">
                    Seu nome
                </label>
                <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    className={fieldClass}
                />
            </div>

            <div>
                <label htmlFor="contact-email" className="mb-1 block text-sm font-semibold text-gray-700">
                    Seu e-mail
                </label>
                <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    className={fieldClass}
                />
            </div>

            <div>
                <label htmlFor="contact-subject" className="mb-1 block text-sm font-semibold text-gray-700">
                    Assunto
                </label>
                <select
                    id="contact-subject"
                    name="assunto"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as SubjectValue)}
                    className={fieldClass}
                >
                    {SUBJECTS.map((s) => (
                        <option key={s.value} value={s.value}>
                            {s.label}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="contact-message" className="mb-1 block text-sm font-semibold text-gray-700">
                    Sua mensagem
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    required
                    className={`${fieldClass} h-32`}
                />
            </div>

            {/* Configuração do FormSubmit */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_subject" value={`EnglishStudyHub: ${subjectLabel}`} />
            {/* Isca anti-spam: pessoas não veem nem preenchem, robôs costumam preencher */}
            <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
            />

            <button
                type="submit"
                disabled={status === "enviando"}
                className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition disabled:opacity-60 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
                {status === "enviando" ? (
                    "Enviando..."
                ) : (
                    <>
                        Enviar mensagem <Send className="w-5 h-5" aria-hidden="true" />
                    </>
                )}
            </button>

            <div aria-live="polite">
                {status === "success" && (
                    <p role="status" className="text-green-600 font-medium">
                        ✅ Mensagem enviada com sucesso! Obrigado.
                    </p>
                )}

                {status === "error" && (
                    <p role="alert" className="text-red-600 font-medium">
                        ❌ Algo deu errado. Por favor, tente novamente mais tarde.
                    </p>
                )}
            </div>
        </form>
    );
}