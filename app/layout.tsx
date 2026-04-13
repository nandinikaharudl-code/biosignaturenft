import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import WalletConnect from "@/components/WalletConnect";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BioSignatureNFT | Encode Your Identity",
  description: "Generate and mint your AI-powered BioSignature on the Nero Chain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F19] text-white font-sans selection:bg-purple-500/30">
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0F19]/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-blue-500 to-purple-600 flex flex-col items-center justify-center transform group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <span className="text-white font-bold text-lg leading-none">B</span>
              </div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500">
                BioSig
              </span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/create" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Mint
              </Link>
              <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Dashboard
              </Link>
              <WalletConnect />
            </nav>
          </div>
        </header>
        <main className="flex-1 flex flex-col relative w-full">
          {/* subtle abstract background effects */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 mix-blend-screen rounded-full blur-[128px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 mix-blend-screen rounded-full blur-[128px] pointer-events-none" />
          {children}
        </main>
      </body>
    </html>
  );
}
