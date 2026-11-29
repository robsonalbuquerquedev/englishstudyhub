import "./globals.css";
import MainLayout from "@/components/layout/MainLayout";
import Script from "next/script";
import type { Metadata } from "next";
import LastVisitTracker from "@/components/tracking/LastVisitTracker";

export const metadata: Metadata = {
  title: "EnglishStudyHub | Estude Inglês do Básico ao Avançado com Organização",
  description:
    "Plataforma educacional independente e gratuita para estudar inglês do básico ao avançado: módulos, glossários por tema e o app Countries Game para praticar jogando.",
  keywords: [
    "estudar inglês",
    "aprender inglês online",
    "curso de inglês gratuito",
    "inglês básico intermediário avançado",
    "english study hub",
    "english learning platform",
    "vocabulário em inglês",
    "gramática inglesa",
    "prática de inglês",
    "aprender inglês sozinho",
    "countries game",
    "países em inglês",
    "nomes dos países em inglês",
    "jogo para aprender inglês",
    "app para aprender inglês"
  ],
  authors: [
    { name: "EnglishStudyHub" },
    { name: "Robson Monteiro de Albuquerque" }
  ],
  creator: "EnglishStudyHub",
  publisher: "EnglishStudyHub",
  metadataBase: new URL("https://englishstudyhub.com.br"),
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "EnglishStudyHub | Inglês Organizado do Básico ao Avançado",
    description:
      "Aprenda inglês de forma progressiva e organizada, com módulos do básico ao avançado, glossários por tema e o app Countries Game para praticar jogando.",
    url: "https://englishstudyhub.com.br",
    siteName: "EnglishStudyHub",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/studyenglishlogorbg.png",
        width: 1200,
        height: 630,
        alt: "EnglishStudyHub — Plataforma para Estudo de Inglês",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Tag obrigatória do AdSense */}
        <meta
          name="google-adsense-account"
          content="ca-pub-9360124149047745"
        />
      </head>
      <body>
        <MainLayout>
          {children}
        </MainLayout>

        <LastVisitTracker />  {/* client component, lê localStorage */}
        {/* Cookie Consent */}

        {/* Google AdSense Script */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9360124149047745"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}