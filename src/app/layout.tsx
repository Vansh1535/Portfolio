import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vansh Lilani | Portfolio",
  description:
    "Portfolio of Vansh Lilani — MERN Stack Developer & AI Enthusiast based in Thane, Maharashtra, India.",
  keywords: [
    "Vansh Lilani",
    "MERN Stack Developer",
    "AI Engineer",
    "Portfolio",
    "Next.js",
  ],
  authors: [{ name: "Vansh Lilani" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
