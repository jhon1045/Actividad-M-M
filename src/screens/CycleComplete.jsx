import { PartyPopper, Sparkles } from "lucide-react";
import Confetti from "../components/Confetti";

export default function CycleComplete({ t, cycle, nextCycleLabel, userName, onStartNewCycle }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center overflow-hidden">
      <Confetti count={90} />

      <div className="text-7xl animate-bounce">🎉</div>

      <div
        className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full ${t.iconBg} ${t.accent}`}
      >
        <PartyPopper size={14} /> Ciclo completado
      </div>

      <h1 className={`display text-3xl sm:text-4xl font-extrabold ${t.accent}`}>
        ¡Felicidades, {userName}!
      </h1>
      <p className={`${t.sub} max-w-sm`}>
        Terminaste las 6 semanas y los 18 ejercicios de <strong>{cycle.label}</strong>. Ganaste todas las
        insignias de este ciclo y el súper regalo final.
      </p>

      <div className={`${t.card} rounded-2xl shadow-sm p-5 max-w-sm w-full mt-2`}>
        <div className={`text-xs font-bold uppercase tracking-wide ${t.sub2} mb-3`}>Insignias de este ciclo</div>
        <div className="flex gap-2 flex-wrap justify-center">
          {cycle.weekRewards.map((r, i) => (
            <div
              key={i}
              className={`w-11 h-11 rounded-full flex items-center justify-center text-xl border-2 ${t.iconBg} border-amber-400`}
              title={r.title}
            >
              {r.icon}
            </div>
          ))}
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-xl border-2 border-amber-400 bg-amber-400/20"
            title={cycle.superGift.title}
          >
            {cycle.superGift.icon}
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-1.5 text-sm font-semibold ${t.accent} mt-3`}>
        <Sparkles size={16} /> Preparando ejercicios nuevos: {nextCycleLabel}
      </div>

      <button
        onClick={onStartNewCycle}
        className="display mt-2 px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg"
      >
        ¡Empezar el nuevo ciclo!
      </button>
    </div>
  );
}
