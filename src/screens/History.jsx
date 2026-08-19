import { ArrowLeft, Check, Trash2, Download } from "lucide-react";
import { formatWhen } from "../utils/helpers";

export default function History({ t, history, userName, onBack, onRequestDelete, onDownload }) {
  return (
    <div className="max-w-xl lg:max-w-2xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} mb-1`}>Historial de ejercicios</h1>
      <p className={`${t.sub} mb-5`}>
        {history.length
          ? `${history.length} ejercicio${history.length === 1 ? "" : "s"} completado${
              history.length === 1 ? "" : "s"
            }.`
          : "Aún no has completado ningún ejercicio."}
      </p>

      {history.length === 0 ? (
        <div className={`${t.card} rounded-2xl shadow-sm py-10 text-center ${t.emptyText}`}>
          Cuando termines un ejercicio aparecerá aquí 🌱
        </div>
      ) : (
        <div className={`${t.card} rounded-2xl shadow-sm divide-y ${t.divide} mb-6`}>
          {history.map((h, idx) => (
            <div key={idx} className="flex items-start gap-3 px-5 py-3.5">
              <span
                className={`w-9 h-9 rounded-full ${t.iconBg} ${t.accent} flex items-center justify-center flex-shrink-0`}
              >
                <Check size={16} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">{h.name}</div>
                <div className={`text-[11px] font-bold ${t.accent} uppercase`}>{h.week}</div>
                <div className={`text-xs ${t.sub2}`}>{formatWhen(h.when)}</div>
                {h.comment && (
                  <div className={`text-sm ${t.commentBg} rounded-lg px-2.5 py-1.5 mt-1.5`}>💬 {h.comment}</div>
                )}
              </div>
              <button onClick={() => onRequestDelete(idx)} className="text-orange-400 hover:text-orange-600 p-1 flex-shrink-0">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onDownload}
        className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold"
      >
        <Download size={18} /> Descargar PDF
      </button>

      {/* Área oculta usada solo al imprimir / exportar PDF */}
      <div id="print-area">
        <div style={{ borderBottom: "2px solid #2D3B36", paddingBottom: 12, marginBottom: 20 }}>
          <h1 className="display" style={{ fontSize: 22, color: "#2D3B36", margin: "0 0 4px" }}>
            Actividades MyM — Historial de {userName}
          </h1>
          <p style={{ fontSize: 12, color: "#555" }}>{history.length} ejercicio(s) completado(s)</p>
        </div>
        {history.map((h, idx) => (
          <div key={idx} style={{ padding: "12px 0", borderBottom: "1px solid #ddd" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="display" style={{ fontWeight: 700, fontSize: 14.5, color: "#2D3B36" }}>
                {idx + 1}. {h.name}
              </span>
              <span style={{ fontSize: 11, color: "#777" }}>{formatWhen(h.when)}</span>
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: "#059669", textTransform: "uppercase", marginTop: 2 }}>
              {h.week}
            </div>
            {h.comment && (
              <div style={{ fontSize: 12.5, color: "#444", fontStyle: "italic", marginTop: 6 }}>"{h.comment}"</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
