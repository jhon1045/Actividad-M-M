import Confetti from "./Confetti";

export default function RewardModal({ t, reward, isSuperGift, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm p-4">
      {isSuperGift && <Confetti count={70} />}
      <div
        className={`${t.card} rounded-3xl shadow-2xl w-full max-w-sm p-7 text-center relative overflow-hidden animate-[pop_.2s_ease-out] ${
          isSuperGift ? "ring-4 ring-amber-400" : ""
        }`}
      >
        {isSuperGift && (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-300/20 via-transparent to-emerald-400/20 pointer-events-none" />
        )}
        {!isSuperGift && <Confetti count={26} />}
        <div className={`text-6xl mb-3 ${isSuperGift ? "animate-bounce" : ""}`}>{reward.icon}</div>
        <div
          className={`inline-block text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3 ${
            isSuperGift ? "bg-amber-400 text-amber-900" : `${t.iconBg} ${t.accent}`
          }`}
        >
          {isSuperGift ? "Logro máximo" : "Nueva insignia"}
        </div>
        <h3 className={`display text-xl font-extrabold ${t.accent} mb-2`}>{reward.title}</h3>
        <p className={`text-sm ${t.sub}`}>{reward.message}</p>
        <button
          onClick={onClose}
          className={`display mt-6 w-full py-3 rounded-2xl font-bold text-white transition ${
            isSuperGift ? "bg-amber-500 hover:bg-amber-600" : "bg-emerald-600 hover:bg-emerald-700"
          }`}
        >
          {isSuperGift ? "¡Genial!" : "Continuar"}
        </button>
      </div>
    </div>
  );
}
