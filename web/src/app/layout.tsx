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
  title: "PondokTalent - Pusat Karir Alumni Pesantren Indonesia",
  description: "Platform pencarian kerja khusus alumni pesantren. Hubungkan talenta terbaik dengan perusahaan dan bisnis di seluruh Indonesia.",
  keywords: ["pesantren", "lowongan kerja", "alumni pesantren", "santri", "pondok talent", "karir"],
  icons: {
    icon: "/pondoktalent.png",
    shortcut: "/pondoktalent.png",
    apple: "/pondoktalent.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
