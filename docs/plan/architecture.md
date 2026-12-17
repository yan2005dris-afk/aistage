# Arquitectura — AIStage

## 1. Visión General
**AIStage** es un entorno virtual 3D minimalista en el navegador para presentar y manipular diapositivas (**PDF, PPTX y HTML**) mediante **gestos de mano capturados por cámara**, con sincronización en tiempo real entre dispositivos y preparado para evolucionar hacia **WebXR (VR/AR)**.

## 2. Decisiones Arquitectónicas

| Área | Decisión | Motivo |
| :--- | :--- | :--- |
| **Visión por computadora** | Cliente (`@mediapipe/tasks-vision` con WebGPU/WebGL + One Euro Filter) | Latencia mínima (~5–15 ms), cero costo de GPU en servidor, privacidad del video y bajo ancho de banda. |
| **Entorno Virtual 3D** | React Three Fiber (R3F) + `@react-three/drei` sobre Three.js | Equilibrio ideal entre UI web (subida de archivos, salas, QR) y escena 3D fluida; transición directa a `@react-three/xr`. |
| **Servidor** | Bun + Hono | Arranque rápido, TypeScript nativo, Hono RPC tipado y WebSockets nativos con `pub/sub` por sala (`ws.subscribe`). |
| **Pipeline de Diapositivas** | PDF (`poppler`), PPTX (`LibreOffice --headless` → PDF → imágenes), HTML (`<Html transform>` sanitizado) | Texturas optimizadas para 60+ FPS en 3D para PDF/PPTX y soporte nativo interactivo para HTML. |
| **Contratos compartidos** | `packages/shared` | Un solo origen de verdad para eventos WebSocket, manifiestos de decks y transformaciones 3D. |

## 3. Flujo de Datos

```mermaid
flowchart LR
    Cam["Dispositivo Cámara (/controller)<br/>MediaPipe + One Euro Filter"] -- "WS: gestos/coords (30-60Hz)" --> Server["Servidor (Bun + Hono)<br/>Salas pub/sub + Conversor PDF/PPTX"]
    Server -- "WS: broadcast estado sala" --> Stage["Escenario 3D (/stage)<br/>React Three Fiber + Three.js"]
    User["Presentador"] -- "REST: subir PDF/PPTX/HTML" --> Server
    Server -- "HTTP: texturas WebP/PNG o HTML" --> Stage
```

## 4. Contratos Base (`packages/shared`)

### Endpoints REST (Hono)
- `GET /health` — verificación de estado del servidor.
- `POST /api/rooms` — crea una sala y devuelve `{ roomCode }`.
- `POST /api/rooms/:code/deck` — recibe un archivo (`.pdf`, `.pptx`, `.html`), lo procesa y devuelve `DeckManifest`.
- `GET /api/rooms/:code/assets/:asset` — sirve las texturas o recursos de la sala.

### Eventos WebSocket (`/ws/:roomCode`)
- `deck:loaded` — notifica a la sala que hay una nueva presentación disponible.
- `slide:change` — cambia el índice de la diapositiva activa.
- `stage:transform` — actualiza `position`, `rotation` y `scale` de la diapositiva en el espacio 3D.
- `pointer:move` — mueve el puntero láser virtual `(x, y, visible)` sobre la diapositiva.
- `room:state` — sincroniza el estado inicial al conectarse un nuevo cliente.

## 5. Preparación para WebXR (Fase Futura)
- La diapositiva 3D y su estado de transformación se mantienen desacoplados de la cámara de escritorio.
- Los gestos se traducen a comandos semánticos (`grab`, `scale`, `swipe`, `point`), de modo que en Fase 3 puedan recibir entradas tanto de MediaPipe (webcam) como de hand-tracking nativo de WebXR (`@react-three/xr`).
