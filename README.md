# Sistema IX — Hoja de Personaje y Mesa Virtual

Aplicación web modular construida con **React + Vite** para **Sistema IX**, un juego de rol de mesa personalizado. Ofrece creador y gestión de personajes, autenticación con **Supabase**, persistencia relacional con **Row Level Security (RLS)** y una mesa virtual (VTT) en tiempo real con vistas separadas para **Director de Juego (DM)** y **Jugador**.

## Características Actuales (MVP)

- **Autenticación y rutas protegidas:** Login y registro mediante Supabase Auth (`AuthContext`, `RutaProtegida`, `LoginPage` y `RegisterPage`), con separación contenedor/presentación y validación de repetición de contraseña.
- **Vistas de sala separadas por rol (sin booleanos de rol a nivel de página):**
  - **Sala DM (`/sala/:codigo/dm`):** Gestión de aventureros, panel de enemigos con scroll acotado, bestiario privado, toggle de visibilidad (`visible_para_jugadores`), control de turnos/ronda, tirador de dados con selector de lanzador y hoja resumen.
  - **Sala Jugador (`/sala/:codigo/jugador`):** Estado del aventurero propio, compañeros de mesa en solo lectura, enemigos revelados en tiempo real y tirador de dados vinculado al personaje.
- **Sincronización en tiempo real:** Suscripciones `postgres_changes` (`useSalaRealtime`) sobre `salas`, `sala_participantes`, `enemigos_sala` y `tiradas_sala`.
- **Cálculo automático de reglas:**
  - Puntos de atributo por nivel y reservas por categoría (Físico, Capacidad, Constitución).
  - Topes dinámicos de subatributos (máximo 10) y cálculo de Vida y Maná.
  - Pasivas y sugerencias según Raza, Clase, Dotes y Rasgos (límite de 5 rasgos).
  - Trasfondos como Kits de Inicio (inventario y narrativa sin bloquear la elección de rasgos).
- **Protección de datos y feedback:** Avisos `beforeunload`, confirmación al salir con cambios pendientes en el `Navbar` y notificaciones flotantes (`useToast`).
- **Compresión de retratos:** Utilidad de redimensionamiento/compresión en cliente (`imagen.js`) para retratos.

## Estructura del Proyecto

El código separa reglas puras, servicios de datos, hooks, componentes con CSS co-locado y páginas:

```text
ROL-WRD/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthFormulario/
│   │   ├── character/
│   │   ├── common/
│   │   └── sala/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   ├── hooks/
│   │   ├── usePersonaje.js
│   │   ├── useSalaRealtime.js
│   │   └── useToast.js
│   ├── pages/
│   │   ├── HojaPersonaje/
│   │   ├── HojaPersonajeEditar/
│   │   ├── Inicio/
│   │   ├── LoginPage/
│   │   ├── MisPersonajes/
│   │   ├── RegisterPage/
│   │   ├── SalaDM/
│   │   ├── SalaJugador/
│   │   └── Salas/
│   ├── services/
│   │   ├── bestiarioService.js
│   │   ├── personajesService.js
│   │   └── salasService.js
│   ├── styles/
│   ├── utils/
│   │   ├── calculosPersonaje.js
│   │   ├── imagen.js
│   │   └── supabaseClient.js
│   ├── App.jsx
│   └── main.jsx
├── vercel.json
├── index.html
├── package.json
└── vite.config.js
