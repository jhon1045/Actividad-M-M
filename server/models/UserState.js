import mongoose from "mongoose";

// ---------------------------------------------------------------------------
// Sub-esquemas (no generan colecciones propias, viven embebidos dentro del
// documento del usuario).
// ---------------------------------------------------------------------------

const HistoryEntrySchema = new mongoose.Schema(
  {
    exerciseId: Number,
    name: String,
    week: String,
    when: String, // fecha en formato ISO (string)
    comment: { type: String, default: "" },
  },
  { _id: false }
);

const BadgeSchema = new mongoose.Schema(
  {
    cycleIndex: Number,
    cycleLabel: String,
    kind: { type: String, enum: ["week", "super"] },
    weekIdx: Number,
    icon: String,
    title: String,
    message: String,
    earnedAt: String, // fecha en formato ISO (string)
  },
  { _id: false }
);

const KidsVideoSchema = new mongoose.Schema(
  {
    id: String,
    videoId: String,
    title: String,
    category: String,
    description: String,
    custom: { type: Boolean, default: true },
  },
  { _id: false }
);

// ---------------------------------------------------------------------------
// Esquema principal: UN documento por usuario/perfil. Equivale a "todas las
// claves que antes vivían en localStorage", ahora como campos de la misma
// tabla (colección) en MongoDB.
// ---------------------------------------------------------------------------
const UserStateSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },

    userName: { type: String, default: "" },
    avatar: { type: String, default: "🦊" },
    dark: { type: Boolean, default: false },

    cycleIndex: { type: Number, default: 0 }, // 0 = Ciclo 1, avanza sin límite (se usa % CYCLES.length)
    progress: { type: mongoose.Schema.Types.Mixed, default: {} }, // { [exerciseId]: true }
    rewardedWeeks: { type: mongoose.Schema.Types.Mixed, default: {} }, // { [weekIdx]: true }
    superGiftEarned: { type: Boolean, default: false },

    history: { type: [HistoryEntrySchema], default: [] },
    badgeCollection: { type: [BadgeSchema], default: [] },
    customKidsVideos: { type: [KidsVideoSchema], default: [] },
  },
  { timestamps: true } // agrega createdAt / updatedAt automáticamente
);

export default mongoose.model("UserState", UserStateSchema);
