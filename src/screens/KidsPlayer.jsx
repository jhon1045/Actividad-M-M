import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play, Pause, Maximize } from "lucide-react";

let apiLoadingPromise = null;
function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiLoadingPromise) return apiLoadingPromise;
  apiLoadingPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === "function") prevCallback();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiLoadingPromise;
}

function formatTime(secs) {
  if (!isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function KidsPlayer({ t, video, onBack }) {
  const mountRef = useRef(null);
  const wrapperRef = useRef(null);
  const playerRef = useRef(null);
  const pollRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeAPI().then(() => {
      if (cancelled || !mountRef.current) return;
      playerRef.current = new window.YT.Player(mountRef.current, {
        videoId: video.videoId,
        playerVars: {
          controls: 0, // sin barra de control nativa (evita poder arrastrar/adelantar)
          disablekb: 1, // sin control por teclado (evita flechas para saltar)
          rel: 0,
          modestbranding: 1,
          fs: 0, // el botón nativo de pantalla completa se reemplaza por el nuestro
          iv_load_policy: 3,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            setReady(true);
            setDuration(playerRef.current.getDuration());
          },
          onStateChange: (e) => {
            if (cancelled) return;
            setPlaying(e.data === window.YT.PlayerState.PLAYING);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      clearInterval(pollRef.current);
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [video.videoId]);

  useEffect(() => {
    if (!ready) return;
    pollRef.current = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        setCurrent(playerRef.current.getCurrentTime());
        const d = playerRef.current.getDuration();
        if (d) setDuration(d);
      }
    }, 400);
    return () => clearInterval(pollRef.current);
  }, [ready]);

  function togglePlay() {
    if (!playerRef.current) return;
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  }

  function goFullscreen() {
    const el = wrapperRef.current;
    if (!el) return;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
  }

  const pct = duration ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-7">
      <button onClick={onBack} className={`flex items-center gap-1 text-sm font-semibold ${t.accent} mb-3`}>
        <ArrowLeft size={15} /> Volver a Zona de Kids
      </button>
      <h1 className={`display text-xl sm:text-2xl font-bold ${t.accent} mb-1`}>{video.title}</h1>
      <p className={`text-sm ${t.sub} mb-4`}>{video.description}</p>

      <div
        ref={wrapperRef}
        className="relative w-full rounded-2xl overflow-hidden bg-black shadow-lg"
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="aspect-video w-full relative">
          <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none" />
          {/* Capa transparente sobre el iframe: evita clics directos sobre el reproductor de YouTube (doble clic para adelantar, menú, etc.) */}
          <div className="absolute inset-0" onClick={togglePlay} />
          {!playing && ready && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                <Play size={28} className="text-emerald-700 ml-1" fill="currentColor" />
              </div>
            </div>
          )}
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center text-white/70 text-sm">
              Cargando video…
            </div>
          )}
        </div>

        {/* Controles propios: solo play/pausa, progreso (no arrastrable) y pantalla completa */}
        <div className="flex items-center gap-3 px-4 py-3 bg-stone-900">
          <button
            onClick={togglePlay}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white flex-shrink-0"
          >
            {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
          </button>

          <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full bg-emerald-400" style={{ width: `${pct}%` }} />
          </div>

          <span className="text-[11px] text-white/60 tabular-nums flex-shrink-0">
            {formatTime(current)} / {formatTime(duration)}
          </span>

          <button
            onClick={goFullscreen}
            title="Ver en pantalla grande"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white flex-shrink-0"
          >
            <Maximize size={15} />
          </button>
        </div>
      </div>

      <p className={`text-xs ${t.sub2} mt-3`}>
        Este video no se puede adelantar ni retroceder: solo reproducir, pausar y ver en pantalla grande.
      </p>
    </div>
  );
}
