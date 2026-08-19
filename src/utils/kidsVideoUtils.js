// ---------------------------------------------------------------------------
// Utilidades para el campo "Agregar video" de la Zona de Kids:
// 1) extractYouTubeId: saca el ID del video de cualquier formato de link de
//    YouTube (youtu.be, watch?v=, /embed/, /shorts/, /live/).
// 2) guessCategory: adivina la categoría (Meditación, Concentración,
//    Imitación, Estimulación, Ejercicios) buscando palabras clave en el
//    título/canal del video. Si no encuentra ninguna, usa "General".
// 3) fetchYouTubeMeta: consulta el título y canal del video usando el
//    endpoint público de oEmbed de YouTube (no requiere API key).
// ---------------------------------------------------------------------------

export function extractYouTubeId(rawUrl) {
  if (!rawUrl) return null;
  try {
    const url = new URL(rawUrl.trim());
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      if (url.searchParams.get("v")) return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      const idx = parts.findIndex((p) => ["embed", "shorts", "live"].includes(p));
      if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
    }

    return null;
  } catch {
    return null;
  }
}

const CATEGORY_KEYWORDS = {
  Meditación: ["medita", "mindfulness", "relaj", "en calma", "calma", "respira", "sueño", "dormir", "yoga nidra"],
  Concentración: ["concentra", "atenci", "enfoque", "focus", "memoria"],
  Imitación: ["imita", "espejo", "sigue al líder", "mímica", "gestos", "estatua"],
  Estimulación: ["sensorial", "estimula", "sentidos", "textura", "psicomotri"],
  Ejercicios: ["ejercicio", "yoga", "motric", "postura", "entrena", "gimnasia", "movimiento"],
};

export function guessCategory(text) {
  const low = (text || "").toLowerCase();
  for (const [category, words] of Object.entries(CATEGORY_KEYWORDS)) {
    if (words.some((w) => low.includes(w))) return category;
  }
  return "General";
}

export async function fetchYouTubeMeta(videoId) {
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`);
  if (!res.ok) throw new Error("No se pudo obtener información del video");
  return res.json(); // { title, author_name, thumbnail_url, ... }
}
