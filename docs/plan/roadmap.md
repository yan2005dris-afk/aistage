# Roadmap — AIStage

## Fase 0 — Planificación e Inicialización (Actual)
- [x] Definir arquitectura híbrida (MediaPipe en cliente + Bun/Hono en servidor + R3F en 3D).
- [x] Inicializar monorepo (`apps/server`, `apps/web`, `packages/shared`).
- [x] Documentar contratos base y Dockerfile con soporte LibreOffice + Poppler.

## Fase 1 — MVP (PDF + Gestos + Escena 3D Minimalista)
- [ ] Implementar servidor Hono en Bun con salas WebSocket (`pub/sub`) y subida de PDF.
- [ ] Conversión de PDF a imágenes WebP/PNG en backend (`pdftoppm`).
- [ ] Escena 3D minimalista en `apps/web` (plano de diapositiva con textura, iluminación suave, interpolación `damp`).
- [ ] Controlador de cámara con `@mediapipe/tasks-vision` + One Euro Filter:
  - *Pinch* (pulgar + índice): mover/arrastrar diapositiva.
  - Dos manos: zoom/escala.
  - *Swipe*: siguiente / anterior diapositiva.
  - Señalar: puntero láser sobre la diapositiva.

## Fase 2 — Multi-formato (PPTX + HTML) y UX de Sala
- [ ] Conversión de `.pptx` vía `LibreOffice --headless` → PDF → imágenes.
- [ ] Soporte para diapositivas HTML renderizadas en el plano 3D (`<Html transform>` con aislamiento/sandbox).
- [ ] Generación de código QR para vincular el celular como cámara/controlador a la sala.
- [ ] Controles de respaldo (teclado/mouse) para cuando no haya cámara disponible.

## Fase 3 — WebXR (VR/AR)
- [ ] Integrar `@react-three/xr` en `apps/web`.
- [ ] Mapear hand-tracking nativo de gafas VR/AR a los mismos eventos semánticos de `packages/shared`.
- [ ] Modo passthrough AR para proyectar la diapositiva en el espacio físico.
