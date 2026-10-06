import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "SPK Rekomendasi Peminatan Mahasiswa | MAUT Method",
  description:
    "Sistem Pendukung Keputusan Rekomendasi Peminatan Mahasiswa Program Studi Sistem Informasi menggunakan Multi Attribute Utility Theory (MAUT).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-cream-paper text-charcoal min-h-screen flex flex-col font-mono selection:bg-canary selection:text-charcoal">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>

        {/* MotherDuck Style Footer */}
        <footer className="w-full bg-frost border-t-2 border-charcoal py-8 mt-12 font-mono text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl select-none">🦆</span>
              <div>
                <span className="font-bold block text-sm">
                  SPK REKOMENDASI PEMINATAN SISTEM INFORMASI
                </span>
                <span className="text-[11px] text-pencil block">
                  Metode Multi Attribute Utility Theory (MAUT) • V1.1 MVP
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-graphite">
              <span className="bg-chalk px-2.5 py-1 border border-charcoal text-charcoal">
                A1: E-Bisnis
              </span>
              <span className="bg-chalk px-2.5 py-1 border border-charcoal text-charcoal">
                A2: Data Science
              </span>
              <span className="bg-chalk px-2.5 py-1 border border-charcoal text-charcoal">
                A3: Perancangan Sistem
              </span>
            </div>

            <div className="text-[11px] text-pencil">
              &copy; {new Date().getFullYear()} Program Studi Sistem Informasi. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
