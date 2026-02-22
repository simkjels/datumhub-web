import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Providers from "./providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DatumHub — Open Data Catalog",
  description: "Discover and download open datasets.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <Providers>
          <NavBar />
          <main className="flex-1">{children}</main>
          <footer className="text-center py-6 text-xs text-slate-400 border-t border-slate-200 bg-white">
            Open datasets, open source ·{" "}
            <a href="https://datumhub.fly.dev/docs" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
              API docs
            </a>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
