import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const PADS = [
  { id: 0, base: "bg-red-400", active: "bg-red-300 shadow-[0_0_25px_6px_rgba(248,113,113,0.9)]" },
  { id: 1, base: "bg-emerald-400", active: "bg-emerald-300 shadow-[0_0_25px_6px_rgba(52,211,153,0.9)]" },
  { id: 2, base: "bg-amber-400", active: "bg-amber-300 shadow-[0_0_25px_6px_rgba(251,191,36,0.9)]" },
  { id: 3, base: "bg-sky-400", active: "bg-sky-300 shadow-[0_0_25px_6px_rgba(56,189,248,0.9)]" },
];

export default function SimonGame({ t }) {
  const [sequence, setSequence] = useState([]);
  const [playerStep, setPlayerStep] = useState(0);
  const [litPad, setLitPad] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | showing | waiting | over
  const [best, setBest] = useState(0);
  const timeoutsRef = useRef([]);

  function clearTimers() {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }

  function startGame() {
    clearTimers();
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    setPlayerStep(0);
    setStatus("showing");
  }

  function playSequence(seq) {
    setStatus("showing");
    seq.forEach((padId, i) => {
      const t1 = setTimeout(() => setLitPad(padId), i * 700);
      const t2 = setTimeout(() => setLitPad(null), i * 700 + 400);
      timeoutsRef.current.push(t1, t2);
    });
    const tEnd = setTimeout(() => setStatus("waiting"), seq.length * 700);
    timeoutsRef.current.push(tEnd);
  }

  useEffect(() => {
    if (status === "showing" && sequence.length) playSequence(sequence);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence]);

  useEffect(() => () => clearTimers(), []);

  function handlePadClick(padId) {
    if (status !== "waiting") return;
    setLitPad(padId);
    setTimeout(() => setLitPad(null), 200);

    if (padId === sequence[playerStep]) {
      if (playerStep + 1 === sequence.length) {
        setBest((b) => Math.max(b, sequence.length));
        const t1 = setTimeout(() => {
          setSequence((prev) => [...prev, Math.floor(Math.random() * 4)]);
          setPlayerStep(0);
        }, 500);
        timeoutsRef.current.push(t1);
        setStatus("showing");
      } else {
        setPlayerStep((p) => p + 1);
      }
    } else {
      setBest((b) => Math.max(b, sequence.length - 1));
      setStatus("over");
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>
          Ronda: {sequence.length || 0}
        </div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor: {best}</div>
        <button
          onClick={startGame}
          className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}
        >
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "over" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">💫</div>
          <div className={`font-bold ${t.accent}`}>¡Llegaste a la ronda {sequence.length}!</div>
          <div className={`text-xs ${t.sub2} mt-1`}>Toca "Reiniciar" para intentarlo de nuevo.</div>
        </div>
      )}
      {status === "showing" && sequence.length > 0 && (
        <div className={`text-sm font-semibold ${t.sub}`}>Mira bien la secuencia…</div>
      )}
      {status === "waiting" && <div className={`text-sm font-semibold ${t.sub}`}>¡Tu turno! Repite la secuencia.</div>}
      {status === "idle" && <div className={`text-sm font-semibold ${t.sub}`}>Presiona "Empezar" para jugar.</div>}

      <div className="grid grid-cols-2 gap-3 w-56 sm:w-64">
        {PADS.map((pad) => (
          <button
            key={pad.id}
            onClick={() => handlePadClick(pad.id)}
            disabled={status !== "waiting"}
            className={`aspect-square rounded-2xl transition-all duration-150 ${
              litPad === pad.id ? pad.active : pad.base
            } ${status !== "waiting" ? "opacity-90" : "hover:brightness-110 active:scale-95"}`}
          />
        ))}
      </div>
    </div>
  );
}
