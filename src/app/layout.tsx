import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { MainNav } from "@/src/components/MainNav";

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
  title: "Ayuda Colombia - Acopios Verificados",
  description:
    "PWA comunitaria para consultar y verificar puntos de ayuda tras un terremoto en Colombia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-stone-50 text-stone-950">
        <MainNav />
        {children}
      </body>
    </html>
  );
}
