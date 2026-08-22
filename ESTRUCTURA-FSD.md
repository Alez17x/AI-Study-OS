# NuwelTash — estructura del proyecto (FSD)

Única fuente de código front: `src/` (Feature-Sliced Design).

## Árbol del repositorio

```
NuwelTash/
├── src/                          # Frontend (FSD)
│   ├── app/                      # Inicialización de la app
│   │   ├── App.tsx
│   │   └── styles/index.css
│   ├── pages/landing/
│   ├── widgets/                  # navbar, hero, about, features, pricing, footer
│   ├── features/mobile-menu/
│   ├── entities/                 # feature, plan, stat
│   ├── shared/                   # ui, config, lib
│   ├── main.tsx
│   └── vite-env.d.ts
├── public/
├── docs/
├── index.html
├── package.json
├── vite.config.ts                # alias @ → ./src
└── ESTRUCTURA-FSD.md
```

## Capas FSD

```
app → pages → widgets → features → entities → shared
```

## Eliminado en la unificación

- `client/` — front duplicado
- `server/` — stubs vacíos
- Archivos legacy en `src/` (App.tsx raíz, App.css, index.css, *.legacy.*)
- `dist/` — se regenera con `npm run build`
