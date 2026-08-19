import { useEffect, useRef, useState } from "react";

// URL del backend. En desarrollo por defecto apunta a localhost:4000.
// Para producción, define VITE_API_URL en un archivo .env (ver server/README.md).
const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:4000/api").replace(/\/$/, "");
const USER_ID_KEY = "actividades-mym:userId";

// El navegador solo guarda un identificador de perfil (no los datos en sí).
// Todo el progreso, historial e insignias viven en MongoDB, identificados
// por este userId. Si se borra el navegador, el progreso sigue existiendo
// en la base de datos mientras se conserve este identificador (o si se
// vuelve a implementar login real, se reemplazaría por el id de la cuenta).
// Si el usuario inicia sesión con Google/Facebook (Firebase), su identidad
// real (uid) reemplaza al identificador aleatorio del dispositivo — así,
// sin importar desde qué navegador o computador entre, siempre llega a los
// mismos datos en MongoDB. Si cierra esa sesión, se vuelve a usar el
// identificador local del dispositivo (login por nombre, como antes).
let overrideUserId = null;

/** Usado por App.jsx cuando Firebase confirma quién es el usuario. */
export function setDbUserId(id) {
  if (overrideUserId === id) return; // ya estábamos en ese usuario, no recargar de nuevo
  overrideUserId = id;
  currentUserId = null; // fuerza a ensureLoaded a pedir el estado de nuevo
  statePromise = null;
  stateCache = null;
  subscribers.forEach((fn) => fn());
}

/** Usado por App.jsx cuando el usuario cierra sesión de Firebase. */
export function clearDbUserIdOverride() {
  setDbUserId(null);
}

function getOrCreateUserId() {
  if (overrideUserId) return overrideUserId;
  let id = window.localStorage.getItem(USER_ID_KEY);
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `u-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(USER_ID_KEY, id);
  }
  return id;
}

// ---------------------------------------------------------------------------
// Caché compartida en memoria: el estado completo del usuario se pide UNA
// sola vez al backend (GET /api/state/:userId) y cada hook individual
// (progress, history, avatar, etc.) lee/escribe su propia clave sobre esa
// misma caché, en vez de hacer una petición GET por cada pieza de estado.
// ---------------------------------------------------------------------------
let currentUserId = null;
let statePromise = null;
let stateCache = null;
const subscribers = new Set(); // se notifican cuando el estado se recarga por completo (p. ej. tras un reinicio)

// Estado de conexión con el backend, para poder mostrar un aviso visible en
// la app (no solo en la consola) cuando el servidor no responde.
let connectionOk = true;
let connectionErrorMessage = "";
const connectionListeners = new Set();

function setConnectionStatus(ok, message = "") {
  connectionOk = ok;
  connectionErrorMessage = message;
  connectionListeners.forEach((fn) => fn({ ok, message }));
}

/** Hook para mostrar en la interfaz si hay conexión con la base de datos. */
export function useDbConnectionStatus() {
  const [status, setStatus] = useState({ ok: connectionOk, message: connectionErrorMessage });
  useEffect(() => {
    const listener = (s) => setStatus(s);
    connectionListeners.add(listener);
    return () => connectionListeners.delete(listener);
  }, []);
  return status;
}

function ensureLoaded() {
  const userId = getOrCreateUserId();
  if (currentUserId === userId && statePromise) return statePromise;
  currentUserId = userId;
  statePromise = fetch(`${API_BASE}/state/${userId}`)
    .then((r) => {
      if (!r.ok) throw new Error(`El servidor respondió ${r.status}`);
      return r.json();
    })
    .then((data) => {
      stateCache = data || {};
      setConnectionStatus(true);
      return stateCache;
    })
    .catch((err) => {
      console.error(
        "No se pudo conectar con la base de datos. Revisa que el servidor (carpeta /server) esté corriendo y que VITE_API_URL apunte a él.",
        err
      );
      setConnectionStatus(
        false,
        `No se pudo conectar con el servidor en ${API_BASE}. Verifica que "npm start" esté corriendo en la carpeta /server.`
      );
      stateCache = {};
      return stateCache;
    });
  return statePromise;
}

function saveField(key, value) {
  const userId = getOrCreateUserId();
  fetch(`${API_BASE}/state/${userId}/${key}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ value }),
  })
    .then((r) => {
      if (!r.ok) throw new Error(`El servidor respondió ${r.status}`);
      setConnectionStatus(true);
    })
    .catch((err) => {
      console.error(`No se pudo guardar "${key}" en la base de datos:`, err);
      setConnectionStatus(
        false,
        `No se pudo guardar en el servidor (${API_BASE}). Verifica que "npm start" esté corriendo en la carpeta /server.`
      );
    });
}

/**
 * useLocalStorageState (nombre conservado a propósito)
 * Misma firma que la versión de localStorage: [valor, setValor].
 * La diferencia es que ahora el valor inicial se pide al backend/MongoDB,
 * y cada cambio se guarda ahí en vez de en el navegador.
 */
export function useLocalStorageState(key, initialValue) {
  const [value, setValueState] = useState(initialValue);
  const readyRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    function syncFromServer() {
      ensureLoaded().then((state) => {
        if (cancelled) return;
        const loaded = state && key in state && state[key] !== undefined && state[key] !== null ? state[key] : initialValue;
        setValueState(loaded);
        readyRef.current = true;
      });
    }

    syncFromServer();
    subscribers.add(syncFromServer);

    return () => {
      cancelled = true;
      subscribers.delete(syncFromServer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  function setValue(updater) {
    setValueState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      if (readyRef.current) {
        if (stateCache) stateCache[key] = next;
        saveField(key, next);
      }
      return next;
    });
  }

  return [value, setValue];
}

/**
 * clearAllLocalStorage (nombre conservado a propósito)
 * En vez de borrar claves del navegador, le pide al backend que reinicie
 * los campos del usuario actual en MongoDB (conservando los indicados en
 * keepKeys), y luego avisa a todos los hooks montados para que vuelvan a
 * leer su valor ya actualizado.
 */
export async function clearAllLocalStorage(keepKeys = []) {
  const userId = getOrCreateUserId();
  try {
    const res = await fetch(`${API_BASE}/state/${userId}/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keepKeys }),
    });
    if (!res.ok) throw new Error(`El servidor respondió ${res.status}`);
    stateCache = await res.json();
    setConnectionStatus(true);
  } catch (err) {
    console.error("No se pudo reiniciar el estado en la base de datos:", err);
    setConnectionStatus(
      false,
      `No se pudo conectar con el servidor (${API_BASE}). Verifica que "npm start" esté corriendo en la carpeta /server.`
    );
    stateCache = {};
  }
  statePromise = Promise.resolve(stateCache);
  subscribers.forEach((fn) => fn());
}
