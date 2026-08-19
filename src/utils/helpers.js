export function findWeekLabel(exId, weeks) {
  const w = weeks.find((week) => week.exercises.some((e) => e.id === exId));
  return w ? `${w.title} · ${w.subtitle}` : "";
}

export function formatWhen(date) {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatWhenShort(date) {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
