import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="max-w-md mx-auto my-16 text-center space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-paper border border-hairline text-ink flex items-center justify-center mx-auto">
        <ShieldAlert className="w-6 h-6 text-ash" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
          KODE 403: AKSES DITOLAK
        </span>
        <h1 className="text-2xl font-normal tracking-tight text-ink">
          Akses Tidak Diizinkan
        </h1>
        <p className="text-xs text-ash max-w-sm mx-auto leading-relaxed">
          Anda tidak memiliki hak akses (role) yang diperlukan untuk membuka halaman ini. Hak akses mahasiswa dan admin dibatasi secara ketat di server.
        </p>
      </div>

      <div className="pt-2 flex justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 bg-paper border border-hairline rounded-md hover:bg-bone text-xs text-ink flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-ash" />
          <span>Halaman Utama</span>
        </Link>
        <Link
          href="/login"
          className="px-5 py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors"
        >
          Masuk Ulang
        </Link>
      </div>
    </div>
  );
}
