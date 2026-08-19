import { Play, Pause, Square } from "lucide-react";
import { CUES } from "../data/cycles";

export default function Timer({ currentExercise, remaining, paused, cueIndex, onTogglePause, onStop }) {
  if (!currentExercise) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center bg-emerald-800 text-white">
      <h2 className="text-lg sm:text-xl font-semibold opacity-90">{currentExercise.name}</h2>
      <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
        <div
          className="breath-circle w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-[0_0_40px_rgba(217,164,65,.5)]"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        />
        <div className="display absolute text-4xl sm:text-5xl font-extrabold drop-shadow">
          {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
        </div>
      </div>
      <div className="display text-lg sm:text-xl tracking-wide min-h-[1.5rem]">{CUES[cueIndex]}</div>
      <div className="flex gap-3 mt-2">
        <button
          onClick={onTogglePause}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/40 font-semibold"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />} {paused ? "Reanudar" : "Pausar"}
        </button>
        <button
          onClick={onStop}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/40 font-semibold"
        >
          <Square size={16} /> Detener
        </button>
      </div>
    </div>
  );
}
