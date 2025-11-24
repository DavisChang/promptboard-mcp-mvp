import {
  MatchPairsActivity,
  ExcalidrawScene,
  ExcalidrawElement,
  CsInteractiveMeta,
} from "./types";

/**
 * Render a MatchPairsActivity into a simplified Excalidraw scene.
 *
 * NOTE:
 * - This is a very naive layout algorithm for demo/testing.
 * - In a real product, you may want to:
 *   - Support dynamic sizing
 *   - Handle long text wrapping
 *   - Use Excalidraw's real schema
 */

// Helper to generate random seed for Excalidraw roughness
function randomSeed(): number {
  return Math.floor(Math.random() * 2 ** 31);
}

// Helper to generate version nonce
function randomVersionNonce(): number {
  return Math.floor(Math.random() * 2 ** 31);
}

export function renderMatchPairsToScene(
  activity: MatchPairsActivity
): ExcalidrawScene {
  const elements: ExcalidrawElement[] = [];

  const {
    layout: { rows, leftColumnX, rightColumnX, rowStartY, rowGap },
    activityId,
    type,
    pairs,
    tracking,
  } = activity;

  const boxWidth = 200;
  const boxHeight = 60;

  for (let i = 0; i < rows; i++) {
    const pair = pairs[i];
    const rowY = rowStartY + i * rowGap;

    // Left rectangle
    const leftRectId = `rect_${pair.left.itemId}`;
    const leftTextId = `text_${pair.left.itemId}`;

    const leftMeta: CsInteractiveMeta = {
      activityId,
      activityType: type,
      itemId: pair.left.itemId,
      pairId: pair.pairId,
      role: "left",
      eventKey: `${tracking.eventPrefix}${pair.pairId}`,
    };

    elements.push({
      id: leftRectId,
      type: "rectangle",
      x: leftColumnX,
      y: rowY,
      width: boxWidth,
      height: boxHeight,
      angle: 0,
      strokeColor: "#1e1e1e",
      backgroundColor: "transparent",
      fillStyle: "solid",
      strokeWidth: 2,
      strokeStyle: "solid",
      roughness: 1,
      opacity: 100,
      groupIds: [],
      frameId: null,
      roundness: { type: 3 },
      seed: randomSeed(),
      version: 1,
      versionNonce: randomVersionNonce(),
      isDeleted: false,
      boundElements: pair.left.text ? [{ id: leftTextId, type: "text" }] : null,
      updated: Date.now(),
      link: null,
      locked: false,
      customData: {
        csInteractive: leftMeta,
      },
    });

    if (pair.left.text) {
      elements.push({
        id: leftTextId,
        type: "text",
        x: leftColumnX + 10,
        y: rowY + 20,
        width: boxWidth - 20,
        height: 25,
        angle: 0,
        strokeColor: "#1e1e1e",
        backgroundColor: "transparent",
        fillStyle: "solid",
        strokeWidth: 2,
        strokeStyle: "solid",
        roughness: 0,
        opacity: 100,
        groupIds: [],
        frameId: null,
        roundness: null,
        seed: randomSeed(),
        version: 1,
        versionNonce: randomVersionNonce(),
        isDeleted: false,
        boundElements: null,
        updated: Date.now(),
        link: null,
        locked: false,
        text: pair.left.text,
        fontSize: 20,
        fontFamily: 1,
        textAlign: "left",
        verticalAlign: "top",
        baseline: 18,
        containerId: leftRectId,
        originalText: pair.left.text,
        lineHeight: 1.25,
      });
    }

    // Right rectangle
    const rightRectId = `rect_${pair.right.itemId}`;
    const rightTextId = `text_${pair.right.itemId}`;

    const rightMeta: CsInteractiveMeta = {
      activityId,
      activityType: type,
      itemId: pair.right.itemId,
      pairId: pair.pairId,
      role: "right",
      eventKey: `${tracking.eventPrefix}${pair.pairId}`,
    };

    elements.push({
      id: rightRectId,
      type: "rectangle",
      x: rightColumnX,
      y: rowY,
      width: boxWidth,
      height: boxHeight,
      angle: 0,
      strokeColor: "#1e1e1e",
      backgroundColor: "transparent",
      fillStyle: "solid",
      strokeWidth: 2,
      strokeStyle: "solid",
      roughness: 1,
      opacity: 100,
      groupIds: [],
      frameId: null,
      roundness: { type: 3 },
      seed: randomSeed(),
      version: 1,
      versionNonce: randomVersionNonce(),
      isDeleted: false,
      boundElements: pair.right.text ? [{ id: rightTextId, type: "text" }] : null,
      updated: Date.now(),
      link: null,
      locked: false,
      customData: {
        csInteractive: rightMeta,
      },
    });

    if (pair.right.text) {
      elements.push({
        id: rightTextId,
        type: "text",
        x: rightColumnX + 10,
        y: rowY + 20,
        width: boxWidth - 20,
        height: 25,
        angle: 0,
        strokeColor: "#1e1e1e",
        backgroundColor: "transparent",
        fillStyle: "solid",
        strokeWidth: 2,
        strokeStyle: "solid",
        roughness: 0,
        opacity: 100,
        groupIds: [],
        frameId: null,
        roundness: null,
        seed: randomSeed(),
        version: 1,
        versionNonce: randomVersionNonce(),
        isDeleted: false,
        boundElements: null,
        updated: Date.now(),
        link: null,
        locked: false,
        text: pair.right.text,
        fontSize: 20,
        fontFamily: 1,
        textAlign: "left",
        verticalAlign: "top",
        baseline: 18,
        containerId: rightRectId,
        originalText: pair.right.text,
        lineHeight: 1.25,
      });
    }
  }

  const scene: ExcalidrawScene = {
    type: "excalidraw",
    version: 1,
    source: "promptboard-mvp",
    elements,
  };

  return scene;
}
