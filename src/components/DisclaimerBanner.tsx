import { Info } from "lucide-react";

export default function DisclaimerBanner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-2.5 px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 shadow-sm ${className}`}
    >
      <div className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center shrink-0">
        <Info className="w-3.5 h-3.5 text-slate-700" />
      </div>
      <p className="leading-snug">
        <strong className="text-slate-900 font-medium">Catatan:</strong> Hasil ini merupakan rekomendasi pemilihan peminatan dan bukan keputusan akademik final. Silakan diskusikan hasil rekomendasi ini dengan Dosen Pembimbing Akademik Anda.
      </p>
    </div>
  );
}
