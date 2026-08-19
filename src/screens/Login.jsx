import { Heart } from "lucide-react";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8 3.1l5.7-5.7C34.6 6 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.6 18.9 13 24 13c3.1 0 5.9 1.1 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.5 0-14 4.2-17.7 10.7z" />
      <path fill="#4CAF50" d="M24 44c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.4C29.6 35 26.9 36 24 36c-5.2 0-9.6-3.3-11.2-8l-6.6 5.1C9.9 39.6 16.4 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4.1 5.6l6.6 5.4C41.7 35.5 44 30.1 44 24c0-1.3-.1-2.7-.4-3.5z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
    </svg>
  );
}

export default function Login({ t, nameInput, setNameInput, onLogin, onSocialLogin }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <Heart className="text-orange-500" size={48} fill="currentColor" />
      <h1 className={`display text-3xl sm:text-4xl font-bold ${t.accent}`}>Actividades MyM</h1>
      <p className={`${t.sub} max-w-xs sm:max-w-sm`}>
        Un programa de 6 semanas con ejercicios para fortalecer la atención, el autocontrol y la
        conciencia del movimiento.
      </p>

      <input
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onLogin()}
        placeholder="¿Cómo te llamas?"
        className={`w-72 max-w-[80vw] px-4 py-3 rounded-2xl border-2 ${t.inputBorder} focus:border-emerald-500 outline-none ${t.inputBg} ${t.text}`}
      />
      <button
        type="button"
        onClick={onLogin}
        className="display px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition"
      >
        Comenzar
      </button>

      <div className="flex items-center gap-3 w-72 max-w-[80vw] mt-1">
        <div className={`flex-1 h-px ${t.cardBorder} border-t`} />
        <span className={`text-xs font-semibold ${t.sub2}`}>o continúa con</span>
        <div className={`flex-1 h-px ${t.cardBorder} border-t`} />
      </div>

      <div className="flex flex-col gap-2.5 w-72 max-w-[80vw]">
        <button
          type="button"
          onClick={() => onSocialLogin("Google")}
          className={`flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 ${t.cardBorder} ${t.card} font-semibold text-sm hover:brightness-95 transition`}
        >
          <GoogleIcon /> Continuar con Google
        </button>
        <button
          type="button"
          onClick={() => onSocialLogin("Facebook")}
          className={`flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 ${t.cardBorder} ${t.card} font-semibold text-sm hover:brightness-95 transition`}
        >
          <FacebookIcon /> Continuar con Facebook
        </button>
      </div>
    </div>
  );
}
