import { useState } from "react";
import { RotateCcw } from "lucide-react";

const THEMES = [
  { same: "🐸", odd: "🐢" },
  { same: "🌸", odd: "🌼" },
  { same: "🍎", odd: "🍏" },
  { same: "⭐", odd: "✨" },
  { same: "🐶", odd: "🐱" },
  { same: "🔵", odd: "🟢" },
];

function buildBoard(level) {
  const gridSize = Math.min(4 + Math.floor(level / 2), 6); // crece de 4x4 hasta 6x6
  const total = gridSize * gridSize;
  const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  const oddIndex = Math.floor(Math.random() * total);
  const cells = Array.from({ length: total }, (_, i) => ({ id: i, icon: i === oddIndex ? theme.odd : theme.same }));
  return { gridSize, cells, oddIndex };
}

export default function OddOneOutGame({ t }) {
  const [level, setLevel] = useState(1);
  const [board, setBoard] = useState(() => buildBoard(1));
  const [status, setStatus] = useState("idle"); // idle | playing | wrong
  const [best, setBest] = useState(0);

  function startGame() {
    setLevel(1);
    setBoard(buildBoard(1));
    setStatus("playing");
  }

  function handleCellClick(cell) {
    if (status !== "playing") return;
    if (cell.id === board.oddIndex) {
      const nextLevel = level + 1;
      setBest((b) => Math.max(b, level));
      setLevel(nextLevel);
      setBoard(buildBoard(nextLevel));
    } else {
      setStatus("wrong");
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Nivel: {level}</div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor: {best}</div>
        <button onClick={startGame} className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "idle" && <div className={`text-sm font-semibold ${t.sub}`}>Encuentra el elemento diferente entre todos los iguales.</div>}
      {status === "wrong" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">🔍</div>
          <div className={`font-bold ${t.accent}`}>¡Llegaste al nivel {level}! Casi lo encuentras.</div>
        </div>
      )}

      {status === "playing" && (
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${board.gridSize}, minmax(0, 1fr))`, width: "min(90vw, 320px)" }}
        >
          {board.cells.map((cell) => (
            <button
              key={cell.id}
              onClick={() => handleCellClick(cell)}
              className={`${t.iconBg} aspect-square rounded-lg flex items-center justify-center text-lg sm:text-xl hover:scale-110 transition`}
            >
              {cell.icon}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
