export default function Complete({ t, currentExercise, userName, comment, setComment, onSave }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="text-6xl">🎉</div>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent}`}>¡Muy bien hecho!</h1>
      <p className={t.sub}>
        Terminaste "{currentExercise?.name}". ¡Sigue así, {userName}!
      </p>
      <div className="w-full max-w-sm text-left mt-2">
        <label className={`text-sm font-semibold ${t.accent} block mb-1.5`}>¿Cómo te fue? (opcional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Escribe una nota sobre cómo se sintió el ejercicio..."
          className={`w-full min-h-[80px] px-3.5 py-3 rounded-2xl border-2 ${t.inputBorder} focus:border-emerald-500 outline-none ${t.inputBg} ${t.text} text-sm`}
        />
      </div>
      <button
        onClick={onSave}
        className="display mt-2 px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
      >
        Guardar y volver al panel
      </button>
    </div>
  );
}
