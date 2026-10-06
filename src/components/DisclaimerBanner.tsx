import { AlertCircle } from "lucide-react";

export default function DisclaimerBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-canary border-2 border-charcoal p-3.5 shadow-brutal-sm flex items-start sm:items-center gap-3 ${className}`}
    >
      <div className="p-1 bg-charcoal text-canary rounded-[2px] shrink-0">
        <AlertCircle className="w-5 h-5" />
      </div>
      <div className="text-xs font-mono font-medium text-charcoal leading-relaxed">
        <strong className="font-bold underline uppercase mr-1">
          Catatan Akademik Resmi:
        </strong>
        Hasil perhitungan pada sistem ini merupakan <strong>rekomendasi berbasis metode Multi Attribute Utility Theory (MAUT)</strong> untuk membantu pertimbangan mahasiswa, dan <strong>BUKAN merupakan keputusan akademik final</strong>. Keputusan pemilihan peminatan tetap berada pada mahasiswa melalui konsultasi dengan Dosen Pembimbing Akademik / Ketua Program Studi.
      </div>
    </div>
  );
}
