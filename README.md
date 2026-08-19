# Actividades MyM

App de ejercicios semanales — React + Vite, con componentes separados,
sistema de recompensas y progreso guardado en el navegador (localStorage).

## Novedades de esta versión

- 🏅 **Insignia por semana**: al completar los 3 ejercicios de una semana, aparece
  un modal con la insignia ganada.
- 🎁 **Súper regalo final**: al completar las 6 semanas (18 ejercicios) se
  desbloquea un modal especial de "Súper regalo".
- 💾 **Progreso persistente**: usuario, ejercicios completados, historial e
  insignias se guardan en `localStorage`. Si cierras el navegador o recargas
  la página, nada se pierde. Solo se borra al pulsar "Cerrar sesión".

## Estructura

```
actividades-mym/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                 # punto de entrada
    ├── App.jsx                  # estado global + navegación + lógica de recompensas
    ├── index.css                # directivas de Tailwind
    ├── data/
    │   ├── weeks.js              # semanas, ejercicios y reglas generales
    │   └── rewards.js            # insignias por semana + súper regalo
    ├── theme/
    │   └── theme.js              # colores de modo claro/oscuro
    ├── utils/
    │   └── helpers.js            # formatWhen, findWeekLabel
    ├── hooks/
    │   └── useLocalStorage.js    # hook para persistir estado en localStorage
    ├── components/
    │   ├── ConfirmModal.jsx      # modal de confirmación (borrar registro)
    │   ├── RewardModal.jsx       # modal de insignia semanal / súper regalo
    │   ├── Toast.jsx             # notificación flotante
    │   ├── DarkToggle.jsx        # botón modo claro/oscuro
    │   └── LogoutButton.jsx      # botón "Cerrar sesión"
    └── screens/
        ├── Login.jsx             # pantalla de inicio de sesión
        ├── Dashboard.jsx         # pantalla principal (semanas, progreso, insignias)
        ├── Detail.jsx            # detalle de un ejercicio
        ├── Timer.jsx             # cronómetro del ejercicio
        ├── Complete.jsx          # pantalla de ejercicio completado
        └── History.jsx           # historial de ejercicios (incluye export a PDF)
```

## Cómo correrlo en VS Code

1. Abre la carpeta `actividades-mym` en VS Code.
2. Abre una terminal integrada (Ctrl + ñ / Cmd + J) y ejecuta:

   ```bash
   npm install
   ```

3. Levanta el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre el enlace que te muestre la terminal (normalmente `http://localhost:5173`).

## Cómo funciona la persistencia

`src/hooks/useLocalStorage.js` expone `useLocalStorageState(key, valorInicial)`,
que se comporta igual que `useState` pero:

- Al montar la app, lee el valor guardado en `localStorage` (si existe).
- Cada vez que el valor cambia, lo vuelve a guardar automáticamente.

En `App.jsx` se usa para: `userName`, `progress`, `history`, `rewardedWeeks`,
`superGiftEarned` y `dark` (modo oscuro). Así, si el usuario ya inició sesión
antes, al volver a abrir la app entra directo al panel principal con su
progreso intacto.

`onLogout` llama a `clearAllLocalStorage()`, que borra todas las claves de la
app y regresa a la pantalla de login con todo en blanco.

## Cómo funciona el sistema de recompensas

- `src/data/rewards.js` define un ícono/título/mensaje por cada semana
  (`WEEK_REWARDS`) y uno especial para el `SUPER_GIFT`.
- Cada vez que se termina un ejercicio (`finishExercise` en `App.jsx`), se
  revisa si con eso se completó alguna semana completa, y si con eso se
  completaron las 18 actividades.
- Las recompensas nuevas se agregan a una cola (`rewardQueue`) y se muestran
  una por una con `RewardModal.jsx`, para no encimar varios avisos si el
  usuario completa una semana y el súper regalo al mismo tiempo.
- En el panel principal (`Dashboard.jsx`) se ve una fila de insignias: las
  ganadas se muestran a color, las pendientes en gris.

## Notas

- El export a PDF usa `window.print()` sobre el `#print-area` oculto dentro
  de `History.jsx`.
- Los estilos usan Tailwind CSS (ya incluido en `package.json`).
