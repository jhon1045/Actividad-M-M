import { useState, useEffect, useRef } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, getAdditionalUserInfo } from "firebase/auth";
import { auth, googleProvider, facebookProvider, firebaseReady } from "./firebase";
import { getTheme } from "./theme/theme";
import { findWeekLabel, formatWhen } from "./utils/helpers";
import { CYCLES, getCycle, getTotalExercises } from "./data/cycles";
import { useLocalStorageState, clearAllLocalStorage, useDbConnectionStatus, setDbUserId, clearDbUserIdOverride } from "./hooks/useDbState";

import DarkToggle from "./components/DarkToggle";
import ConfirmModal from "./components/ConfirmModal";
import Toast from "./components/Toast";
import RewardModal from "./components/RewardModal";

import Login from "./screens/Login";
import Dashboard from "./screens/Dashboard";
import Detail from "./screens/Detail";
import Timer from "./screens/Timer";
import Complete from "./screens/Complete";
import History from "./screens/History";
import BadgeGallery from "./screens/BadgeGallery";
import CycleComplete from "./screens/CycleComplete";
import KidsZone from "./screens/KidsZone";
import KidsPlayer from "./screens/KidsPlayer";
import GamesZone from "./screens/GamesZone";
import GamePlayer from "./screens/GamePlayer";
import Settings from "./screens/Settings";
import { extractYouTubeId, guessCategory, fetchYouTubeMeta } from "./utils/kidsVideoUtils";

