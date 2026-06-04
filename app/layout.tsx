import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OMNIAPATH Logs · 成长记录",
  description:
    "面向青少年的 build-in-public 成长记录平台 — 学生记录项目进展,沉淀成一条成长时间线和一份作品集。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-white text-brand-ink antialiased">
        {children}
      </body>
    </html>
  );
}
