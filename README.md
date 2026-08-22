# NuwelTash

Plataforma de gestión del aprendizaje para estudiantes.

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4  
**Arquitectura front:** Feature-Sliced Design (`src/`)  
**API:** Express + TypeScript (`server/`) — persistencia JSON local

Asistente: **Lyra** · Núcleo premium previsto: **Xyron**

---

## Arranque rápido

### 1. Dependencias

```bash
# Front (raíz del proyecto)
npm install

# API
cd server
npm install
cd ..
```

### 2. Base de datos demo (opcional)

```bash
cd server
npm run seed
# Usuario: demo@nuweltash.app
# Clave:   demo123
cd ..
```

### 3. Dos terminales

```bash
# Terminal A — API (puerto 3001)
cd server
npm run start

# Terminal B — Front
npm run dev
```

Abre la URL que muestre Vite (p. ej. `http://localhost:5173` o el puerto configurado).

---

## Qué incluye

| Área | Descripción |
|------|-------------|
| Landing | Página pública de producto |
| Auth | Registro / login vía API |
| Dashboard | Resumen de tareas y materias |
| Materias | CRUD + progreso + fecha de examen |
| Tareas | CRUD + estados |
| Calendario | Fechas de tareas y exámenes |
| Recursos | Enlaces y materiales |
| Lyra | Chat con contexto académico (sin LLM aún) |
| Perfil | Datos de cuenta y cierre de sesión |

---

## Estructura

```
src/          Frontend FSD
server/       API REST
docs/         Documentación de producto
public/       Assets estáticos
```

Detalle: [ESTRUCTURA-FSD.md](./ESTRUCTURA-FSD.md)

---

## Git / GitHub

No subas `node_modules`, `server/data` ni `.env`.  
El `.gitignore` del repo ya los excluye.

Tras clonar o copiar desde Drive:

```bash
npm install
cd server && npm install && cd ..
```

---

## Variables (opcional)

Copia `.env.example` si necesitas apuntar la API a otra URL.

---

## Estado del proyecto

Fase temprana: producto usable en local con API JSON.  
Pendiente: base de datos en la nube, LLM real para Lyra, Xyron de pago, notificaciones.
