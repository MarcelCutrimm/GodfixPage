import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { site, isTodo } from "@/data/site";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const titulo = `${site.nome} | Assistência técnica em ${site.cidade} para celular e computador`;
const temUrl = !isTodo(site.url);

export const metadata: Metadata = {
  ...(temUrl ? { metadataBase: new URL(site.url) } : {}),
  title: titulo,
  description: site.descricao,
  keywords: [`assistência técnica em ${site.cidade}`, "conserto de celular", "conserto de notebook", "troca de tela", "formatação"],
  openGraph: {
    title: titulo,
    description: site.descricao,
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    ...(temUrl ? { images: [{ url: "/logo.png" }] } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#0EA5E9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
