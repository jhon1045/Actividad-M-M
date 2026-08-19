import { useState } from "react";
import { RotateCcw } from "lucide-react";

const COUNT = 9;

function randomPositions() {
  const positions = [];
  for (let i = 1; i <= COUNT; i++) {
    positions.push({
      num: i,
      top: 8 + Math.random() * 76, // % dentro del tablero
      left: 6 + Math.random() * 82,
    });
  }
  return positions;
}

export default function OrderTapGame({ t }) {
  const [positions, setPositions] = useState(randomPositions);
  const [next, setNext] = useState(1);
  const [status, setStatus] = useState("idle"); // idle | playing | won
  const [startedAt, setStartedAt] = useState(null);
  const [elapsedText, setElapsedText] = useState("");
  const [best, setBest] = useState(null);

  function startGame() {
    setPositions(randomPositions());
    setNext(1);
    setStatus("playing");
    setStartedAt(Date.now());
    setElapsedText("");
  }

  function handleTapNumber(num) {
    if (status !== "playing" || num !== next) return;
    if (next === COUNT) {
      const seconds = ((Date.now() - startedAt) / 1000).toFixed(1);
      setElapsedText(seconds);
      setBest((b) => (b === null ? Number(seconds) : Math.min(b, Number(seconds))));
      setStatus("won");
    } else {
      setNext((n) => n + 1);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Buscas el: {status === "playing" ? next : "-"}</div>
        {best !== null && <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor tiempo: {best}s</div>}
        <button onClick={startGame} className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "idle" && <div className={`text-sm font-semibold ${t.sub}`}>Toca los números del 1 al {COUNT} en orden, lo más rápido posible.</div>}
      {status === "won" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">🔎</div>
          <div className={`font-bold ${t.accent}`}>¡Encontraste todos en {elapsedText} segundos!</div>
        </div>
      )}

      <div className={`relative w-full max-w-sm h-72 rounded-2xl ${t.iconBg} overflow-hidden`}>
        {status === "playing" &&
          positions.map((p) => (
            <button
              key={p.num}
              onClick={() => handleTapNumber(p.num)}
              style={{ top: `${p.top}%`, left: `${p.left}%` }}
              className={`absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition
                ${p.num < next ? "bg-emerald-500 text-white" : "bg-white text-stone-700 hover:scale-110"}`}
            >
              {p.num}
            </button>
          ))}
        {status !== "playing" && (
          <div className={`absolute inset-0 flex items-center justify-center text-sm ${t.sub2}`}>
            {status === "idle" ? "Presiona Empezar" : "¡Bien hecho! Reinicia para otra ronda"}
          </div>
        )}
      </div>
    </div>
  );
}
