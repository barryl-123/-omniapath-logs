import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OMNIAPATH · Founder Journey",
  description:
    "OMNIAPATH Founder Journey — 学生创业旅程的过程式 ePortfolio:记录(input)→ 证据 → AI 产出(output)。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-white text-brand-ink antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
