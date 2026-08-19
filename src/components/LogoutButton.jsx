import { LogOut } from "lucide-react";

export default function LogoutButton({ t, onLogout }) {
  return (
    // En móvil, "Cerrar sesión" ahora vive dentro del menú hamburguesa
    // (ver Dashboard.jsx), así que aquí solo se muestra en escritorio/tablet,
    // en línea junto al saludo, como antes.
    <button
      onClick={onLogout}
      className={`hidden sm:flex items-center gap-1 text-sm font-semibold ${t.accent} underline`}
    >
      <LogOut size={14} /> Cerrar sesión
    </button>
  );
}
