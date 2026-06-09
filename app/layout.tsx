import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google"; // 1. Adicione a Inter aqui
import "./global/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Configure a Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // Usaremos isso se precisar de CSS puro
});

export const metadata: Metadata = {
  title: "Alpha OS - Serralheria",
  description: "Sistema de Gestão de Ordens",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br" // Mudei para português
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      {/* 3. Aplique a classe 'inter.className' aqui */}
      <body className={`${inter.className} min-h-full flex flex-col bg-[#e9e9e9]`}>
        {children}
      </body>
    </html>
  );
}