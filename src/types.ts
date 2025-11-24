export type ActivityType = "match_pairs";

export interface MatchPairsActivity {
  activityId: string;
  type: ActivityType;
  locale: string;
  grade?: string;
  subject?: string;
  topic?: string;
  instructions: string;

  pairs: MatchPair[];
  layout: MatchPairsLayout;
  tracking: TrackingMeta;
}

export interface MatchPair {
  pairId: string;
  score: number;
  left: MatchItem;
  right: MatchItem;
}

export interface MatchItem {
  itemId: string;
  text?: string;
  imageUrl?: string;
  audioUrl?: string;
  style?: {
    emphasis?: "normal" | "highlight";
  };
}

export interface MatchPairsLayout {
  columns: 2 | 3 | 4;
  rows: number;
  leftColumnX: number;
  rightColumnX: number;
  rowStartY: number;
  rowGap: number;
}

export interface TrackingMeta {
  activityKey: string;
  version: number;
  eventPrefix: string;
}

export interface DesignMatchPairsInput {
  grade?: string;
  subject?: string;
  topic?: string;
  locale?: string;
  instructions?: string;
  pairs: Array<{ left: string; right: string }>;
}

/**
 * Simplified Excalidraw types for this MVP.
 * This is NOT the full Excalidraw schema, just enough for testing.
 */

export type ExcalidrawElementType = "rectangle" | "text" | "ellipse" | "diamond" | "line" | "arrow" | "freedraw" | "image";

export interface CsInteractiveMeta {
  activityId: string;
  activityType: ActivityType;
  itemId?: string;
  pairId?: string;
  role?: "left" | "right";
  eventKey?: string;
}

export interface ExcalidrawElement {
  id: string;
  type: ExcalidrawElementType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  angle?: number;
  strokeColor?: string;
  backgroundColor?: string;
  fillStyle?: "solid" | "hachure" | "cross-hatch";
  strokeWidth?: number;
  strokeStyle?: "solid" | "dashed" | "dotted";
  roughness?: number;
  opacity?: number;
  groupIds?: string[];
  frameId?: string | null;
  roundness?: { type: number } | null;
  seed?: number;
  version?: number;
  versionNonce?: number;
  isDeleted?: boolean;
  boundElements?: Array<{ id: string; type: string }> | null;
  updated?: number;
  link?: string | null;
  locked?: boolean;
  // Text-specific properties
  text?: string;
  fontSize?: number;
  fontFamily?: number;
  textAlign?: "left" | "center" | "right";
  verticalAlign?: "top" | "middle" | "bottom";
  baseline?: number;
  containerId?: string | null;
  originalText?: string;
  lineHeight?: number;
  // Custom data
  customData?: {
    csInteractive?: CsInteractiveMeta;
    [key: string]: unknown;
  };
}

export interface ExcalidrawScene {
  type: "excalidraw";
  version: number;
  source: string;
  elements: ExcalidrawElement[];
}
