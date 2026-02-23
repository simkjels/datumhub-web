import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Providers from "./providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://datumhub.org"),
  title: "DatumHub — Open Data Catalog",
  description: "Discover and download open datasets from publishers worldwide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      style={{ backgroundColor: "var(--color-bg)", colorScheme: "light dark" }}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('dh_theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col`}
        style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
      >
        <Providers>
          <NavBar />
          <main className="flex-1">{children}</main>
          <footer
            className="py-6 text-center"
            style={{ borderTop: "1px solid var(--color-border)" }}
          >
            <p className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
              Open datasets, open source ·{" "}
              <a
                href="https://datumhub.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--color-text-muted)" }}
              >
                API docs
              </a>
              {" "}·{" "}
              <a
                href="https://github.com/simkjels/datum"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--color-text-muted)" }}
              >
                GitHub
              </a>
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
