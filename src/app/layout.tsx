import { list } from "@/lib/school";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "SMK Fauzaniyyah",
  description: "Website Resmi SMK Fauzaniyyah",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        className={`${geistSans.className} antialiased min-h-screen flex flex-col`}
      >
        {/* Tambahkan Navbar di sini */}
        <Navbar profile={(await list("profil"))[0]} />

        {/* Main Content (halaman yang berubah-ubah) */}
        <main className="flex-grow">{children}</main>

        {/* Tambahkan Footer di sini */}
        <Footer contact={(await list("kontak"))[0]} />
      </body>
    </html>
  );
}
