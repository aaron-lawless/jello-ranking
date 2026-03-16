import { Analytics } from "@vercel/analytics/react";
import clsx from "clsx";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NextJs-FullStack-App-Blog-APP",
    template: "%s — NextJs-FullStack-App-Blog-APP",
  },
  description: "A full-stack blog built with Next.js, Prisma, and NextAuth.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(geistSans.variable, geistMono.variable, "antialiased")}
      >
        <Providers>
          <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <main className="flex-1 w-full max-w-4xl px-6 py-12 mx-auto">
              {children}
            </main>
            <footer className="w-full max-w-4xl px-6 py-8 mx-auto text-sm text-center text-gray-400">
              Built with Next.js 16, React 19, Prisma & NextAuth.js
            </footer>
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
