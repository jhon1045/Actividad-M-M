import { useState } from "react";
import { ChevronDown, Check, ListChecks, Gift, Award, Sparkles, Gamepad2, Settings as SettingsIcon, Menu, X, LogOut, Moon, Sun } from "lucide-react";
import { GENERAL_RULES } from "../data/cycles";
import BadgeInfoModal from "../components/BadgeInfoModal";
import LogoutButton from "../components/LogoutButton";

export default function Dashboard({
  t,
  dark,
  setDark,
  userName,
  avatar,
  progress,
  openWeeks,
  toggleWeek,
  onOpenExercise,
  onGoToHistory,
  onGoToBadges,
  onGoToKids,
  onGoToGames,
  onGoToSettings,
  onLogout,
  rewardedWeeks,
  superGiftEarned,
  WEEKS,
  TOTAL_EXERCISES,
  WEEK_REWARDS,
  cycleLabel,
  cycleNumber,
}) {
  const [rulesOpen, setRulesOpen] = useState(false);
  const [selectedBadge, setSelectedBadge] = useState(null); // { badge, weekIdx, unlocked }
  const [menuOpen, setMenuOpen] = useState(false);
  const doneCount = Object.values(progress).filter(Boolean).length;

  return (
    <div className="max-w-xl lg:max-w-3xl mx-auto px-5 sm:px-8 lg:px-10 py-7">
      <div className="flex items-center justify-between mb-1 pl-14 sm:pl-0 pr-12">
        <h1 className={`display text-2xl sm:text-3xl font-bold ${t.accent} flex items-center gap-2`}>
          <span className={`w-9 h-9 rounded-full ${t.iconBg} flex items-center justify-center text-xl flex-shrink-0`}>
            {avatar}
          </span>
          Hola, {userName} 👋
        </h1>
        <LogoutButton t={t} onLogout={onLogout} />
      </div>
      <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${t.iconBg} ${t.accent} mb-2`}>
        Ciclo {cycleNumber} · {cycleLabel}
      </div>
      <p className={`${t.sub} mb-2`}>Elige una semana y empieza tu ejercicio de hoy.</p>

      {/* Navegación: fila normal en pantallas sm y mayores */}
      <div className="hidden sm:flex items-center gap-4 mb-4 flex-wrap">
        <button onClick={onGoToHistory} className={`flex items-center gap-2 text-sm font-semibold ${t.accent}`}>
          <ListChecks size={16} /> Ver historial
        </button>
        <button onClick={onGoToBadges} className={`flex items-center gap-2 text-sm font-semibold ${t.accent}`}>
          <Award size={16} /> Mis insignias
        </button>
        <button onClick={onGoToKids} className={`flex items-center gap-2 text-sm font-semibold ${t.accent}`}>
          <Sparkles size={16} /> Zona de Kids
        </button>
        <button onClick={onGoToGames} className={`flex items-center gap-2 text-sm font-semibold ${t.accent}`}>
          <Gamepad2 size={16} /> Zona de Juegos
        </button>
        <button onClick={onGoToSettings} className={`flex items-center gap-2 text-sm font-semibold ${t.accent}`}>
          <SettingsIcon size={16} /> Configuración
        </button>
      </div>

      {/* Navegación: menú hamburguesa fijo a la izquierda en pantallas chicas (menores a sm) */}
      <div className="sm:hidden">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className={`fixed top-4 left-4 z-40 w-11 h-11 rounded-full ${t.card} shadow-md flex items-center justify-center ${t.accent} border ${t.cardBorder}`}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
            <div className={`fixed left-4 top-[4.25rem] z-40 ${t.card} rounded-2xl shadow-lg py-2 w-56 overflow-hidden`}>
              <button
                onClick={() => { setMenuOpen(false); onGoToHistory(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                <ListChecks size={16} /> Ver historial
              </button>
              <button
                onClick={() => { setMenuOpen(false); onGoToBadges(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                <Award size={16} /> Mis insignias
              </button>
              <button
                onClick={() => { setMenuOpen(false); onGoToKids(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                <Sparkles size={16} /> Zona de Kids
              </button>
              <button
                onClick={() => { setMenuOpen(false); onGoToGames(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                <Gamepad2 size={16} /> Zona de Juegos
              </button>
              <button
                onClick={() => { setMenuOpen(false); onGoToSettings(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                <SettingsIcon size={16} /> Configuración
              </button>

              <div className={`my-1 border-t ${t.cardBorder}`} />

              <button
                onClick={() => { setMenuOpen(false); setDark((d) => !d); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold ${t.accent} ${t.rowHover}`}
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? "Modo claro" : "Modo noche"}
              </button>
              <button
                onClick={() => { setMenuOpen(false); onLogout(); }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-red-500 ${t.rowHover}`}
              >
                <LogOut size={16} /> Cerrar sesión
              </button>
            </div>
          </>
        )}
      </div>

      <div className={`${t.card} rounded-2xl p-4 flex items-center gap-4 shadow-sm mb-6`}>
        <div className={`flex-1 h-2.5 ${t.track} rounded-full overflow-hidden`}>
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all"
            style={{ width: `${(doneCount / TOTAL_EXERCISES) * 100}%` }}
          />
        </div>
        <span className={`display font-bold ${t.accent} whitespace-nowrap`}>
          {doneCount}/{TOTAL_EXERCISES}
        </span>
      </div>

      <div className={`${t.card} rounded-2xl p-4 shadow-sm mb-6`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-sm font-bold ${t.accent} flex items-center gap-1.5`}>
            <Gift size={16} /> Insignias y súper regalo
          </span>
          {superGiftEarned && <span className="text-xl">🎁</span>}
        </div>
        <div className="flex gap-2 flex-wrap">
          {WEEK_REWARDS.map((r, i) => (
            <button
              key={i}
              onClick={() =>
                setSelectedBadge({
                  badge: r,
                  unlocked: !!rewardedWeeks[i],
                  unlockHint: `Completa la ${WEEKS[i].title} (${WEEKS[i].subtitle}) para desbloquearla.`,
                })
              }
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition active:scale-95
                ${rewardedWeeks[i] ? `${t.iconBg} border-amber-400` : `${t.inputBorder} opacity-30 grayscale`}`}
            >
              {r.icon}
            </button>
          ))}
        </div>
      </div>

      {selectedBadge && (
        <BadgeInfoModal
          t={t}
          badge={selectedBadge.badge}
          unlocked={selectedBadge.unlocked}
          unlockHint={selectedBadge.unlockHint}
          onClose={() => setSelectedBadge(null)}
        />
      )}

      <div className={`${t.card} rounded-2xl shadow-sm mb-6 overflow-hidden`}>
        <button
          onClick={() => setRulesOpen((o) => !o)}
          className="w-full flex items-center justify-between px-5 py-3.5 text-left"
        >
          <span className={`text-sm font-bold ${t.accent}`}>📋 Pautas para padres</span>
          <ChevronDown className={`${t.accent} transition-transform ${rulesOpen ? "rotate-180" : ""}`} size={18} />
        </button>
        {rulesOpen && (
          <ul className={`px-5 pb-4 space-y-1.5 text-sm ${t.sub} list-disc list-inside`}>
            {GENERAL_RULES.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {WEEKS.map((week, wi) => {
          const doneInWeek = week.exercises.filter((e) => progress[e.id]).length;
          const open = !!openWeeks[wi];
          return (
            <div key={wi} className={`${t.card} rounded-2xl shadow-sm overflow-hidden h-fit`}>
              <button
                onClick={() => toggleWeek(wi)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <div>
                  <h2 className="font-bold">
                    {week.title} · {week.subtitle}
                  </h2>
                  <div className={`text-xs ${t.sub2} font-semibold`}>
                    {doneInWeek}/{week.exercises.length} completados
                  </div>
                </div>
                <ChevronDown
                  className={`${t.accent} transition-transform flex-shrink-0 ml-2 ${open ? "rotate-180" : ""}`}
                  size={20}
                />
              </button>
              {open && (
                <div>
                  {week.exercises.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => onOpenExercise(ex)}
                      className={`w-full flex items-center gap-3 px-5 py-3 border-t ${t.cardBorder} ${t.rowHover} text-left`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border-2
                            ${
                              progress[ex.id]
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : `${t.inputBorder} text-transparent`
                            }`}
                      >
                        <Check size={14} />
                      </span>
                      <span className="flex-1">
                        <div className="font-semibold text-sm">{ex.name}</div>
                        <div className={`text-xs ${t.sub2}`}>{ex.minutes} min</div>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
