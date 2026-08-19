# Conectar Actividades MyM a MongoDB

La app ahora guarda TODO el progreso (nombre, avatar, ciclo, ejercicios
completados, historial, insignias, videos agregados) directamente en una
base de datos MongoDB, en vez de en el navegador. Esto significa que:

- Si cierras el navegador, borras el caché o cambias de computador (usando
  el mismo enlace/perfil), el progreso sigue estando ahí.
- Necesitas tener el **servidor backend corriendo** (carpeta `/server`) y
  una **base de datos MongoDB** para que la app funcione. Sin esto, la app
  no podrá guardar ni cargar nada.

A continuación, todo lo que necesitas saber para dejarlo funcionando.

---

## 1. Crear la base de datos en MongoDB Atlas (gratis)

MongoDB Atlas es el servicio en la nube de MongoDB, tiene un plan gratuito
que es más que suficiente para esta app.

1. Ve a https://www.mongodb.com/cloud/atlas/register y crea una cuenta
   gratuita (puedes usar tu correo o entrar con Google).
2. Al crear tu primer proyecto, elige la opción de clúster **gratuito**
   ("M0 Free" / "Shared").
3. Elige cualquier proveedor (AWS, Google Cloud o Azure) y la región más
   cercana a ti. Dale un nombre al clúster (por ejemplo `actividades-mym`)
   y créalo. Tarda uno o dos minutos en estar listo.
4. **Crear un usuario de base de datos** (esto es tu usuario/contraseña
   para conectarte, distinto de tu cuenta de Atlas):
   - En el menú lateral, ve a "Database Access" → "Add New Database User".
   - Elige autenticación por contraseña, pon un nombre de usuario (por
     ejemplo `actividades-app`) y genera o escribe una contraseña segura.
   - **Guarda esa contraseña**, la vas a necesitar en el paso 3.
5. **Permitir el acceso a tu servidor** (whitelist de IP):
   - En el menú lateral, ve a "Network Access" → "Add IP Address".
   - Para desarrollo/pruebas, la opción más simple es "Allow Access from
     Anywhere" (0.0.0.0/0). Si vas a producción más adelante, es mejor
     restringirlo a la IP real de tu servidor.
6. **Obtener la cadena de conexión**:
   - Ve a "Database" (o "Clusters"), clic en "Connect" sobre tu clúster.
   - Elige "Drivers" (o "Connect your application").
   - Copia la cadena de conexión, se ve así:
     ```
     mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Reemplaza `<usuario>` y `<password>` por el usuario y contraseña que
     creaste en el paso 4. Después del dominio (`.mongodb.net/`), agrega
     el nombre de la base de datos: `actividades-mym`, así:
     ```
     mongodb+srv://actividades-app:tu-password@cluster0.xxxxx.mongodb.net/actividades-mym?retryWrites=true&w=majority
     ```
   - **No necesitas crear tablas ni colecciones a mano**: en cuanto el
     servidor arranque y el primer usuario entre a la app, Mongoose (la
     librería que usamos) crea automáticamente la colección `userstates`
     con la estructura correcta (ver `server/models/UserState.js`).

---

## 2. Configurar y correr el servidor backend

El backend es el que habla con MongoDB (el navegador nunca se conecta
directo a la base de datos, eso no sería seguro). Está en la carpeta
`/server` de este proyecto.

```bash
cd server
npm install
cp .env.example .env
```

Abre el archivo `server/.env` que acabas de crear y pega tu cadena de
conexión real:

```
MONGODB_URI=mongodb+srv://actividades-app:tu-password@cluster0.xxxxx.mongodb.net/actividades-mym?retryWrites=true&w=majority
PORT=4000
```

Luego arranca el servidor:

```bash
npm start
```

Si todo está bien configurado, verás en la consola:

```
✅ Conectado a MongoDB
🚀 Servidor de Actividades MyM escuchando en http://localhost:4000
```

Dejá esta terminal abierta mientras uses la app (el servidor debe seguir
corriendo).

---

## 3. Configurar y correr el frontend (la app)

En otra terminal, en la carpeta raíz del proyecto (no en `/server`):

```bash
npm install
cp .env.example .env
npm run dev
```

El archivo `.env` de la raíz ya viene apuntando a
`http://localhost:4000/api` por defecto, que es donde corre el servidor
del paso 2. Si usas otro puerto o subes el backend a internet más
adelante, cambia `VITE_API_URL` en ese archivo.

---

## ¿Qué se guarda y dónde?

Toda la información de cada usuario/perfil vive en **un solo documento**
dentro de la colección `userstates`, con estos campos (ver el esquema
completo en `server/models/UserState.js`):

