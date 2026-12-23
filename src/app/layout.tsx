import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "SPK Rekomendasi Peminatan Mahasiswa | Sistem Informasi",
  description:
    "Sistem Pendukung Keputusan Rekomendasi Peminatan Mahasiswa Program Studi Sistem Informasi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-50/70 text-slate-900 min-h-screen flex flex-col font-sans selection:bg-[#e4f222] selection:text-slate-900">
        <Navbar />
        <main className="flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8">
          {children}
        </main>

        {/* Full-width Responsive Footer */}
        <footer className="w-full bg-white border-t border-slate-200 py-6 mt-12 text-xs text-slate-500">
          <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e4f222] inline-block"></span>
              <span className="text-slate-800 font-medium">
                SPK Peminatan Mahasiswa
              </span>
              <span className="text-slate-400">• Program Studi Sistem Informasi</span>
            </div>

            <div className="text-[11px] text-slate-400">
              &copy; {new Date().getFullYear()} Program Studi Sistem Informasi.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
