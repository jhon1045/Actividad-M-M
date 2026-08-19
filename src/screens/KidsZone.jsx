import { useState } from "react";
import { ArrowLeft, Sparkles, Play, Plus, Loader2, X } from "lucide-react";
import { KIDS_VIDEOS } from "../data/kidsVideos";

export default function KidsZone({ t, customVideos, addingVideo, onAddVideo, onRemoveCustomVideo, onBack, onOpenVideo }) {
  const [urlInput, setUrlInput] = useState("");

  const allVideos = [...KIDS_VIDEOS, ...customVideos];
  const categories = [...new Set(allVideos.map((v) => v.category))];

  function handleAdd() {
    const value = urlInput.trim();
    if (!value || addingVideo) return;
    onAddVideo(value);
    setUrlInput("");
  }

  return (
    <div className="max-w-xl lg:max-w-3xl mx-auto px-5 sm:px-8 lg:px-10 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} mb-1 flex items-center gap-2`}>
        <Sparkles size={24} /> Zona de Kids
      </h1>
      <p className={`${t.sub} mb-4`}>
        Videos para ver y practicar. Se pueden pausar y ver en pantalla grande, pero no adelantar.
      </p>

      {/* Agregar video por URL */}
      <div className={`${t.card} rounded-2xl shadow-sm p-4 mb-6`}>
        <label className={`text-xs font-bold uppercase tracking-wide ${t.sub2} mb-2 block`}>
          Agregar un video de YouTube
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Pega aquí el enlace de YouTube…"
            className={`flex-1 min-w-0 rounded-xl border ${t.inputBorder} ${t.inputBg} px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-400`}
          />
          <button
            onClick={handleAdd}
            disabled={addingVideo || !urlInput.trim()}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm flex-shrink-0"
          >
            {addingVideo ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
            {addingVideo ? "Agregando…" : "Agregar"}
          </button>
        </div>
        <p className={`text-[11px] ${t.sub2} mt-2`}>
          El sistema detecta el título automáticamente y lo clasifica solo: meditación, concentración, imitación, estimulación o ejercicios.
        </p>
      </div>

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className={`text-sm font-bold uppercase tracking-wide ${t.sub2} mb-2.5`}>{cat}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {allVideos.filter((v) => v.category === cat).map((v) => (
                <div key={v.id} className="relative">
                  <button
                    onClick={() => onOpenVideo(v)}
                    className={`${t.card} rounded-2xl shadow-sm overflow-hidden text-left transition active:scale-[0.98] w-full`}
                  >
                    <div className="relative aspect-video bg-stone-200">
                      <img
                        src={`https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`}
                        alt={v.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-stone-900/20">
                        <div className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center">
                          <Play size={20} className="text-emerald-700 ml-0.5" fill="currentColor" />
                        </div>
                      </div>
                      {v.custom && (
                        <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wide bg-white/90 text-emerald-700 px-2 py-0.5 rounded-full">
                          Agregado por ti
                        </span>
                      )}
                    </div>
                    <div className="px-3.5 py-3">
                      <div className="font-semibold text-sm leading-snug">{v.title}</div>
                      <div className={`text-xs ${t.sub2} mt-0.5 line-clamp-2`}>{v.description}</div>
                    </div>
                  </button>
                  {v.custom && (
                    <button
                      onClick={() => onRemoveCustomVideo(v.id)}
                      title="Quitar video"
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 hover:bg-red-500 hover:text-white flex items-center justify-center transition"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