| Campo              | Qué guarda                                              |
|---------------------|----------------------------------------------------------|
| `userName`          | Nombre del niño/a                                        |
| `avatar`             | Emoji elegido en Configuración                            |
| `dark`               | Si el modo oscuro está activado                           |
| `cycleIndex`         | Ciclo actual (0 = Ciclo 1, 1 = Ciclo 2, etc.)              |
| `progress`           | Ejercicios completados                                    |
| `rewardedWeeks`      | Semanas cuya insignia ya se entregó                        |
| `superGiftEarned`    | Si ya ganó el súper regalo del ciclo actual                |
| `history`            | Historial completo de ejercicios realizados                |
| `badgeCollection`    | Todas las insignias ganadas (de todos los ciclos)           |
| `customKidsVideos`   | Videos agregados a mano en la Zona de Kids                  |

El navegador solo guarda un identificador (`actividades-mym:userId`) que
apunta a ese documento — los datos reales siempre están en MongoDB.

---

## Notas importantes

- **Modo sin conexión**: si el servidor backend no está corriendo o no hay
  internet, la app seguirá abriendo pero no podrá guardar ni cargar
  progreso — además, vas a ver un aviso rojo fijo abajo de la pantalla que
  dice "Sin conexión con la base de datos".
- El archivo original `src/hooks/useLocalStorage.js` se dejó intacto por si
  en algún momento quieres volver a la versión sin base de datos: bastaría
  con cambiar el import en `src/App.jsx` de vuelta a
  `"./hooks/useLocalStorage"`.

---

## ¿Cómo sé que la base de datos SÍ está funcionando?

Tienes 4 formas de comprobarlo, de más fácil a más detallada:

1. **El aviso rojo NO aparece.** Si todo está bien conectado, la app no
   muestra ningún mensaje de error abajo de la pantalla. Ese aviso solo
   aparece cuando algo falla.
2. **La terminal del backend.** Mientras `npm start` (en `/server`) sigue
   corriendo, cada vez que la app guarda algo (completas un ejercicio,
   cambias de tema, etc.) no hace falta que veas nada especial ahí — pero
   si hay un error, sí se imprime en esa terminal.
3. **El endpoint de salud.** Con el servidor corriendo, abre en el
   navegador: `http://localhost:4000/api/health` — si ves `{"ok":true}`,
   el servidor está vivo (aunque esto no confirma que MongoDB esté
   conectado, solo que el servidor responde).
4. **Ver los datos directamente en MongoDB Atlas (la prueba definitiva):**
   - Entra a https://cloud.mongodb.com, a tu proyecto.
   - En el menú, ve a "Database" → clic en tu clúster → botón **"Browse
     Collections"**.
   - Deberías ver una base de datos llamada `actividades-mym` con una
     colección llamada `userstates`.
   - Ábrela: vas a ver un documento por cada persona que haya usado la app,
     con sus campos (`userName`, `progress`, `history`, etc.). Si completas
     un ejercicio en la app y refrescas esta vista de Atlas, deberías ver
     el cambio reflejado ahí (puede que tengas que hacer clic en el botón
     de refrescar de esa pantalla).
   - Si esta colección aparece vacía o no existe todavía, es porque nadie
     ha entrado aún a la app con el backend corriendo — en cuanto entres
     una vez, se crea sola.

---

## Login real con Google / Facebook (Firebase Authentication)

Por defecto, "Continuar con Google" y "Continuar con Facebook" son botones
visuales que avisan que falta configurar esto. Para activarlos de verdad:

### 1. Crear el proyecto de Firebase

1. Ve a https://console.firebase.google.com y entra con tu cuenta de
   Google.
2. Clic en **"Agregar proyecto"** (o "Add project"), ponle un nombre (por
   ejemplo `actividades-mym`) y sigue los pasos (puedes desactivar Google
   Analytics si no lo necesitas).
3. Cuando el proyecto esté creado, en el menú lateral ve a **"Authentication"**
   (Compilación → Authentication) y haz clic en **"Comenzar"** / "Get started".
4. En la pestaña **"Sign-in method"**, activa:
   - **Google**: clic en él, actívalo con el interruptor, elige un correo
     de soporte, y guarda.
   - **Facebook**: clic en él, actívalo — te va a pedir un **"App ID"** y
     **"App secret"** de Facebook (ver paso 3 más abajo antes de completar
     esto). Firebase te muestra ahí mismo una URL de redirección
     (`https://TU-PROYECTO.firebaseapp.com/__/auth/handler`) que vas a
     necesitar pegar en Facebook.

### 2. Registrar tu app web en Firebase (para obtener las claves)

1. En la página principal del proyecto (ícono de engranaje ⚙️ →
   "Configuración del proyecto"), baja hasta "Tus apps" y haz clic en el
   ícono `</>` (Web).
