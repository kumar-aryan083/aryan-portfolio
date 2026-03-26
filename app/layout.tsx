import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AnimatedBackground from "@/components/AnimatedBackground";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kumar Aryan | Software Engineer",
  description: "Portfolio of Kumar Aryan, Backend Focused Software Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.className} text-slate-200 antialiased selection:bg-blue-500/30`}
      >
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
