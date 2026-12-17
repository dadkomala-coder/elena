import { createFileRoute } from "@tanstack/react-router";

import { hopesSchema, type ForecastResult } from "@/lib/forecast";
import { createForecast } from "@/lib/forecast.server";

// Called from the copy of the site hosted outside Lovable, so any origin may ask.
// It returns nothing private: only a forecast written from the text it was sent.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

const reply = (body: ForecastResult, status = 200) =>
  Response.json(body, { status, headers: CORS });

export const Route = createFileRoute("/api/public/forecast")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      POST: async ({ request }) => {
        const parsed = hopesSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
          return reply({ forecast: null, error: "Write a few words about your hopes first." }, 400);
        }
        try {
          return reply(await createForecast(parsed.data.hopes));
        } catch (error) {
          console.error("forecast failed", error);
          return reply(
            { forecast: null, error: "The forecast office is closed for a moment. Please try again in a little while." },
            500,
          );
        }
      },
    },
  },
});
