// ---------------------------------------------------------------------------
// ZONA DE KIDS
// Videos de YouTube organizados por categoría. Se reproducen con controles
// restringidos (sin poder adelantar/retroceder), pero sí se pueden ver en
// pantalla grande. Para agregar un video nuevo solo hay que añadir un objeto
// más a esta lista con su videoId de YouTube (la parte después de "v=" o
// después de "youtu.be/").
// ---------------------------------------------------------------------------
export const KIDS_VIDEOS = [
  {
    id: "k1",
    videoId: "iR7ELMEFDnk",
    title: "Ejercicio guiado",
    category: "Ejercicios",
    description: "Video de ejercicio guiado para practicar en casa.",
  },
  {
    id: "k2",
    videoId: "6z6IpP4c4EY",
    title: "El lago en calma",
    category: "Meditación",
    description: "Meditación guiada para encontrar tranquilidad en momentos agitados.",
  },
  {
    id: "k3",
    videoId: "lD5EIXEjtTM",
    title: "Un globo rojo",
    category: "Meditación",
    description: "Meditación guiada de atención plena para relajarse.",
  },
  {
    id: "k4",
    videoId: "Dgqb4cACod0",
    title: "Actividades para mejorar la atención",
    category: "Concentración",
    description: "Ejercicios para fortalecer la atención y la concentración.",
  },
  {
    id: "k5",
    videoId: "5u4XsTn7u60",
    title: "Ejercicios de concentración con los ojos",
    category: "Concentración",
    description: "Juegos sencillos y divertidos para concentrarse mejor.",
  },
  {
    id: "k6",
    videoId: "orAmvPRVRvc",
    title: "Juego con el cuerpo: recorrido y movimiento",
    category: "Imitación",
    description: "Actividad de movimiento e imitación corporal.",
  },
  {
    id: "k7",
    videoId: "O5CIlYlQ3ro",
    title: "Juegos sensoriales para niños",
    category: "Estimulación",
    description: "Juegos de estimulación temprana para explorar los sentidos.",
  },
];

export const KIDS_CATEGORIES = [...new Set(KIDS_VIDEOS.map((v) => v.category))];
