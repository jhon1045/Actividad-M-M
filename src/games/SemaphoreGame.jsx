import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const TARGET_STEPS = 10;

export default function SemaphoreGame({ t }) {
  const [light, setLight] = useState("red"); // red | green
  const [steps, setSteps] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | playing | won | lost
  const [flash, setFlash] = useState(false); // aviso visual al hacer trampa
  const lightTimerRef = useRef(null);

  function scheduleNextLight(current) {
    const delay = current === "red" ? 1400 + Math.random() * 1400 : 900 + Math.random() * 1200;
    lightTimerRef.current = setTimeout(() => {
      setLight((prev) => {
        const next = prev === "red" ? "green" : "red";
        scheduleNextLight(next);
        return next;
      });
    }, delay);
  }

  function startGame() {
    clearTimeout(lightTimerRef.current);
    setSteps(0);
    setStatus("playing");
    setLight("red");
    scheduleNextLight("red");
  }

  useEffect(() => () => clearTimeout(lightTimerRef.current), []);

  function handleAdvance() {
    if (status !== "playing") return;
    if (light === "green") {
      const next = steps + 1;
      setSteps(next);
      if (next >= TARGET_STEPS) {
        clearTimeout(lightTimerRef.current);
        setStatus("won");
      }
    } else {
      setFlash(true);
      setTimeout(() => setFlash(false), 350);
      setSteps(0); // avanzar en rojo reinicia el camino: hay que esperar
    }
  }

  const pct = Math.min(100, (steps / TARGET_STEPS) * 100);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Avance: {steps}/{TARGET_STEPS}</div>
        <button onClick={startGame} className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "won" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">🏁</div>
          <div className={`font-bold ${t.accent}`}>¡Llegaste a la meta esperando tu turno!</div>
        </div>
      )}
      {status === "idle" && <div className={`text-sm font-semibold ${t.sub}`}>Avanza solo con luz verde. ¡Espera con la roja!</div>}
      {status === "playing" && (
        <div className={`text-sm font-semibold ${light === "green" ? "text-emerald-600" : "text-red-500"}`}>
          {light === "green" ? "¡Luz verde! Puedes avanzar." : "Luz roja: espera…"}
        </div>
      )}

      <div className={`w-56 h-16 rounded-2xl flex items-center justify-center transition-all duration-200 ${
        light === "green" ? "bg-emerald-400" : "bg-red-400"
      } ${flash ? "ring-4 ring-red-600" : ""}`}>
        <span className="text-4xl">{light === "green" ? "🟢" : "🔴"}</span>
      </div>

      <div className={`w-64 h-3 rounded-full ${t.track} overflow-hidden`}>
        <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <button
        onClick={handleAdvance}
        disabled={status !== "playing"}
        className="display px-10 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold active:scale-95 transition"
      >
        Avanzar
      </button>
      <p className={`text-xs ${t.sub2} text-center max-w-xs`}>Si avanzas en rojo, vuelves al inicio del camino: hay que aprender a esperar el momento correcto.</p>
    </div>
  );
}
