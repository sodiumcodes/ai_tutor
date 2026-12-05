// Root HTML layout: loads the fonts and global styles.
import type { Metadata } from "next";
import { Geist_Mono, Outfit, Reenie_Beanie } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const reenie = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-reenie" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Teach, Don't Tell",
  description: "An AI tutor that helps you discover how Binary Search works.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${reenie.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <div aria-hidden="true" className="blob -left-24 top-10 bg-[#ffe4e1]" />
        <div aria-hidden="true" className="blob -right-24 top-64 bg-[#e6e6fa] [animation-delay:-3s]" />
        {children}
        <div aria-hidden="true" className="grain" />
      </body>
    </html>
  );
}
