import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

export default function WaitSignalGame({ t }) {
  const [status, setStatus] = useState("idle"); // idle | waiting | ready | tooSoon | success
  const [progressPct, setProgressPct] = useState(0);
  const [round, setRound] = useState(0);
  const [best, setBest] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(0);
  const durationRef = useRef(0);

  function clearAnim() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }

  function tick() {
    const elapsed = performance.now() - startTimeRef.current;
    const pct = Math.min(100, (elapsed / durationRef.current) * 100);
    setProgressPct(pct);
    if (pct >= 100) {
      setStatus("ready");
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }

  function startRound() {
    clearAnim();
    setProgressPct(0);
    setStatus("waiting");
    durationRef.current = 2200 + Math.random() * 2600; // entre 2.2s y 4.8s de espera
    startTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => () => clearAnim(), []);

  function handleTap() {
    if (status === "waiting") {
      clearAnim();
      setStatus("tooSoon");
      return;
    }
    if (status === "ready") {
      const newRound = round + 1;
      setRound(newRound);
      setBest((b) => Math.max(b, newRound));
      setStatus("success");
    }
  }

  function nextRound() {
    startRound();
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Rondas ganadas: {round}</div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor: {best}</div>
      </div>

      {status === "idle" && (
        <>
          <p className={`text-sm font-semibold ${t.sub} text-center max-w-xs`}>Espera a que el círculo se llene y se ponga verde. No toques antes de tiempo.</p>
          <button onClick={startRound} className="display px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-2">
            <RotateCcw size={16} /> Empezar
          </button>
        </>
      )}

      {(status === "waiting" || status === "ready") && (
        <>
          <div
            onClick={handleTap}
            className={`relative w-48 h-48 rounded-full flex items-center justify-center cursor-pointer select-none transition-colors ${
              status === "ready" ? "bg-emerald-400" : "bg-amber-300"
            }`}
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="46" fill="none" stroke="white" strokeWidth="8"
                strokeDasharray={2 * Math.PI * 46}
                strokeDashoffset={2 * Math.PI * 46 * (1 - progressPct / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="text-3xl font-bold text-white display z-10">{status === "ready" ? "¡YA!" : "Espera…"}</span>
          </div>
          <p className={`text-xs ${t.sub2}`}>Toca el círculo justo cuando diga "¡YA!"</p>
        </>
      )}

      {status === "tooSoon" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-5 text-center`}>
          <div className="text-3xl mb-1">⏳</div>
          <div className="font-bold text-amber-600">¡Tocaste muy pronto! Hay que aprender a esperar.</div>
          <button onClick={startRound} className="display mt-4 px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold">Intentar de nuevo</button>
        </div>
      )}

      {status === "success" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-5 text-center`}>
          <div className="text-3xl mb-1">🎉</div>
          <div className={`font-bold ${t.accent}`}>¡Perfecto! Esperaste el momento justo.</div>
          <button onClick={nextRound} className="display mt-4 px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">Siguiente ronda</button>
        </div>
      )}
    </div>
  );
}
