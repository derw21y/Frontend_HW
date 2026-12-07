import { z } from "zod";
import { createInitialState } from "./game.js";

const STORAGE_KEY = "cities-game-save-v1";

const StateSchema = z.object({
  history: z.array(z.string()),
  currentLetter: z.string(),
  initialLetter: z.string(),
  burnsLeft: z.number(),
  mistakes: z.number(),
  maxMistakes: z.number(),
  status: z.enum(["playing", "win", "lose"]),
});

export function saveState(state) {
  try {
    const validData = StateSchema.parse(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(validData));
  } catch {
    return;
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();

    const parsed = JSON.parse(raw);
    const result = StateSchema.safeParse(parsed);

    if (result.success) {
      return result.data;
    }
    return createInitialState();
  } catch {
    return createInitialState();
  }
}
