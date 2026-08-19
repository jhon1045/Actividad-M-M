import { Moon, Sun } from "lucide-react";

export default function DarkToggle({ dark, setDark, t }) {
  return (
    <button
      onClick={() => setDark((d) => !d)}
      title={dark ? "Modo claro" : "Modo noche"}
      className={`group fixed top-4 right-4 z-40 w-11 h-11 rounded-full ${t.toggleBg} shadow-md flex items-center justify-center ${t.toggleIcon} border ${t.toggleBorder} transition-all hover:scale-110 hover:shadow-lg overflow-hidden`}
    >
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes moon-sway { 0%, 100% { transform: rotate(-12deg); } 50% { transform: rotate(12deg); } }
        @keyframes twinkle { 0%, 100% { opacity: .3; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.15); } }
        .group:hover .sun-icon { animation: spin-slow 3.5s linear infinite; }
        .group:hover .moon-icon { animation: moon-sway 1s ease-in-out infinite; }
        .group:hover .sparkle { animation: twinkle 0.9s ease-in-out infinite; }
      `}</style>
      {dark ? (
        <Sun size={19} className="sun-icon" />
      ) : (
        <span className="relative flex items-center justify-center">
          <Moon size={19} className="moon-icon" />
          <span className="sparkle absolute -top-1.5 -right-1.5 text-[9px]">✨</span>
        </span>
      )}
    </button>
  );
}
