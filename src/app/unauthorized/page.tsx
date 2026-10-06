import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="max-w-md mx-auto my-16 text-center space-y-6">
      <div className="w-16 h-16 bg-rainbow-coral border-2 border-charcoal text-white flex items-center justify-center mx-auto shadow-brutal">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-[11px] font-bold px-2 py-0.5 bg-canary border border-charcoal uppercase">
          KODE 403: AKSES DITOLAK
        </span>
        <h1 className="text-2xl font-black uppercase tracking-tight">
          Akses Tidak Diizinkan
        </h1>
        <p className="text-xs text-graphite font-mono max-w-sm mx-auto leading-relaxed">
          Anda tidak memiliki hak akses (role) yang diperlukan untuk membuka halaman ini. Hak akses mahasiswa dan admin dibatasi secara ketat di server.
        </p>
      </div>

      <div className="pt-4 flex justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 brutal-btn-secondary text-xs uppercase flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Halaman Utama</span>
        </Link>
        <Link
          href="/login"
          className="px-5 py-2.5 brutal-btn-primary text-xs uppercase"
        >
          Masuk Ulang
        </Link>
      </div>
    </div>
  );
}