// ---------------------------------------------------------------------------
// APP
// Todo el estado que debe sobrevivir a un refresco de página (usuario,
// progreso, historial, insignias ganadas, ciclo actual) vive en localStorage
// a través de useLocalStorageState. El resto (pantalla actual, timer,
// modales) es estado normal de React porque no necesita persistir.
//
// CICLOS: la app tiene varios sets de 6 semanas / 18 ejercicios (ver
// src/data/cycles.js). Cuando el usuario termina un ciclo completo (todas
// las semanas + súper regalo), se muestra una pantalla de celebración y,
// al confirmar, la app avanza automáticamente al siguiente ciclo de la
// lista (dando la vuelta al llegar al final), con ejercicios e insignias
// nuevas. El historial y las insignias ganadas nunca se borran: quedan
// guardadas para siempre en "Mis insignias" y en el historial.
// ---------------------------------------------------------------------------
export default function App() {
  const [dark, setDark] = useLocalStorageState("dark", false);
  const t = getTheme(dark);

  const [userName, setUserName] = useLocalStorageState("userName", "");
  const [avatar, setAvatar] = useLocalStorageState("avatar", "🦊");
  const [progress, setProgress] = useLocalStorageState("progress", {}); // { [exId]: true }
  const [history, setHistory] = useLocalStorageState("history", []); // [{id,name,week,when,comment}]
  const [rewardedWeeks, setRewardedWeeks] = useLocalStorageState("rewardedWeeks", {}); // { [weekIdx]: true }
  const [superGiftEarned, setSuperGiftEarned] = useLocalStorageState("superGiftEarned", false);
  const [cycleIndex, setCycleIndex] = useLocalStorageState("cycleIndex", 0); // avanza sin límite; el ciclo real es cycleIndex % CYCLES.length. Los usuarios nuevos empiezan en el Ciclo 1.
  const [badgeCollection, setBadgeCollection] = useLocalStorageState("badgeCollection", []); // insignias ganadas en TODOS los ciclos
  const [customKidsVideos, setCustomKidsVideos] = useLocalStorageState("customKidsVideos", []); // videos agregados por el usuario en la Zona de Kids
  const [addingVideo, setAddingVideo] = useState(false);

  const currentCycle = getCycle(cycleIndex);
  const WEEKS = currentCycle.weeks;
  const WEEK_REWARDS = currentCycle.weekRewards;
  const SUPER_GIFT = currentCycle.superGift;
  const TOTAL_EXERCISES = getTotalExercises(WEEKS);

  // Al abrir la app no sabemos todavía si hay una sesión real de Firebase
  // (Google/Facebook) ni si el nombre guardado en MongoDB ya terminó de
  // cargar, así que arrancamos en una pantalla de carga ("boot") y decidimos
  // login/dashboard apenas tengamos la respuesta.
  const [screen, setScreen] = useState("boot");
  const [authUser, setAuthUser] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [openWeeks, setOpenWeeks] = useState({ 0: true });

  const userNameRef = useRef(userName);
  useEffect(() => {
    userNameRef.current = userName;
  }, [userName]);

  useEffect(() => {
    let cancelled = false;
    let unsubAuth = () => {};

    function finishBoot() {
      if (cancelled) return;
      setScreen((s) => (s === "boot" ? (userNameRef.current ? "dashboard" : "login") : s));
    }

    if (firebaseReady) {
      unsubAuth = onAuthStateChanged(auth, (user) => {
        if (cancelled) return;
        setAuthUser(user);
        if (user) {
          // Sesión real de Google/Facebook: usamos su identidad permanente
          // para cargar (o crear) sus datos en MongoDB, sin importar desde
          // qué dispositivo entre.
          setDbUserId(user.uid);
          setScreen("dashboard");
        } else {
          clearDbUserIdOverride();
          // Le damos un momento al nombre guardado localmente (login por
          // nombre, sin cuenta real) para que termine de llegar desde la
          // base de datos antes de decidir si mostrar el login o el panel.
          setTimeout(finishBoot, 500);
        }
      });
    } else {
      // Firebase no está configurado todavía: seguimos con el login por
      // nombre de siempre.
      setTimeout(finishBoot, 500);
    }

    return () => {
      cancelled = true;
      unsubAuth();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [currentExercise, setCurrentExercise] = useState(null);
  const [currentEntryIdx, setCurrentEntryIdx] = useState(null);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [currentGame, setCurrentGame] = useState(null);
  const [comment, setComment] = useState("");

  const [remaining, setRemaining] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);
  const intervalRef = useRef(null);

  const [confirmDelete, setConfirmDelete] = useState(null); // index a borrar
  const [confirmRemoveBadge, setConfirmRemoveBadge] = useState(null); // index en badgeCollection a quitar
  const [toast, setToast] = useState(null);
  const [rewardQueue, setRewardQueue] = useState([]); // cola de recompensas por mostrar

  // Carga la tipografía (Baloo 2 + Inter) una sola vez
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const tm = setTimeout(() => setToast(null), 1600);
    return () => clearTimeout(tm);
  }, [toast]);

  // ---------------- Navegación ----------------
  function login() {
    setUserName(nameInput.trim() || "Amigo/a");
    setScreen("dashboard");
  }
  function logout() {
    if (authUser) {
      // Sesión real de Google/Facebook: solo cerramos la sesión. Los datos
      // quedan intactos en MongoDB (ligados a esa cuenta) para la próxima
      // vez que vuelva a entrar, sin importar desde qué dispositivo sea.
      signOut(auth).catch((err) => console.error("Error cerrando sesión de Firebase:", err));
      setScreen("login");
      return;
    }
    // Login por nombre (sin cuenta real): como antes, se reinicia el
    // progreso del dispositivo, conservando insignias y avatar.
    clearAllLocalStorage(["badgeCollection", "avatar"]);
    setUserName("");
    setNameInput("");
    setProgress({});
    setHistory([]);
    setRewardedWeeks({});
    setSuperGiftEarned(false);
    setCycleIndex(0); // vuelve al Ciclo 1, el punto de partida para cualquier usuario nuevo
    setScreen("login");
  }
  function toggleWeek(idx) {
    setOpenWeeks((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }
  function openExercise(ex) {
    setCurrentExercise(ex);
    setScreen("detail");
  }

  async function socialLogin(provider) {
    if (!firebaseReady) {
      setToast({
        title: `Para activar "${provider}" real necesitas configurar tu proyecto de Firebase (ver server/README.md)`,
        kind: "info",
      });
      return;
    }
    try {
      const chosenProvider = provider === "Google" ? googleProvider : facebookProvider;
      const result = await signInWithPopup(auth, chosenProvider);
      const info = getAdditionalUserInfo(result);
      // Si es la primera vez que esta cuenta entra, le ponemos su nombre de
      // Google/Facebook de una vez (el usuario lo puede cambiar después en
      // Configuración). El pequeño retraso le da tiempo a setDbUserId (que
      // dispara el listener de arriba) a cambiar de identidad primero.
      if (info?.isNewUser && result.user.displayName) {
        setTimeout(() => setUserName(result.user.displayName), 400);
      }
    } catch (err) {
      console.error(`Error iniciando sesión con ${provider}:`, err);
      setToast({ title: `No se pudo iniciar sesión con ${provider}`, kind: "info" });
    }
  }

  function saveSettings({ name, avatar: newAvatar }) {
    setUserName(name);
    setAvatar(newAvatar);
    setToast({ title: "Perfil actualizado", kind: "success" });
  }

  // ---------------- Timer ----------------
  function startTimer() {
    clearInterval(intervalRef.current);
    setRemaining(currentExercise.minutes * 60);
    setPaused(false);
    setCueIndex(0);
    setScreen("timer");
  }

  useEffect(() => {
    if (screen !== "timer") return;
    intervalRef.current = setInterval(() => {
      if (paused) return;
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          finishExercise();
          return 0;
        }
        return prev - 1;
      });
      setCueIndex((i) => (i + 1) % 3);
    }, 1000);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, paused]);

  function stopTimer() {
    clearInterval(intervalRef.current);
    setScreen("detail");
  }

  // ---------------- Recompensas ----------------
  function checkRewardsAfterCompleting(newProgress) {
    const newlyQueued = [];

    WEEKS.forEach((week, wi) => {
      const allDone = week.exercises.every((e) => newProgress[e.id]);
      if (allDone && !rewardedWeeks[wi]) {
        newlyQueued.push({ kind: "week", weekIdx: wi, reward: WEEK_REWARDS[wi] });
      }
    });

    const totalDone = Object.values(newProgress).filter(Boolean).length;
    if (totalDone === TOTAL_EXERCISES && !superGiftEarned) {
      newlyQueued.push({ kind: "super", reward: SUPER_GIFT });
    }

    if (newlyQueued.length) {
      setRewardQueue((prev) => [...prev, ...newlyQueued]);
    }
  }

  function closeRewardModal() {
    const [current, ...rest] = rewardQueue;
    if (current) {
      const earnedAt = new Date().toISOString();
      if (current.kind === "week") {
        setRewardedWeeks((prev) => ({ ...prev, [current.weekIdx]: true }));
        setBadgeCollection((prev) => [
          ...prev,
          {
            cycleIndex,
            cycleLabel: currentCycle.label,
            kind: "week",
            weekIdx: current.weekIdx,
            icon: current.reward.icon,
            title: current.reward.title,
            message: current.reward.message,
            earnedAt,
          },
        ]);
      } else if (current.kind === "super") {
        setSuperGiftEarned(true);
        setBadgeCollection((prev) => [
          ...prev,
          {
            cycleIndex,
            cycleLabel: currentCycle.label,
            kind: "super",
            icon: current.reward.icon,
            title: current.reward.title,
            message: current.reward.message,
            earnedAt,
          },
        ]);
      }
    }
    setRewardQueue(rest);

    // Cuando se cierra el súper regalo (última recompensa del ciclo) y no
    // quedan más recompensas en cola, se pasa a la pantalla de celebración
    // de fin de ciclo.
    if (current && current.kind === "super" && rest.length === 0) {
      setScreen("cycleComplete");
    }
  }

  function startNewCycle() {
    setCycleIndex((i) => i + 1);
    setProgress({});
    setRewardedWeeks({});
    setSuperGiftEarned(false);
    setOpenWeeks({ 0: true });
    setScreen("dashboard");
    setToast({ title: "¡Nuevos ejercicios listos!", kind: "success" });
  }

  function finishExercise() {
    const newProgress = { ...progress, [currentExercise.id]: true };
    setProgress(newProgress);

    const entry = {
      id: currentExercise.id,
      name: currentExercise.name,
      week: findWeekLabel(currentExercise.id, WEEKS),
      when: new Date().toISOString(),
      comment: "",
    };
    setHistory((prev) => {
      const next = [entry, ...prev];
      setCurrentEntryIdx(0);
      return next;
    });
    setComment("");
    setScreen("complete");

    checkRewardsAfterCompleting(newProgress);
  }

  function saveCommentAndReturn() {
    if (currentEntryIdx !== null) {
      setHistory((prev) => prev.map((h, i) => (i === currentEntryIdx ? { ...h, comment: comment.trim() } : h)));
    }
    setScreen("dashboard");
  }

  // ---------------- Historial ----------------
  function requestDelete(idx) {
    setConfirmDelete(idx);
  }

  function confirmDeleteEntry() {
    const entry = history[confirmDelete];
    const next = history.filter((_, i) => i !== confirmDelete);
    setHistory(next);
    const stillDone = next.some((h) => h.id === entry.id);
    if (!stillDone) {
      setProgress((prev) => {
        const p = { ...prev };
        delete p[entry.id];
        return p;
      });
    }
    setConfirmDelete(null);
    setToast({ title: "Registro borrado", kind: "success" });
  }

  // ---------------- Quitar una insignia (1 a 1) ----------------
  function requestRemoveBadge(idx) {
    setConfirmRemoveBadge(idx);
  }

  function confirmRemoveBadgeAction() {
    const badge = badgeCollection[confirmRemoveBadge];
    if (badge) {
      setBadgeCollection((prev) => prev.filter((_, i) => i !== confirmRemoveBadge));

      // Si la insignia es del ciclo que está activo ahora mismo, se reinicia
      // (no se borra) el ejercicio o la semana asociada, para que se pueda
      // volver a hacer.
      if (badge.cycleIndex === cycleIndex) {
        if (badge.kind === "week" && WEEKS[badge.weekIdx]) {
          const week = WEEKS[badge.weekIdx];
          setProgress((prev) => {
            const p = { ...prev };
            week.exercises.forEach((e) => delete p[e.id]);
            return p;
          });
          setRewardedWeeks((prev) => ({ ...prev, [badge.weekIdx]: false }));
        } else if (badge.kind === "super") {
          setSuperGiftEarned(false);
        }
      }
    }
    setConfirmRemoveBadge(null);
    setToast({ title: "Insignia quitada: el ejercicio se reinició", kind: "success" });
  }

  function downloadHistory() {
    if (history.length === 0) {
      setToast({ title: "Aún no hay ejercicios completados", kind: "info" });
      return;
    }
    window.print();
  }

  // ---------------- Zona de Kids: agregar video por URL ----------------
  async function addKidsVideo(url) {
    const videoId = extractYouTubeId(url);
    if (!videoId) {
      setToast({ title: "Ese enlace no parece de YouTube", kind: "info" });
      return;
    }
    if (customKidsVideos.some((v) => v.videoId === videoId)) {
      setToast({ title: "Ese video ya está en la Zona de Kids", kind: "info" });
      return;
    }

    setAddingVideo(true);
    try {
      const meta = await fetchYouTubeMeta(videoId);
      const category = guessCategory(`${meta.title} ${meta.author_name || ""}`);
      const newVideo = {
        id: `custom-${videoId}`,
        videoId,
        title: meta.title,
        category,
        description: `Agregado por ti · ${meta.author_name || "YouTube"}`,
        custom: true,
        addedAt: new Date().toISOString(),
      };
      setCustomKidsVideos((prev) => [newVideo, ...prev]);
      setToast({ title: `Video agregado en "${category}"`, kind: "success" });
    } catch {
      // Si no se pudo consultar el título (sin internet, CORS, etc.) el video
      // igual se agrega y queda listo para verse, solo que sin categorizar.
      const newVideo = {
        id: `custom-${videoId}`,
        videoId,
        title: "Video de YouTube",
        category: "General",
        description: "Agregado por ti",
        custom: true,
        addedAt: new Date().toISOString(),
      };
      setCustomKidsVideos((prev) => [newVideo, ...prev]);
      setToast({ title: "Video agregado (no se pudo leer el título)", kind: "info" });
    } finally {
      setAddingVideo(false);
    }
  }

  function removeCustomKidsVideo(id) {
    setCustomKidsVideos((prev) => prev.filter((v) => v.id !== id));
    setToast({ title: "Video quitado de la Zona de Kids", kind: "success" });
  }

  // ---------------- UI ----------------
  const historyForDisplay = history.map((h) => ({ ...h, when: new Date(h.when) }));
  const activeReward = rewardQueue[0];
  const nextCycle = CYCLES[(cycleIndex + 1) % CYCLES.length];
  const dbStatus = useDbConnectionStatus();

  return (
    <div
      className={`min-h-screen w-full ${t.pageBg} ${t.text} transition-colors duration-300`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @keyframes pop { from { transform: scale(.92); opacity:0 } to { transform: scale(1); opacity:1 } }
        @keyframes slideDown { from { transform: translate(-50%,-12px); opacity:0 } to { transform: translate(-50%,0); opacity:1 } }
        @keyframes breathe { 0%,100% { transform: scale(.78) } 50% { transform: scale(1.18) } }
        .breath-circle { animation: breathe 4s ease-in-out infinite; }
        .display { font-family: 'Baloo 2', sans-serif; }

        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area { position: absolute; top:0; left:0; width:100%; padding: 30px 36px; }
        }
        #print-area { display: none; }
        @media print { #print-area { display: block; } }
      `}</style>

      <DarkToggle dark={dark} setDark={setDark} t={t} />

      {!dbStatus.ok && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-red-600 text-white text-xs sm:text-sm px-4 py-2.5 text-center shadow-lg">
          ⚠️ Sin conexión con la base de datos: los cambios no se están guardando. {dbStatus.message}
        </div>
      )}

      {confirmDelete !== null && (
        <ConfirmModal
          t={t}
          title="¿Borrar este registro?"
          message={
            historyForDisplay[confirmDelete]
              ? `${historyForDisplay[confirmDelete].name} · ${formatWhen(historyForDisplay[confirmDelete].when)}`
              : ""
          }
          onConfirm={confirmDeleteEntry}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {confirmRemoveBadge !== null && (
        <ConfirmModal
          t={t}
          title="¿Quitar esta insignia?"
          confirmText="Sí, quitar"
          message={
            badgeCollection[confirmRemoveBadge]
              ? `${badgeCollection[confirmRemoveBadge].icon} ${badgeCollection[confirmRemoveBadge].title} — se reiniciará el ejercicio o la semana asociada para poder repetirla.`
              : ""
          }
          onConfirm={confirmRemoveBadgeAction}
          onCancel={() => setConfirmRemoveBadge(null)}
        />
      )}

      {activeReward && (
        <RewardModal
          t={t}
          reward={activeReward.reward}
          isSuperGift={activeReward.kind === "super"}
          onClose={closeRewardModal}
        />
      )}

      {toast && <Toast title={toast.title} kind={toast.kind} />}

      {screen === "boot" && (
        <div className="min-h-screen flex flex-col items-center justify-center gap-3">
          <div className={`w-10 h-10 rounded-full border-4 ${t.iconBg} border-t-emerald-600 animate-spin`} />
          <p className={`text-sm ${t.sub}`}>Cargando…</p>
        </div>
      )}

      {screen === "login" && (
        <Login t={t} nameInput={nameInput} setNameInput={setNameInput} onLogin={login} onSocialLogin={socialLogin} />
      )}

      {screen === "dashboard" && (
        <Dashboard
          t={t}
          dark={dark}
          setDark={setDark}
          userName={userName}
          avatar={avatar}
          progress={progress}
          openWeeks={openWeeks}
          toggleWeek={toggleWeek}
          onOpenExercise={openExercise}
          onGoToHistory={() => setScreen("history")}
          onGoToBadges={() => setScreen("badges")}
          onGoToKids={() => setScreen("kids")}
          onGoToGames={() => setScreen("games")}
          onGoToSettings={() => setScreen("settings")}
          onLogout={logout}
          rewardedWeeks={rewardedWeeks}
          superGiftEarned={superGiftEarned}
          WEEKS={WEEKS}
          TOTAL_EXERCISES={TOTAL_EXERCISES}
          WEEK_REWARDS={WEEK_REWARDS}
          cycleLabel={currentCycle.label}
          cycleNumber={cycleIndex + 1}
        />
      )}

      {screen === "detail" && (
        <Detail t={t} currentExercise={currentExercise} onBack={() => setScreen("dashboard")} onStart={startTimer} />
      )}

      {screen === "timer" && (
        <Timer
          currentExercise={currentExercise}
          remaining={remaining}
          paused={paused}
          cueIndex={cueIndex}
          onTogglePause={() => setPaused((p) => !p)}
          onStop={stopTimer}
        />
      )}

      {screen === "complete" && (
        <Complete
          t={t}
          currentExercise={currentExercise}
          userName={userName}
          comment={comment}
          setComment={setComment}
          onSave={saveCommentAndReturn}
        />
      )}

      {screen === "history" && (
        <History
          t={t}
          history={historyForDisplay}
          userName={userName}
          onBack={() => setScreen("dashboard")}
          onRequestDelete={requestDelete}
          onDownload={downloadHistory}
        />
      )}

      {screen === "badges" && (
        <BadgeGallery
          t={t}
          badgeCollection={badgeCollection}
          onBack={() => setScreen("dashboard")}
          onRequestRemoveBadge={requestRemoveBadge}
        />
      )}

      {screen === "cycleComplete" && (
        <CycleComplete
          t={t}
          cycle={currentCycle}
          nextCycleLabel={nextCycle.label}
          userName={userName}
          onStartNewCycle={startNewCycle}
        />
      )}

      {screen === "kids" && (
        <KidsZone
          t={t}
          customVideos={customKidsVideos}
          addingVideo={addingVideo}
          onAddVideo={addKidsVideo}
          onRemoveCustomVideo={removeCustomKidsVideo}
          onBack={() => setScreen("dashboard")}
          onOpenVideo={(v) => {
            setCurrentVideo(v);
            setScreen("kidsPlayer");
          }}
        />
      )}

      {screen === "kidsPlayer" && currentVideo && (
        <KidsPlayer t={t} video={currentVideo} onBack={() => setScreen("kids")} />
      )}

      {screen === "games" && (
        <GamesZone
          t={t}
          onBack={() => setScreen("dashboard")}
          onOpenGame={(g) => {
            setCurrentGame(g);
            setScreen("gamePlayer");
          }}
        />
      )}

      {screen === "gamePlayer" && currentGame && (
        <GamePlayer t={t} game={currentGame} onBack={() => setScreen("games")} />
      )}

      {screen === "settings" && (
        <Settings
          t={t}
          userName={userName}
          avatar={avatar}
          onSave={saveSettings}
          onBack={() => setScreen("dashboard")}
        />
      )}
    </div>
  );
}
