import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "AF Market — Sistema de gestión para tu comercio | AF Solutions",
  description:
    "Cobrá con escáner, controlá tu stock, llevá el fiado y cerrá la caja sin errores. AF Market funciona incluso sin internet. Probalo gratis 2 meses.",
  openGraph: {
    title: "AF Market — Sistema de gestión para tu comercio",
    description:
      "Ventas, stock, fiado y caja en un solo lugar. Funciona sin internet. 2 meses gratis.",
    images: ["/af-solutions.jpg"],
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
