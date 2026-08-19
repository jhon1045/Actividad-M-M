import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import UserState from "./models/UserState.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error(
    "❌ Falta la variable MONGODB_URI. Copia server/.env.example a server/.env y completa tu cadena de conexión de MongoDB."
  );
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => {
    console.error("❌ Error conectando a MongoDB:", err.message);
    process.exit(1);
  });

// Campos válidos y su valor por defecto — deben coincidir exactamente con
// las claves que usa el frontend (ver src/App.jsx, useLocalStorageState).
const DEFAULTS = {
  userName: "",
  avatar: "🦊",
  dark: false,
  cycleIndex: 0,
  progress: {},
  rewardedWeeks: {},
  superGiftEarned: false,
  history: [],
  badgeCollection: [],
  customKidsVideos: [],
};

async function getOrCreate(userId) {
  let doc = await UserState.findOne({ userId });
  if (!doc) doc = await UserState.create({ userId });
  return doc;
}

// Salud del servidor (útil para probar que está corriendo)
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Obtener todo el estado de un usuario (se llama una sola vez al cargar la app)
app.get("/api/state/:userId", async (req, res) => {
  try {
    const doc = await getOrCreate(req.params.userId);
    res.json(doc.toObject());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar un solo campo (progress, history, avatar, cycleIndex, etc.)
app.put("/api/state/:userId/:key", async (req, res) => {
  try {
    const { userId, key } = req.params;
    const { value } = req.body;
    if (!(key in DEFAULTS)) {
      return res.status(400).json({ error: `Campo no válido: "${key}"` });
    }
    const doc = await UserState.findOneAndUpdate(
      { userId },
      { $set: { [key]: value } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json(doc.toObject());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reiniciar el estado de un usuario (usado al cerrar sesión), conservando
// los campos indicados en keepKeys
app.post("/api/state/:userId/reset", async (req, res) => {
  try {
    const { userId } = req.params;
    const { keepKeys = [] } = req.body;
    await getOrCreate(userId);
    const update = {};
    Object.keys(DEFAULTS).forEach((k) => {
      if (!keepKeys.includes(k)) update[k] = DEFAULTS[k];
    });
    const doc = await UserState.findOneAndUpdate({ userId }, { $set: update }, { new: true });
    res.json(doc.toObject());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor de Actividades MyM escuchando en http://localhost:${PORT}`);
});
