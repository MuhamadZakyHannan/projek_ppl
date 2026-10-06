import Link from "next/link";
import { HelpCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto my-16 text-center space-y-6">
      <div className="w-16 h-16 bg-canary border-2 border-charcoal text-charcoal flex items-center justify-center mx-auto shadow-brutal text-2xl font-black">
        404
      </div>

      <div className="space-y-2">
        <span className="text-[11px] font-bold px-2 py-0.5 bg-sky border border-charcoal uppercase">
          HALAMAN TIDAK DITEMUKAN
        </span>
        <h1 className="text-2xl font-black uppercase tracking-tight">
          Oops! Tersesat di Terminal
        </h1>
        <p className="text-xs text-graphite font-mono max-w-sm mx-auto leading-relaxed">
          Halaman yang Anda tuju tidak ditemukan atau URL telah dipindahkan.
        </p>
      </div>

      <div className="pt-4 flex justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 brutal-btn-primary text-xs uppercase flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}
