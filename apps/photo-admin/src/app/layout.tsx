import type { Metadata } from "next";
import { Geist, Geist_Mono, EB_Garamond } from "next/font/google";
import "./globals.css";
import { AdminSideNav } from "./components/AdminSideNav";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";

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
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider>
          <div
            className={`${geistSans.variable} ${geistMono.variable} ${ebGaramond.variable} flex h-screen bg-surface-container text-on-surface`}
          >
            <AdminSideNav />
            <main className="flex-1 overflow-auto rounded-l-4xl bg-background p-4 text-on-background">
              {children}
            </main>
          </div>
          <Notifications />
        </MantineProvider>
      </body>
    </html>
  );
}
