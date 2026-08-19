import { ArrowLeft, Award, X } from "lucide-react";
import { formatWhenShort } from "../utils/helpers";

export default function BadgeGallery({ t, badgeCollection, onBack, onRequestRemoveBadge }) {
  // Agrupa las insignias ganadas por ciclo, en orden de aparición, conservando
  // el índice original dentro de badgeCollection para poder borrarlas 1 a 1.
  const groups = [];
  badgeCollection.forEach((b, originalIndex) => {
    let group = groups.find((g) => g.cycleIndex === b.cycleIndex);
    if (!group) {
      group = { cycleIndex: b.cycleIndex, cycleLabel: b.cycleLabel, badges: [] };
      groups.push(group);
    }
    group.badges.push({ ...b, originalIndex });
  });
  groups.sort((a, b) => b.cycleIndex - a.cycleIndex);

  return (
    <div className="max-w-xl lg:max-w-2xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} mb-1 flex items-center gap-2`}>
        <Award size={24} /> Mis insignias
      </h1>
      <p className={`${t.sub} mb-5`}>
        {badgeCollection.length
          ? `Has ganado ${badgeCollection.length} insignia${badgeCollection.length === 1 ? "" : "s"} en total. Toca la ✕ de una insignia para quitarla y reiniciar su ejercicio.`
          : "Aún no has ganado ninguna insignia. ¡Completa tu primera semana!"}
      </p>

      {groups.length === 0 ? (
        <div className={`${t.card} rounded-2xl shadow-sm py-10 text-center ${t.emptyText}`}>
          Cuando ganes una insignia aparecerá aquí 🏅
        </div>
      ) : (
        <div className="space-y-5">
          {groups.map((g) => (
            <div key={g.cycleIndex} className={`${t.card} rounded-2xl shadow-sm p-4`}>
              <div className={`text-sm font-bold ${t.accent} mb-3`}>{g.cycleLabel}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {g.badges.map((b) => (
                  <div key={b.originalIndex} className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 ${t.iconBg}`}>
                    <span className="text-2xl flex-shrink-0">{b.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm truncate">{b.title}</div>
                      <div className={`text-[11px] ${t.sub2}`}>{formatWhenShort(new Date(b.earnedAt))}</div>
                    </div>
                    <button
                      onClick={() => onRequestRemoveBadge(b.originalIndex)}
                      title="Quitar insignia y reiniciar su ejercicio"
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 bg-stone-900/10 hover:bg-red-500 hover:text-white transition"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
