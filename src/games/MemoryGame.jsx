import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Confetti from "../components/Confetti";

const EMOJIS = ["🐢", "🦋", "🌈", "🎈", "🍎", "🐸", "🌸", "⭐"];

function shuffledDeck() {
  const pairs = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({ id: i, emoji, matched: false }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

export default function MemoryGame({ t }) {
  const [cards, setCards] = useState(shuffledDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const allMatched = cards.every((c) => c.matched);

  function resetGame() {
    setCards(shuffledDeck());
    setFlipped([]);
    setMoves(0);
    setLocked(false);
  }

  function handleFlip(idx) {
    if (locked || flipped.includes(idx) || cards[idx].matched) return;
    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards((prev) => prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
          setFlipped([]);
          setLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 850);
      }
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 relative">
      {allMatched && <Confetti count={60} />}

      <div className="flex items-center gap-4">
        <div className={`${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}>Movimientos: {moves}</div>
        <button
          onClick={resetGame}
          className={`flex items-center gap-1.5 ${t.card} rounded-xl px-4 py-2 shadow-sm text-sm font-bold ${t.accent}`}
        >
          <RotateCcw size={14} /> Reiniciar
        </button>
      </div>

      {allMatched && (
        <div className={`${t.card} rounded-2xl shadow-md px-6 py-4 text-center animate-[pop_.2s_ease-out]`}>
          <div className="text-3xl mb-1">🎉</div>
          <div className={`font-bold ${t.accent}`}>¡Ganaste en {moves} movimientos!</div>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card, idx) => {
          const isUp = flipped.includes(idx) || card.matched;
          return (
            <button
              key={card.id}
              onClick={() => handleFlip(idx)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl text-3xl sm:text-4xl flex items-center justify-center shadow-sm transition-all duration-200
                ${isUp ? "bg-white scale-100" : "bg-gradient-to-br from-emerald-500 to-teal-600 scale-100 hover:scale-105"}
                ${card.matched ? "opacity-60" : ""}`}
            >
              {isUp ? card.emoji : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}
