export default function BadgeInfoModal({ t, badge, unlocked, unlockHint, onClose }) {
  if (!badge) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`${t.card} rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center animate-[pop_.18s_ease-out]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`text-5xl mb-3 ${unlocked ? "" : "grayscale opacity-40"}`}>{badge.icon}</div>
        <div
          className={`inline-block text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-2 ${
            unlocked ? `${t.iconBg} ${t.accent}` : `${t.iconBg} ${t.sub2}`
          }`}
        >
          {unlocked ? "Insignia obtenida" : "Insignia bloqueada"}
        </div>
        <h3 className={`display text-lg font-extrabold ${t.accent} mb-1.5`}>{badge.title}</h3>
        <p className={`text-sm ${t.sub}`}>{unlocked ? badge.message : unlockHint}</p>
        <button
          onClick={onClose}
          className={`display mt-5 w-full py-2.5 rounded-2xl font-bold text-white transition bg-emerald-600 hover:bg-emerald-700`}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
