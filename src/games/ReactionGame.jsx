import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const GAME_SECONDS = 30;
const GRID_SIZE = 9;

export default function ReactionGame({ t }) {
  const [status, setStatus] = useState("idle"); // idle | playing | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [starCell, setStarCell] = useState(null);

  const gameTimerRef = useRef(null);
  const starTimerRef = useRef(null);

  function clearTimers() {
    clearInterval(gameTimerRef.current);
    clearTimeout(starTimerRef.current);
  }

  function moveStar() {
    setStarCell(Math.floor(Math.random() * GRID_SIZE));
    const hideDelay = 750 + Math.random() * 500;
    starTimerRef.current = setTimeout(() => {
      setStarCell(null);
      const nextDelay = 300 + Math.random() * 500;
      starTimerRef.current = setTimeout(moveStar, nextDelay);
    }, hideDelay);
  }

  function startGame() {
    clearTimers();
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setStatus("playing");
    moveStar();
    gameTimerRef.current = setInterval(() => {
      setTimeLeft((t2) => {
        if (t2 <= 1) {
          clearTimers();
          setStarCell(null);
          setStatus("over");
          return 0;
        }
        return t2 - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    if (status === "over") setBest((b) => Math.max(b, score));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => () => clearTimers(), []);

  function handleCellClick(idx) {
    if (status !== "playing" || idx !== starCell) return;
    setScore((s) => s + 1);
    setStarCell(null);
    clearTimeout(starTimerRef.current);
    const nextDelay = 250 + Math.random() * 400;
    starTimerRef.current = setTimeout(moveStar, nextDelay);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 flex-wrap justify-center">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Puntos: {score}</div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Mejor: {best}</div>
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>⏱ {timeLeft}s</div>
        <button
          onClick={startGame}
          className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}
        >
          <RotateCcw size={14} /> {status === "idle" ? "Empezar" : "Reiniciar"}
        </button>
      </div>

      {status === "over" && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center`}>
          <div className="text-3xl mb-1">⭐</div>
          <div className={`font-bold ${t.accent}`}>¡Atrapaste {score} estrellas!</div>
        </div>
      )}
      {status === "idle" && <div className={`text-sm font-semibold ${t.sub}`}>Toca la estrella apenas aparezca.</div>}

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-64 sm:w-72">
        {Array.from({ length: GRID_SIZE }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            disabled={status !== "playing"}
            className={`aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all duration-100 ${t.iconBg}
              ${starCell === idx ? "scale-105" : ""}`}
          >
            {starCell === idx ? "⭐" : ""}
          </button>
        ))}
      </div>
    </div>
  );
}