2. Ponle un apodo (por ejemplo `actividades-mym-web`) y registra la app.
3. Firebase te muestra un bloque de código con un objeto `firebaseConfig`
   parecido a esto:
   ```js
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "actividades-mym.firebaseapp.com",
     projectId: "actividades-mym",
     storageBucket: "actividades-mym.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef",
   };
   ```
4. Copia esos valores a tu archivo `.env` (en la raíz del proyecto, no en
   `/server`):
   ```
   VITE_FIREBASE_API_KEY=AIzaSy...
   VITE_FIREBASE_AUTH_DOMAIN=actividades-mym.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=actividades-mym
   VITE_FIREBASE_STORAGE_BUCKET=actividades-mym.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
   ```
5. Reinicia el frontend (`Ctrl+C` en esa terminal y `npm run dev` de nuevo)
   para que tome las variables nuevas.

Con esto, **el botón de Google ya debería funcionar** (Google no requiere
nada más). Pruébalo: al hacer clic, se abre una ventanita para elegir tu
cuenta de Google, y al aceptar, entras directo a la app.

### 3. Facebook (requiere un paso extra: crear una app en Meta for Developers)

Facebook, a diferencia de Google, exige que registres una aplicación en su
propia plataforma:

1. Ve a https://developers.facebook.com/apps y crea una cuenta de
   desarrollador si no tienes (con tu Facebook normal).
2. Clic en **"Crear app"**, elige el tipo **"Consumidor"** (o "Otro" según
   la versión), ponle un nombre.
3. Dentro de tu app, agrega el producto **"Facebook Login"** (Configurar).
4. En "Configuración" de Facebook Login, pega en **"URI de redireccionamiento
   de OAuth válidas"** la URL que te dio Firebase en el paso 1.4 (algo como
   `https://actividades-mym.firebaseapp.com/__/auth/handler`).
5. En "Configuración básica" de tu app de Facebook, copia el **"ID de la
   app"** y el **"Secreto de la app"**.
6. Vuelve a Firebase Console → Authentication → Sign-in method → Facebook,
   pega ahí el App ID y App Secret, y guarda.
7. Mientras tu app de Facebook esté en **modo de desarrollo** (no publicada),
   solo van a poder iniciar sesión con Facebook las cuentas que agregues
   como "Testers" o administradores dentro de tu app de Facebook (Roles →
   Roles de la app). Para que cualquier persona pueda usarlo, más adelante
   tendrías que enviar la app a revisión de Meta.

### ¿Qué gana el niño/a con esto activado?

Una vez configurado: al entrar con Google o Facebook, todo su progreso
queda ligado a esa cuenta (no al dispositivo). Si cierra sesión y vuelve a
entrar —incluso desde otro computador o celular, con la misma cuenta de
Google/Facebook— va a encontrar exactamente donde se quedó: mismo ciclo,
mismos ejercicios hechos, mismas insignias. El login por nombre (sin
cuenta) sigue disponible también, pero ese sí depende del dispositivo,
como siempre.

---

## Despliegue en producción (para no tener que prender el servidor a mano)

Hasta ahora, todo corre en tu computador: si cierras la terminal de
`server` o apagas tu PC, la app deja de funcionar para cualquiera. Para
que quede disponible todo el tiempo (y para que puedas entrar desde el
celular sin tener tu computador prendido), hay que **subir** las dos
partes a internet: el backend a un servicio que lo mantenga corriendo, y
el frontend a un servicio de hosting de sitios web. MongoDB Atlas ya está
en la nube desde el principio, así que esa parte no cambia.

### Resumen de las 3 piezas ya en producción

```
Frontend (Vercel)  →  Backend (Render)  →  MongoDB Atlas
   tu-app.vercel.app     tu-server.onrender.com   (ya en la nube)
```

### 1. Subir el código a GitHub

Casi todos los servicios de este paso piden conectar un repositorio de
GitHub. Si tu proyecto no está en GitHub todavía:

1. Crea una cuenta en https://github.com si no tienes.
2. Crea un repositorio nuevo (puede ser privado).
3. Sube tu proyecto completo (la carpeta `actividades-mym`, incluyendo
   `server/`) a ese repositorio. Si nunca has usado Git, la forma más
   simple es con GitHub Desktop (https://desktop.github.com): lo instalas,
   agregas la carpeta del proyecto como repositorio local, y le das
   "Publish repository".
4. **Importante**: asegúrate de que tus archivos `.env` (el de la raíz y
   el de `server/`) **NO se suban** — ahí están tus contraseñas reales.
   Si tu proyecto no trae un archivo `.gitignore`, créalo en la raíz con
   este contenido:
   ```
   node_modules
   .env
   server/.env
   dist
   ```

### 2. Desplegar el backend en Render (gratis)

Render mantiene tu servidor Express corriendo todo el tiempo, sin que
tengas que prender nada.

1. Ve a https://render.com y crea una cuenta (puedes entrar con GitHub
   directamente, es lo más rápido).
