const COLORS = ["#f59e0b", "#10b981", "#ec4899", "#3b82f6", "#8b5cf6", "#ef4444", "#facc15"];
const SHAPES = ["50%", "4px", "2px"]; // círculo, cuadrado redondeado, cuadrado

// Genera N piezas de confeti con posiciones/tiempos pseudo-aleatorios pero
// deterministas (para que no cambien en cada re-render).
function makePieces(count) {
  const pieces = [];
  for (let i = 0; i < count; i++) {
    const seed = i * 37.7 + 13;
    const left = (seed * 9301 + 49297) % 233280 / 2332.8; // 0-100
    const delay = ((seed * 5171) % 1200) / 1000; // 0 - 1.2s
    const duration = 2.6 + (((seed * 977) % 1600) / 1000); // 2.6 - 4.2s
    const size = 6 + ((seed * 131) % 10); // 6 - 16px
    const color = COLORS[Math.floor(seed) % COLORS.length];
    const shape = SHAPES[Math.floor(seed / 3) % SHAPES.length];
    const rotate = (seed * 47) % 360;
    pieces.push({ id: i, left, delay, duration, size, color, shape, rotate });
  }
  return pieces;
}

export default function Confetti({ count = 60, className = "" }) {
  const pieces = makePieces(count);
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-10%) rotate(0deg); opacity: 0; }
          8% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(540deg); opacity: 0.9; }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.shape === "50%" ? 1 : 1.4),
            backgroundColor: p.color,
            borderRadius: p.shape,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
