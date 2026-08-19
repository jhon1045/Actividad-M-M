import { ArrowLeft, Gamepad2 } from "lucide-react";
import { GAMES } from "../data/games";

export default function GamesZone({ t, onBack, onOpenGame }) {
  return (
    <div className="max-w-xl lg:max-w-3xl mx-auto px-5 sm:px-8 lg:px-10 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} mb-1 flex items-center gap-2`}>
        <Gamepad2 size={24} /> Zona de Juegos
      </h1>
      <p className={`${t.sub} mb-6`}>Mini juegos para practicar memoria, atención y concentración jugando.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {GAMES.map((g) => (
          <button
            key={g.id}
            onClick={() => onOpenGame(g)}
            className={`${t.card} rounded-2xl shadow-sm overflow-hidden text-left transition active:scale-[0.98] hover:shadow-md`}
          >
            <div className={`h-20 bg-gradient-to-br ${g.color} flex items-center justify-center text-4xl`}>{g.icon}</div>
            <div className="px-4 py-3.5">
              <div className="font-bold">{g.title}</div>
              <div className={`text-xs ${t.sub2} mt-1 leading-relaxed`}>{g.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
