import { AlertTriangle } from "lucide-react";

export default function ConfirmModal({ t, title, message, confirmText = "Sí, borrar", onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 backdrop-blur-sm p-4">
      <div className={`${t.card} rounded-2xl shadow-xl w-full max-w-sm p-6 text-center animate-[pop_.18s_ease-out]`}>
        <div className={`mx-auto w-14 h-14 rounded-full ${t.iconBg} flex items-center justify-center mb-4`}>
          <AlertTriangle className="text-amber-500" size={26} />
        </div>
        <h3 className={`font-bold text-lg ${t.text}`} style={{ fontFamily: "'Baloo 2', sans-serif" }}>
          {title}
        </h3>
        {message && <p className={`text-sm ${t.sub} mt-2`}>{message}</p>}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className={`flex-1 py-2.5 rounded-xl font-semibold ${t.accent} ${t.iconBg} transition`}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-orange-500 hover:bg-orange-600 transition"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
