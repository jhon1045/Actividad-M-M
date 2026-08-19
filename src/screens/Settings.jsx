import { useState } from "react";
import { ArrowLeft, Settings as SettingsIcon, Check } from "lucide-react";
import { AVATARS } from "../data/avatars";

export default function Settings({ t, userName, avatar, onSave, onBack }) {
  const [nameDraft, setNameDraft] = useState(userName);
  const [avatarDraft, setAvatarDraft] = useState(avatar);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onSave({ name: nameDraft.trim() || "Amigo/a", avatar: avatarDraft });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver
      </button>
      <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} mb-1 flex items-center gap-2`}>
        <SettingsIcon size={24} /> Configuración
      </h1>
      <p className={`${t.sub} mb-6`}>Cambia el nombre y el avatar de la cuenta cuando quieras.</p>

      <div className={`${t.card} rounded-2xl shadow-sm p-5 mb-5`}>
        <div className="flex items-center gap-4 mb-5">
          <div className={`w-16 h-16 rounded-full ${t.iconBg} flex items-center justify-center text-3xl flex-shrink-0`}>
            {avatarDraft}
          </div>
          <div>
            <div className={`text-xs font-bold uppercase tracking-wide ${t.sub2}`}>Vista previa</div>
            <div className={`font-bold text-lg ${t.accent}`}>{nameDraft || "Amigo/a"}</div>
          </div>
        </div>

        <label className={`text-xs font-bold uppercase tracking-wide ${t.sub2} mb-2 block`}>Nombre del niño/a</label>
        <input
          value={nameDraft}
          onChange={(e) => setNameDraft(e.target.value)}
          placeholder="¿Cómo te llamas?"
          className={`w-full px-4 py-3 rounded-2xl border-2 ${t.inputBorder} focus:border-emerald-500 outline-none ${t.inputBg} ${t.text} mb-5`}
        />

        <label className={`text-xs font-bold uppercase tracking-wide ${t.sub2} mb-2 block`}>Elegir avatar</label>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {AVATARS.map((a) => (
            <button
              key={a}
              onClick={() => setAvatarDraft(a)}
              className={`aspect-square rounded-2xl flex items-center justify-center text-2xl border-2 transition
                ${avatarDraft === a ? "border-emerald-500 bg-emerald-50" : `${t.inputBorder} ${t.iconBg}`}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        className="display w-full sm:w-auto px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-2 transition"
      >
        {saved ? (
          <>
            <Check size={18} /> ¡Guardado!
          </>
        ) : (
          "Guardar cambios"
        )}
      </button>
    </div>
  );
}
