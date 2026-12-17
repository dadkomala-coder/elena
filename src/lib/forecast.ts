import { z } from "zod";

export const HOPES_MIN = 3;
export const HOPES_MAX = 600;

export const hopesSchema = z.object({
  hopes: z.string().trim().min(HOPES_MIN).max(HOPES_MAX),
});

export type ForecastResult = { forecast: string; error: null } | { forecast: null; error: string };
