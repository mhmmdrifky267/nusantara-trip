import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nusatra Trip",
  description: "Paket tour, sewa mobil, dan panduan wisata seluruh Indonesia",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const setting = await prisma.companySetting.findUnique({ where: { key: "whatsapp" } });
  const whatsappNumber = setting?.value ?? "6281234567890";

  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SessionProviderWrapper>
          <Header whatsappNumber={whatsappNumber} />
          <div className="flex-1">{children}</div>
          <Footer />
        </SessionProviderWrapper>
      </body>
    </html>
  );
}