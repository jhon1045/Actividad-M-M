import { ArrowLeft } from "lucide-react";
import MemoryGame from "../games/MemoryGame";
import SimonGame from "../games/SimonGame";
import ReactionGame from "../games/ReactionGame";
import SemaphoreGame from "../games/SemaphoreGame";
import WaitSignalGame from "../games/WaitSignalGame";
import OrderTapGame from "../games/OrderTapGame";
import OddOneOutGame from "../games/OddOneOutGame";
import SimonSaysGame from "../games/SimonSaysGame";

const GAME_COMPONENTS = {
  memory: MemoryGame,
  simon: SimonGame,
  reaction: ReactionGame,
  semaphore: SemaphoreGame,
  waitSignal: WaitSignalGame,
  orderTap: OrderTapGame,
  oddOneOut: OddOneOutGame,
  simonSays: SimonSaysGame,
};

export default function GamePlayer({ t, game, onBack }) {
  const GameComponent = GAME_COMPONENTS[game.id];

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver a Zona de Juegos
      </button>
      <h1 className={`display text-xl sm:text-2xl font-bold ${t.accent} mb-1 flex items-center gap-2`}>
        {game.icon} {game.title}
      </h1>
      <p className={`text-sm ${t.sub} mb-6`}>{game.description}</p>

      {GameComponent ? <GameComponent t={t} /> : <p className={t.sub}>Este juego todavía no está disponible.</p>}
    </div>
  );
}
