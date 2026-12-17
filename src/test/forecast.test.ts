import { describe, expect, it } from "vitest";

import { HOPES_MAX, hopesSchema } from "@/lib/forecast";
import { LOVABLE_FORECAST_URL, forecastEndpoint } from "@/lib/forecast-endpoint";

describe("hopes input", () => {
  it("rejects empty hopes and hopes longer than the limit", () => {
    expect(hopesSchema.safeParse({ hopes: "   " }).success).toBe(false);
    expect(hopesSchema.safeParse({ hopes: "a".repeat(HOPES_MAX + 1) }).success).toBe(false);
    expect(hopesSchema.safeParse({ hopes: " read more books " }).data?.hopes).toBe("read more books");
  });
});

describe("forecast endpoint", () => {
  it("asks the Lovable-hosted site when the page runs on another host", () => {
    expect(forecastEndpoint("elena.pages.dev")).toBe(LOVABLE_FORECAST_URL);
    expect(forecastEndpoint("notlovable.app")).toBe(LOVABLE_FORECAST_URL);
    expect(forecastEndpoint("elena-seventeen-surprise.lovable.app")).toBe("/api/public/forecast");
    expect(forecastEndpoint("localhost")).toBe("/api/public/forecast");
  });
});
