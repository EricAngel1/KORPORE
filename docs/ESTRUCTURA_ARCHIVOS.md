# Estructura y jerarquía de archivos — KORPORE

Documentación de referencia sobre la organización de carpetas y ubicación de cada tipo de archivo dentro del proyecto **KORPORE** (aplicación móvil en Expo/React Native + API REST en Node.js/Express + PostgreSQL y SQLite).

---

## Jerarquía general del proyecto

```text
KORPORE/
├── App.js
├── index.js
├── app.json
├── package.json
├── .env.example
├── .env
├── README.md
│
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   ├── android-icon-foreground.png
│   ├── android-icon-background.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   ├── home/
│   │   ├── routines/
│   │   ├── workouts/
│   │   ├── nutrition/
│   │   ├── progress/
│   │   └── profile/
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   ├── nutrition/
│   │   └── workouts/
│   ├── navigation/
│   ├── theme/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   │   ├── api/
│   │   ├── storage/
│   │   └── sync/
│   ├── database/
│   │   └── repositories/
│   ├── utils/
│   └── constants/
│
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── .env
│   ├── src/
│   │   ├── server.js
│   │   ├── app.js
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── integrations/
│   │   └── utils/
│   └── tests/
│
├── sql/
│   ├── schema_v1.0.sql
│   └── ejecucion_postgresql16.txt
├── docs/
├── uml/
└── figma-links/
```

---

## Descripción de cada directorio

### Raíz del repositorio (configuración de la aplicación móvil)
- `index.js` y `App.js`: punto de entrada de Expo y montaje principal de la aplicación.
- `app.json` y `package.json`: configuración de Expo, dependencias y scripts del cliente móvil.
- `.env.example` / `.env`: plantilla y variables de entorno locales de la app (`EXPO_PUBLIC_API_URL`).

---

### `assets/` — Imágenes, íconos y fuentes
- **Raíz de `assets/`**: recursos base requeridos por `app.json` (`icon.png`, `splash-icon.png`, íconos adaptativos de Android y `favicon.png`).
- **`assets/images/`**: imágenes estáticas propias de la aplicación (logos, ilustraciones de estados vacíos y placeholders). Las imágenes de ejercicios y alimentos del catálogo externo se cargan por URL (`imagen_url`) y no se almacenan aquí.
- **`assets/icons/`**: íconos SVG o PNG propios que no formen parte de una librería de íconos.
- **`assets/fonts/`**: archivos tipográficos locales (familia **Inter**).

---

### `src/` — Interfaz, lógica móvil y almacenamiento local (Frontend)

- **`src/screens/`**: pantallas completas de la aplicación, agrupadas por módulo:
  - `auth/`: inicio de sesión, registro y recuperación de contraseña.
  - `home/`: pantalla de inicio y resumen diario.
  - `routines/`: listado, detalle y creación/edición de rutinas.
  - `workouts/`: registro de entrenamientos en curso, selector de ejercicios y temporizador de descanso.
  - `nutrition/`: diario de comidas, búsqueda/escaneo de alimentos, confirmación de porciones, registro manual y planes semanales.
  - `progress/`: historial por fecha, progreso por ejercicio y comparación contra metas.
  - `profile/`: datos físicos y configuración de metas.
- **`src/components/`**: componentes visuales reutilizables:
  - `ui/`: elementos base de interfaz (botones, campos de texto, tarjetas, modales, alertas y estados vacíos).
  - `forms/`: controles de formulario especializados (campos de contraseña, entradas de cantidad/porción).
  - `nutrition/`: componentes específicos de alimentación (resúmenes de macros, filas de alimento, tarjetas de plan).
  - `workouts/`: componentes específicos de entrenamiento (filas de series, peso/repeticiones, temporizador visual).
- **`src/navigation/`**: definición de stacks y barra inferior principal (*Inicio, Rutinas, Comidas, Perfil*).
- **`src/theme/`**: tokens de diseño centralizados (colores, tipografía y espaciados según la guía visual).
- **`src/context/`**: estado global compartido (sesión activa del usuario y estado de sincronización).
- **`src/hooks/`**: hooks reutilizables de React (sesión, estado de conectividad y temporizador de descanso).
- **`src/services/`**:
  - `api/`: cliente HTTP y módulos de consumo hacia los endpoints del backend (`/auth`, `/perfil`, `/metas`, `/ejercicios`, `/alimentos`, `/rutinas`, `/entrenamientos`, `/consumos`, `/planes-alimentacion`, `/historial`, `/sync`).
  - `storage/`: manejo seguro de tokens de sesión en el dispositivo.
  - `sync/`: servicio de sincronización offline/online (`cola_sincronizacion` y `estado_sincronizacion_local`).
- **`src/database/`**: inicialización, esquema y repositorios de la base de datos local SQLite (`korpore_local.db`) para operar sin conexión.
- **`src/utils/`**: funciones puras reutilizables (validaciones de formularios, cálculo nutricional por porción y manejo de fechas).
- **`src/constants/`**: constantes fijas del dominio (días de la semana, unidades de medida y estados).

---

### `backend/` — Servidor API REST (Node.js + Express)

Proyecto independiente con su propio `package.json` y `.env`, organizado por capas:

- **`backend/src/server.js` y `app.js`**: arranque del servidor, configuración de Express y registro de rutas.
- **`backend/src/config/`**: carga de variables de entorno y pool de conexiones a PostgreSQL.
- **`backend/src/middlewares/`**: autenticación de sesión, validación de peticiones y manejo centralizado de errores.
- **`backend/src/routes/`**: definición de endpoints REST agrupados por módulo (`auth`, `profile`, `catalog`, `routines`, `workouts`, `nutrition`, `history`, `sync`).
- **`backend/src/controllers/`**: recepción de peticiones HTTP y construcción de respuestas JSON.
- **`backend/src/services/`**: lógica de negocio, hashing de contraseñas (`bcrypt`), control de permisos por propietario y reglas de sincronización.
- **`backend/src/repositories/`**: consultas SQL parametrizadas contra las 17 tablas de PostgreSQL.
- **`backend/src/integrations/`**: clientes hacia servicios externos (API REST de **wger** y servicio de correo para recuperación de contraseña).
- **`backend/src/utils/`**: utilidades internas del servidor (tokens, validadores y manejo de errores).
- **`backend/tests/`**: pruebas unitarias y de integración de la API.

---

### Carpetas de soporte y documentación

- **`sql/`**: script del esquema PostgreSQL (`schema_v1.0.sql`), semillas y evidencias de ejecución.
- **`docs/`**: documentación técnica, funcional y arquitectónica del proyecto.
- **`uml/`**: diagramas de clases, componentes, despliegue y entidad-relación.
- **`figma-links/`**: enlaces al prototipo navegable y la guía de estilo.
