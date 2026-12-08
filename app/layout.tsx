import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OrganizeIt — Mini Kanban Board",
  description:
    "Sistem manajemen tugas sederhana untuk tim kecil. Kelola tugas dengan tiga kolom permanen: Akan Dikerjakan, Sedang Dikerjakan, dan Selesai.",
  icons: {
    icon: "/organizeit-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
