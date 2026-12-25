import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Static Metadata API (Unit V concept preview!):
// Browser tab title aur SEO description yahin se set hota hai
export const metadata = {
  title: "INT257 Next.js Study & Practice Lab",
  description:
    "Hands-on Next.js App Router study workspace for INT257 in English & Hinglish.",
};

// RootLayout har page ke around wrap hota hai — <html> aur <body> yahin mandatory hote hain.
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {/* Next.js 16 Cache Components me usePathname() wala Navbar Suspense me rakhte hain */}
        <Suspense fallback={<div className="h-14 border-b border-slate-200 bg-white" />}>
          <Navbar />
        </Suspense>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          INT257: Modern Web Application Development • Study & Practice Lab (Next.js 16 App Router)
        </footer>
      </body>
    </html>
  );
}
