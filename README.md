# Into The Mission

PWA de productividad gamificada con estética inspirada en GTA San Andreas.

## Stack

- React 18 + Vite
- vite-plugin-pwa (manifest + service worker autogenerados)
- Persistencia en localStorage (sin backend)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para servir.

## Despliegue en Vercel

### Opción A — desde la CLI

```bash
npm install -g vercel
vercel
```

Vercel detecta Vite automáticamente. Confirma los valores por defecto:
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

### Opción B — desde GitHub

1. Sube este proyecto a un repositorio de GitHub
2. Entra en https://vercel.com/new
3. Importa el repo
4. Deja todos los ajustes por defecto y dale a Deploy

## Estructura

```
into-the-mission/
├── public/
│   ├── icon-192.png        ← Icono PWA 192×192
│   ├── icon-512.png        ← Icono PWA 512×512
│   └── favicon.ico
├── src/
│   ├── App.jsx             ← Toda la app
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Features

- 4 tabs: Missions, Progress, Stats, Log
- Lista de tareas persistente con tiempo, dificultad y categoría
- 10 rangos de Respect (Street Trash → Engineer)
- Sistema de racha con multiplicador ×1.5 a partir de 3 misiones seguidas
- Wanted Level de 6 estrellas (sube al postponer)
- Localizaciones editables y añadibles (The Crib, The Hood, The Turf, Around por defecto)
- Categorías editables y añadibles
- Sonidos sintetizados con Web Audio API
- Instalable como PWA en móvil y escritorio
- Funciona offline tras la primera carga
