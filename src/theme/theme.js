// ---------------------------------------------------------------------------
// TEMA: en vez de usar las clases "dark:" de Tailwind (que aquí solo
// responden a la preferencia del sistema operativo, no a un toggle manual),
// calculamos las clases directamente en JS según el estado `dark`.
// ---------------------------------------------------------------------------
export function getTheme(dark) {
  return dark
    ? {
        pageBg: "bg-stone-900",
        text: "text-stone-100",
        card: "bg-stone-800",
        cardBorder: "border-stone-700",
        divide: "divide-stone-700",
        sub: "text-stone-400",
        sub2: "text-stone-500",
        inputBorder: "border-stone-700",
        inputBg: "bg-stone-800",
        rowHover: "hover:bg-stone-700/50",
        iconBg: "bg-stone-700",
        accent: "text-emerald-400",
        toggleBg: "bg-stone-800",
        toggleBorder: "border-stone-700",
        toggleIcon: "text-amber-300",
        track: "bg-stone-700",
        commentBg: "bg-stone-700/60",
        emptyText: "text-stone-500",
      }
    : {
        pageBg: "bg-stone-50",
        text: "text-stone-800",
        card: "bg-white",
        cardBorder: "border-stone-100",
        divide: "divide-stone-50",
        sub: "text-stone-500",
        sub2: "text-stone-400",
        inputBorder: "border-amber-100",
        inputBg: "bg-white",
        rowHover: "hover:bg-stone-50",
        iconBg: "bg-amber-100",
        accent: "text-emerald-700",
        toggleBg: "bg-white",
        toggleBorder: "border-stone-100",
        toggleIcon: "text-emerald-700",
        track: "bg-amber-100",
        commentBg: "bg-stone-50",
        emptyText: "text-stone-400",
      };
}
