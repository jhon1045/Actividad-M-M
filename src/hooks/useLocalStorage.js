import { useState, useEffect } from "react";

const PREFIX = "actividades-mym:";

function readValue(key, initialValue) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw !== null ? JSON.parse(raw) : initialValue;
  } catch {
    return initialValue;
  }
}

/**
 * useLocalStorageState
 * Igual que useState, pero lee el valor inicial de localStorage y
 * guarda cualquier cambio automáticamente, para que el progreso del
 * usuario nunca se pierda al recargar la página.
 */
export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // localStorage no disponible (modo privado, cuota llena, etc.) — se ignora.
    }
  }, [key, value]);

  return [value, setValue];
}

/** Borra todas las claves guardadas por la app (usado al cerrar sesión).
 *  keepKeys: lista de nombres de clave (sin el prefijo) que NO se deben borrar,
 *  por ejemplo ["badgeCollection"] para conservar las insignias ganadas. */
export function clearAllLocalStorage(keepKeys = []) {
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .filter((k) => !keepKeys.includes(k.slice(PREFIX.length)))
    .forEach((k) => window.localStorage.removeItem(k));
}
