import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto my-16 text-center space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-paper border border-hairline text-ink flex items-center justify-center mx-auto text-xl font-mono">
        404
      </div>

      <div className="space-y-2">
        <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
          HALAMAN TIDAK DITEMUKAN
        </span>
        <h1 className="text-2xl font-normal tracking-tight text-ink">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-xs text-ash max-w-sm mx-auto leading-relaxed">
          Halaman yang Anda tuju tidak ditemukan atau URL telah dipindahkan.
        </p>
      </div>

      <div className="pt-2 flex justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}
