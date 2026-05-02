import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zero to Agent · Bogotá + Lima | v0 Global Build Week",
  description:
    "Sábado 2 de mayo, 2026 — Construye y despliega un agente real con v0 y Vercel. Bogotá y Lima en simultáneo, conectadas con la semana global de 100+ ciudades y USD$6,000+ en premios.",
  openGraph: {
    title: "Zero to Agent · Bogotá + Lima",
    description:
      "Dos ciudades, una build week. Sábado 2 de mayo — Bogotá y Lima al tiempo.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CO"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
