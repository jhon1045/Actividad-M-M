import { ArrowLeft, Play } from "lucide-react";

export default function Detail({ t, currentExercise, onBack, onStart }) {
  if (!currentExercise) return null;

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent}`}>{currentExercise.name}</h1>
      <p className={`${t.sub2} font-semibold mb-5`}>Duración: {currentExercise.minutes} min</p>
      <div className={`${t.card} rounded-2xl shadow-sm divide-y ${t.divide} mb-6`}>
        {currentExercise.steps.map((s, i) => (
          <div key={i} className="flex gap-3 px-5 py-3.5">
            <span
              className={`display w-6 h-6 rounded-full ${t.iconBg} ${t.accent} text-xs font-bold flex items-center justify-center flex-shrink-0`}
            >
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed">{s}</p>
          </div>
        ))}
      </div>
      <button
        onClick={onStart}
        className="display flex items-center justify-center gap-2 w-full sm:w-auto sm:px-10 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold"
      >
        <Play size={18} fill="currentColor" /> Empezar ejercicio
      </button>
    </div>
  );
}
