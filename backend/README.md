# Landing Contadores - Backend

Backend API para el proyecto Landing Page para Contadores.

## Tecnologías

- **Node.js** con TypeScript
- **Express** como framework web
- **Supabase** para base de datos y autenticación
- **Zod** para validación de schemas

## Instalación

```bash
# Instalar dependencias
npm install

# Copiar archivo de configuración
cp .env.example .env
# Editar .env con tus credenciales

# Iniciar en modo desarrollo
npm run dev

# Build para producción
npm run build
npm run start:prod
```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo con hot-reload |
| `npm start` | Inicia el servidor (desarrollo) |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm run start:prod` | Inicia el servidor compilado (producción) |

## Estructura del Proyecto

```
├── index.ts              # Punto de entrada principal
├── buildEndpoints.ts     # Endpoints para generación de builds
├── list_templates.ts     # Listado de templates disponibles
├── seed_templates.ts     # Seeds de templates para la DB
├── middleware/
│   └── auth.ts          # Middleware de autenticación
├── validations/
│   └── schemas.ts       # Schemas de validación Zod
└── renderer/
    ├── index.ts         # Renderizador de templates
    └── templates/       # Templates React estáticos
```

## Variables de Entorno

Ver `.env.example` para la lista completa de variables requeridas.

## Git Flow

Este proyecto sigue Git Flow:
- `main` - Producción estable
- `develop` - Desarrollo activo
- `feature/*` - Nuevas funcionalidades

Nunca trabajes directamente en `main` o `develop`.
