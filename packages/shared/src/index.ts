export type SlideKind = "image" | "html";

export interface SlideItem {
  index: number;
  kind: SlideKind;
  url: string;
  width?: number;
  height?: number;
}

export interface DeckManifest {
  deckId: string;
  roomCode: string;
  sourceFormat: "pdf" | "pptx" | "html";
  slides: SlideItem[];
  createdAt: string;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface StageTransform {
  position: Vec3;
  rotation: Vec3;
  scale: number;
}

export interface PointerState {
  x: number;
  y: number;
  visible: boolean;
}

export type StageEvent =
  | { type: "deck:loaded"; payload: DeckManifest }
  | { type: "slide:change"; payload: { index: number } }
  | { type: "stage:transform"; payload: StageTransform }
  | { type: "pointer:move"; payload: PointerState }
  | { type: "room:state"; payload: { roomCode: string; slideIndex: number; transform: StageTransform } };
