import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AdminSideNav } from "./components/AdminSideNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Photo Portfolio Admin",
  description: "Photo Portfolio Admin application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex h-screen bg-surface-container text-on-surface`}
      >
        <AdminSideNav />
        <main className="flex-1 overflow-auto p-4 bg-background text-on-background rounded-l-4xl">
          {children}
        </main>
      </body>
    </html>
  );
}
