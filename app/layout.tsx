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
  title: "Shaurav Kumar — Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in Next.js, React, Node.js & TypeScript. B.Tech CSE (MAKAUT). Building fast, scalable web applications. Open to full-time roles and freelance projects.",
  keywords: [
    "Shaurav Kumar",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js",
    "TypeScript",
    "Web Developer India",
    "MAKAUT",
    "Portfolio",
  ],
  authors: [{ name: "Shaurav Kumar" }],
  creator: "Shaurav Kumar",
  openGraph: {
    title: "Shaurav Kumar — Full-Stack Developer",
    description:
      "Building fast, scalable web apps with Next.js, React & Node.js. Open to work.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaurav Kumar — Full-Stack Developer",
    description: "Full-Stack Developer. Next.js · React · Node.js · TypeScript",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
