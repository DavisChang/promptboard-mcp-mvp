import { v4 as uuidv4 } from "uuid";
import {
  DesignMatchPairsInput,
  MatchPairsActivity,
  MatchPair,
  MatchItem,
  MatchPairsLayout,
  TrackingMeta,
} from "./types";

/**
 * Generate a simple MatchPairsActivity from a teacher-friendly input.
 *
 * In the real product, you can:
 * - Let LLM parse natural language into DesignMatchPairsInput
 * - Or let UI help teacher build this structure directly
 */
export function designMatchPairsActivity(
  input: DesignMatchPairsInput
): MatchPairsActivity {
  if (!input.pairs || input.pairs.length === 0) {
    throw new Error("At least one pair is required.");
  }

  const activityId = `act_${uuidv4().slice(0, 8)}`;
  const locale = input.locale ?? "zh-TW";

  const pairs: MatchPair[] = input.pairs.map((p, index) => {
    const pairIndex = index + 1;

    const left: MatchItem = {
      itemId: `L${pairIndex}`,
      text: p.left,
    };

    const right: MatchItem = {
      itemId: `R${pairIndex}`,
      text: p.right,
    };

    return {
      pairId: `pair_${pairIndex}`,
      score: 1,
      left,
      right,
    };
  });

  const rows = pairs.length;
  const layout: MatchPairsLayout = {
    columns: 2,
    rows,
    leftColumnX: 100,
    rightColumnX: 500,
    rowStartY: 100,
    rowGap: 100,
  };

  const tracking: TrackingMeta = {
    activityKey: buildActivityKey(input),
    version: 1,
    eventPrefix: `${activityId}_match_`,
  };

  const activity: MatchPairsActivity = {
    activityId,
    type: "match_pairs",
    locale,
    grade: input.grade,
    subject: input.subject,
    topic: input.topic,
    instructions:
      input.instructions ??
      "請將左邊的項目，連線到右邊對應的項目。",
    pairs,
    layout,
    tracking,
  };

  return activity;
}

function buildActivityKey(input: DesignMatchPairsInput): string {
  const grade = input.grade ?? "Gx";
  const subject = input.subject ?? "subject";
  const topic = input.topic ?? "topic";
  return `${subject.toLowerCase()}_${grade}_${topic}_match_pairs`;
}
