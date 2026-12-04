import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grifo 01 — Nasceu de um sonho. Foi feito para a rua.",
  description:
    "O tênis tech Grifo 01: escamas de TPU integradas, solado robusto esculpido, gaiola de calcanhar e faixa azul sólida. Sem LED, sem bateria. Lançamento por R$ 899,90.",
  keywords: ["Grifo", "Grifo 01", "tênis tech", "sneaker", "CIER"],
  openGraph: {
    title: "Grifo 01 — Nasceu de um sonho. Foi feito para a rua.",
    description:
      "Um tigre que voava desceu girando e virou tênis. Escamas integradas, solado robusto e faixa azul sólida.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/images/grifo-01-hero.webp", width: 1920, height: 1280, alt: "Grifo 01, o tênis definitivo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grifo 01 — Nasceu de um sonho. Foi feito para a rua.",
    description:
      "Um tigre que voava desceu girando e virou tênis. Escamas integradas, solado robusto e faixa azul sólida.",
    images: ["/images/grifo-01-hero.webp"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
