# AIStage

Entorno virtual 3D minimalista para presentar y manipular diapositivas (**PDF, PPTX y HTML**) mediante gestos de cámara en tiempo real, con arquitectura preparada para **WebXR (VR/AR)**.

## Stack
- **Frontend / 3D**: Vite + React + TypeScript + React Three Fiber (`@react-three/fiber`, `@react-three/drei`) + Three.js
- **Gestos**: `@mediapipe/tasks-vision` (WebGPU/WebGL en cliente) + One Euro Filter
- **Backend**: Bun + Hono (REST + WebSockets nativos con `pub/sub` por sala)
- **Conversión de slides**: LibreOffice + Poppler (en contenedor Docker)

## Estructura
- `docs/plan/` — Plan de arquitectura (`architecture.md`) y fases (`roadmap.md`)
- `packages/shared/` — Tipos y contratos compartidos
- `apps/server/` — Servidor Bun + Hono
- `apps/web/` — Aplicación web (controlador de cámara + escenario 3D)
- `docker/` — Dockerfile del servidor con herramientas de conversión

## Requisitos locales
- [Bun](https://bun.sh/) (`curl -fsSL https://bun.sh/install | bash`)
- Docker (opcional, recomendado para conversión de PDF/PPTX)

```bash
cp .env.example .env
bun install
```