2. Clic en **"New +"** → **"Web Service"**.
3. Conecta tu cuenta de GitHub y elige el repositorio de tu proyecto.
4. En la configuración del servicio:
   - **Root Directory**: escribe `server` (para que Render solo mire esa
     carpeta, no todo el proyecto).
   - **Environment**: `Node`.
   - **Build Command**: `npm install`.
   - **Start Command**: `npm start`.
   - **Instance Type**: elige el plan **Free**.
5. Baja hasta **"Environment Variables"** y agrega ahí las mismas
   variables que tienes en `server/.env`:
   - `MONGODB_URI` → tu cadena de conexión real de MongoDB Atlas.
   - `PORT` → no hace falta agregarla, Render la asigna sola.
6. Clic en **"Create Web Service"**. Espera unos minutos mientras Render
   instala todo y arranca el servidor — puedes ver el progreso en los
   logs, en vivo.
7. Cuando termine, verás en los logs `✅ Conectado a MongoDB` y Render te
   da una URL pública, algo como:
   ```
   https://actividades-mym-server.onrender.com
   ```
   Guárdala, la necesitas en el siguiente paso.

   **Nota sobre el plan gratuito de Render**: el servidor "se duerme" tras
   ~15 minutos sin uso, y tarda unos 30-50 segundos en despertar en la
   primera visita del día. No es un error, es normal en el plan free —
   solo la primera carga del día se siente lenta.

### 3. Desplegar el frontend (elige Vercel o Netlify, ambos gratis)

#### Opción A: Vercel

1. Ve a https://vercel.com y crea una cuenta (con GitHub, igual de rápido).
2. Clic en **"Add New..."** → **"Project"**.
3. Elige el mismo repositorio de GitHub.
4. Vercel detecta solo que es un proyecto Vite — deja **Root Directory**
   en blanco (la raíz, no `server`), y los comandos de build por defecto
   deberían quedar bien (`npm run build`, carpeta de salida `dist`).
5. Antes de darle a "Deploy", baja a **"Environment Variables"** y agrega
   TODAS las variables que tienes en tu `.env` de la raíz:
   ```
   VITE_API_URL=https://actividades-mym-server.onrender.com/api
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
   (`VITE_API_URL` debe ser la URL de Render del paso 2, terminada en
   `/api`, no la de localhost).
6. Clic en **"Deploy"**. En uno o dos minutos te da tu URL pública, algo
   como `https://actividades-mym.vercel.app`.

#### Opción B: Netlify

1. Ve a https://netlify.com y crea una cuenta (con GitHub, más rápido).
2. Clic en **"Add new site"** → **"Import an existing project"** →
   **"Deploy with GitHub"**, y elige tu repositorio.
3. En la configuración de build:
   - **Base directory**: déjalo vacío (la raíz del proyecto, no `server`).
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Abre la sección **"Environment variables"** y agrega las mismas
   variables del `.env` de la raíz (las mismas 7 listadas arriba en la
   Opción A).
5. Clic en **"Deploy site"**. Te da una URL como
   `https://nombre-aleatorio.netlify.app` (puedes cambiarle el nombre
   después en "Site settings" → "Change site name").
6. El proyecto ya incluye un archivo `public/_redirects` necesario para que
   Netlify no muestre error 404 al recargar la página dentro de la app
   (esto Vercel lo hace automático, pero Netlify necesita ese archivo).

### 4. Autorizar tu nuevo dominio en Firebase

Firebase bloquea el login de Google/Facebook desde dominios que no conoce,
así que hay que avisarle del nuevo:

1. Ve a Firebase Console → Authentication → pestaña **"Settings"** →
   **"Authorized domains"**.
2. Clic en **"Add domain"** y pega tu dominio de Vercel o Netlify, por
   ejemplo `actividades-mym.vercel.app` o `actividades-mym.netlify.app`
   (sin `https://`, solo el dominio).
3. Guarda.

### 5. Probar todo en producción

Abre tu URL de Vercel desde el celular o desde otro computador. Debería
verse y funcionar exactamente igual que en tu máquina — incluyendo login
con Google/Facebook y el guardado en MongoDB — sin que tengas que tener
tu computador ni ninguna terminal abierta.

### ¿Cada vez que cambie el código tengo que repetir todo esto?

No. Una vez conectados, tanto Render como Vercel quedan enlazados a tu
repositorio de GitHub: cada vez que subas un cambio (`git push`), ambos
detectan el nuevo código y vuelven a desplegar solos, automáticamente.
