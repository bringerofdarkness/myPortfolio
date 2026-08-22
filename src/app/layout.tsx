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
  title: "Md. Shahrul Zakaria | AI Engineer & Software Engineer Portfolio",
  description: "Personal engineering portfolio of Md. Shahrul Zakaria, an AI & Software Engineer graduate specializing in Generative AI, RAG architectures, FastAPI backends, and Medallion data pipelines.",
  keywords: ["AI Engineer", "Software Engineer", "RAG Systems", "LangGraph", "FastAPI", "Python Developer", "Data Engineering", "Machine Learning Portfolio", "Bangladesh Developer"],
  authors: [{ name: "Md. Shahrul Zakaria" }],
  openGraph: {
    title: "Md. Shahrul Zakaria | AI & Software Engineer Portfolio",
    description: "I build practical AI applications, intelligent backend systems, and data-driven pipelines.",
    type: "website",
    locale: "en_US",
    siteName: "Md. Shahrul Zakaria Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
