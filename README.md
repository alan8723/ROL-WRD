Sistema IX — Hoja de Personaje y Mesa Virtual

Aplicación web modular en desarrollo para Sistema IX, un juego de rol de mesa personalizado. El objetivo del proyecto es ofrecer un creador de personajes interactivo, gestión de fichas con distintos niveles de permisos (jugador y Dungeon Master) y una futura sala de juego en tiempo real.

Características Actuales (MVP Frontend)

Navegación fluida (SPA): Barra de navegación fija para alternar entre Inicio, Hoja de Personaje y Sala de Juego sin recargar el navegador.

Cálculo automático de reglas:

Puntos de atributo por nivel y gestión de reservas por categoría (Físico, Capacidad, Constitución).

Topes dinámicos de subatributos (máximo 10) y cálculo automático de Vida y Maná.

Generación dinámica de pasivas y sugerencias según Raza, Clase, Dotes y Rasgos (límite máximo de 5 rasgos).

Trasfondos como Kits de Inicio: Autocompletado del inventario inicial y descripción narrativa sin interferir con la elección libre de rasgos.

Protección contra pérdida de datos:

Advertencia nativa (beforeunload) al intentar cerrar o recargar la pestaña con cambios sin guardar.

Confirmación al cambiar de vista desde el Navbar cuando existen modificaciones pendientes.

Sistema de notificaciones (Toasts): Avisos flotantes no intrusivos gestionados mediante un estado central y el hook personalizado useToast.

Utilidades listas para persistencia local:

storage.js: CRUD completo sobre localStorage simulando una tabla de base de datos con crypto.randomUUID() y congelación de valores base (nivelMinimo, atributosBase, subatributosBase).

imagen.js: Compresión y redimensionamiento automático de retratos a Base64 (WebP) usando <canvas>.

Estructura del Proyecto

El proyecto separa estrictamente los datos puros, las utilidades sin React, los custom hooks, los componentes reutilizables y las páginas principales:

ROL-WRD/
├── public/
│   └── fondo.png                 # Textura de fondo (estética pergamino)
├── src/
│   ├── components/
│   │   ├── character/            # Subcomponentes de la Hoja de Personaje
│   │   │   ├── EquipoEInventario.jsx
│   │   │   ├── EstadisticasCombate.jsx
│   │   │   ├── GridAtributos.jsx
│   │   │   ├── InfoBasica.jsx
│   │   │   ├── SelectorRasgos.jsx
│   │   │   └── TrasfondoYDotes.jsx
│   │   └── common/               # Componentes globales de UI
│   │       ├── Navbar.jsx
│   │       └── ToastAviso.jsx
│   ├── data/                     # Reglas puras del juego + archivo barril
│   │   ├── atributos.js
│   │   ├── clases.js
│   │   ├── dotes.js
│   │   ├── index.js
│   │   ├── rasgo.js
│   │   ├── razas.js
│   │   └── trasfondos.js
│   ├── hooks/                    # Custom Hooks de estado y efectos
│   │   ├── usePersonaje.js
│   │   └── useToast.js
│   ├── pages/                    # Vistas principales
│   │   ├── HojaPersonaje.jsx
│   │   ├── Inicio.jsx
│   │   └── SalaJuego.jsx
│   ├── utils/                    # Funciones auxiliares puras (JS)
│   │   ├── calculosPersonaje.js
│   │   ├── imagen.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js

Tecnologías Utilizadas

Frontend: React + Vite

Estilos: CSS modular con variables globales y estética de pergamino (Cinzel / Crimson Text).

Control de versiones: Git & GitHub (flujo basado en ramas y Pull Requests).

Persistencia actual: localStorage (preparado para migrar a Supabase).

Instalación y Uso Local

Clona el repositorio:

git clone https://github.com/alan8723/ROL-WRD.git
cd ROL-WRD

Cambia a la rama de desarrollo en React (mientras la migración esté en curso):

git checkout feat/migracion-react

Instala las dependencias:

npm install

Inicia el servidor de desarrollo:

npm run dev

Hoja de Ruta (Roadmap)

En progreso (feat/migracion-react)

[x] Migración de Vanilla JS a React con Vite.

[x] Modularización de diccionarios en src/data/ y fórmulas en src/utils/.

[x] Extracción de lógica a custom hooks (usePersonaje, useToast).

[x] Utilidades de almacenamiento local y compresión de imágenes (storage.js, imagen.js).

[ ] Galería "Mis Personajes" (TarjetaPersonaje.jsx, MisPersonajes.jsx).

[ ] Selector de retrato con subida local y vista previa (RetratoSelector.jsx).

[ ] Soporte de los 3 modos operativos en la misma hoja:

crear: Edición completa para personajes nuevos.

editar: Rasgos, raza, clase, dote y puntos anteriores fijos; solo permite subir nivel y repartir puntos nuevos.

master: Solo lectura general; edición permitida únicamente para objetos/equipamiento, notas y subida de nivel por hito.

Próximas etapas

[ ] Diseño de la Sala de Juego (vista de jugador y panel de DM).

[ ] Integración de React Router (react-router-dom) para rutas en el navegador.

[ ] Conexión a Backend con Supabase (autenticación, base de datos PostgreSQL y Storage para retratos).

[ ] Sección de Lore, Bestiario y Campañas.

Flujo de Trabajo en Git

main: Versión base estable.

feat/migracion-react: Rama activa de desarrollo y refactorización en React.

Para trabajar entre distintos equipos: siempre ejecutar git pull origin feat/migracion-react al iniciar y git push al finalizar la sesión.

Licencia

Este proyecto se distribuye bajo los términos indicados en el archivo LICENSE.