import type { Metadata } from "next";
import "./globals.css";
import Header from "./Header";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Jello Rankings",
  description: "Rate and rank jello creations.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          <div className="flex min-h-screen flex-col bg-gray-50">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
