import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "VaniaBot Premium | Tu asistente de WhatsApp definitivo",
  description:
    "Contrata el bot de WhatsApp más completo. Descargas, AI Chat, Casino, RPG y mucho más. Planes mensuales y permanentes.",
  keywords: [
    "bot whatsapp",
    "whatsapp bot",
    "descargar videos",
    "ai chat",
    "casino bot",
  ],
  authors: [{ name: "Carlos G" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "VaniaBot Premium | Tu asistente de WhatsApp definitivo",
    description:
      "El bot de WhatsApp más completo. Descargas, AI, Casino, RPG y más.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased bg-background text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
