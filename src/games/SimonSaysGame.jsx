import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const ACTIONS = [
  "aplaude una vez",
  "toca tu nariz",
  "levanta los brazos",
  "salta en tu sitio",
  "cierra los ojos",
  "toca tus rodillas",
  "haz una sonrisa grande",
  "levanta un pie",
];

function makeInstruction() {
  const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
  const withSimon = Math.random() < 0.65; // 65% de las veces sí lleva "Simón dice"
  return {
    text: withSimon ? `Simón dice: ${action}` : action.charAt(0).toUpperCase() + action.slice(1),
    shouldAct: withSimon,
  };
}

export default function SimonSaysGame({ t }) {
  const [status, setStatus] = useState("idle"); // idle | showing | over
  const [round, setRound] = useState(0);
  const [best, setBest] = useState(0);
  const [instruction, setInstruction] = useState(null);
  const timeoutRef = useRef(null);

  function clearTimer() {
    clearTimeout(timeoutRef.current);
  }

  function nextInstruction() {
    const instr = makeInstruction();
    setInstruction(instr);
    setStatus("showing");
    // si no responde a tiempo y debía actuar, se considera que "esperó de más" (no penaliza, solo pasa)
    timeoutRef.current = setTimeout(() => {
      if (!instr.shouldAct) {
        advanceRound();
      }
    }, 3200);
  }

  function startGame() {
    clearTimer();
    setRound(0);
    nextInstruction();
  }

  useEffect(() => () => clearTimer(), []);

  function advanceRound() {
    clearTimer();
    setRound((r) => {
      const nr = r + 1;
      setBest((b) => Math.max(b, nr));
      return nr;
    });
    nextInstruction();
  }

  function handleResponse(didAct) {
    if (status !== "showing" || !instruction) return;
    clearTimer();
    if (didAct === instruction.shouldAct) {
      advanceRound();
    } else {
      setStatus("over");
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Ronda: {round}</div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor: {best}</div>
        <button onClick={startGame} className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "idle" && (
        <p className={`text-sm font-semibold ${t.sub} text-center max-w-xs`}>
          Solo debes hacer la acción si empieza con "Simón dice". Si no lo dice, no hagas nada.
        </p>
      )}

      {status === "over" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">🙊</div>
          <div className={`font-bold ${t.accent}`}>¡Llegaste a la ronda {round}! Casi controlas el impulso.</div>
        </div>
      )}

      {status === "showing" && instruction && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-6 text-center max-w-xs`}>
          <div className="text-3xl mb-2">🗣️</div>
          <div className={`display text-lg font-bold ${t.accent}`}>{instruction.text}</div>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={() => handleResponse(true)}
          disabled={status !== "showing"}
          className="display px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold active:scale-95 transition"
        >
          Lo hago
        </button>
        <button
          onClick={() => handleResponse(false)}
          disabled={status !== "showing"}
          className="display px-6 py-3 rounded-2xl bg-stone-500 hover:bg-stone-600 disabled:opacity-50 text-white font-bold active:scale-95 transition"
        >
          No hago nada
        </button>
      </div>
    </div>
  );
}
