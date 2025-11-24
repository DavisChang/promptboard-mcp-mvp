import express from "express";
import { designMatchPairsActivity } from "./designer";
import { renderMatchPairsToScene } from "./renderer";
import { DesignMatchPairsInput, MatchPairsActivity } from "./types";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Promptboard Match Pairs MVP is running.");
});

/**
 * POST /api/design-match-pairs
 *
 * Input: DesignMatchPairsInput
 * Output: MatchPairsActivity
 */
app.post("/api/design-match-pairs", (req, res) => {
  try {
    const input = req.body as DesignMatchPairsInput;
    const activity = designMatchPairsActivity(input);
    res.json(activity);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ error: err.message ?? "Invalid input" });
  }
});

/**
 * POST /api/render-excalidraw
 *
 * Input: MatchPairsActivity
 * Output: ExcalidrawScene
 */
app.post("/api/render-excalidraw", (req, res) => {
  try {
    const activity = req.body as MatchPairsActivity;
    const scene = renderMatchPairsToScene(activity);
    res.json(scene);
  } catch (err: any) {
    console.error(err);
    res.status(400).json({ error: err.message ?? "Invalid activity" });
  }
});

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
