import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { TopBar } from "@/components/TopBar";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NewCo: A Technical POV",
  description:
    "A technical point of view on building NewCo, prepared for Liv by Davis Handler.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body>
        <TopBar />
        {children}
        <footer className="no-print border-t border-line mt-24 hidden lg:block">
          <div className="mx-auto max-w-[var(--container-page)] px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-[0.82rem] text-muted">
              <span className="font-heading font-semibold text-ink">Davis Handler</span>{" "}
              · A technical point of view
            </div>
            <div className="text-[0.78rem] text-muted">
              Confidential · Prepared for Liv · Refers to the company as &ldquo;NewCo&rdquo;
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
