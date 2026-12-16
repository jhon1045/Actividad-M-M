# Actividades MyM

App de acompañamiento infantil: un programa de 6 semanas con 18 ejercicios
guiados (respiración, control postural, movimiento y concentración), insignias
semanales, un "súper regalo" al completar todo el ciclo, historial con
impresión y una zona de juegos de atención y memoria.

Es un proyecto personal, pensado para acompañar a un niño o una niña en su
rutina diaria. No es un producto comercial ni un sistema clínico.

## Stack

- **Frontend:** React 18 + Vite 5 + Tailwind CSS 3, con iconos de `lucide-react`.
- **Backend:** API REST propia con Node.js + Express 4, Mongoose 8 y
  **MongoDB Atlas** como base de datos.
- **Autenticación (opcional):** Firebase Authentication para entrar con Google
  o Facebook. Si no está configurada, la app funciona con un login por nombre.
- **Despliegue:** el frontend está publicado en Vercel y la API en Render.

Todo el código es JavaScript (JSX); el proyecto no usa TypeScript.

## Estructura

```
.
├── index.html
├── package.json                 # frontend (Vite)
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx                 # punto de entrada
│   ├── App.jsx                  # estado global, navegación y recompensas
│   ├── firebase.js              # inicialización de Firebase Auth
│   ├── data/                    # ciclos, ejercicios, insignias, avatares, videos
│   ├── hooks/
│   │   └── useDbState.js        # estado persistido en MongoDB (API)
│   ├── screens/                 # Login, Dashboard, Detail, Timer, History, juegos...
│   ├── games/                   # mini juegos de atención y memoria
│   ├── components/              # modales, toasts, confeti, botones
│   ├── utils/
│   └── theme/
└── server/                      # API REST (Node + Express + Mongoose)
    ├── index.js
    ├── models/UserState.js
    ├── package.json
    └── .env.example
```

## Cómo correrlo en local

### 1. Frontend

```bash
npm install
cp .env.example .env     # y ajusta VITE_API_URL
npm run dev
```

Abre la URL que muestra la terminal (normalmente `http://localhost:5173`).

### 2. Backend (API + MongoDB)

```bash
cd server
npm install
cp .env.example .env     # y completa MONGODB_URI
npm start
```

El servidor queda en `http://localhost:4000`. Para probarlo:
`GET http://localhost:4000/api/health` debe responder `{"ok":true}`.

En desarrollo, el frontend debe apuntar a esa API con
`VITE_API_URL=http://localhost:4000/api`.

## Variables de entorno

Ningún archivo `.env` se sube al repositorio: usa los `.env.example` como
plantilla. Los nombres de las variables son:

**Raíz del proyecto (frontend, las lee Vite en el build):**

| Variable | Para qué |
| --- | --- |
| `VITE_API_URL` | URL base de la API, incluyendo `/api` |
| `VITE_FIREBASE_API_KEY` | Firebase Auth (opcional) |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth (opcional) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Auth (opcional) |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Auth (opcional) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Auth (opcional) |
| `VITE_FIREBASE_APP_ID` | Firebase Auth (opcional) |

**Carpeta `server/` (API):**

| Variable | Para qué |
| --- | --- |
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas (secreto) |
| `PORT` | Puerto del servidor (por defecto 4000; en Render lo asigna el servicio) |

## Cómo se guarda el progreso

Cada navegador guarda solo un identificador de perfil (`userId`) en
`localStorage`. El nombre, el progreso, el historial y las insignias viven en
MongoDB y se leen y escriben a través de la API:

- `GET /api/health` — estado del servidor.
- `GET /api/state/:userId` — estado completo del usuario (se pide una vez al cargar).
- `PUT /api/state/:userId/:key` — actualiza un campo (`progress`, `history`, `avatar`, ...).
- `POST /api/state/:userId/reset` — reinicia el estado al cerrar sesión.

Si Firebase está configurado y el usuario entra con Google o Facebook, su
`uid` reemplaza al identificador del dispositivo, así que conserva el mismo
progreso en cualquier navegador.

## Notas

- El historial se exporta a PDF con `window.print()` sobre un área de impresión.
- Si la API no responde, la app lo avisa en pantalla en vez de fallar en silencio.
