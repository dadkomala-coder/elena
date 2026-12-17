// The forecast is written by Lovable's AI, which only runs on the Lovable-hosted copy of the
// site. Copies hosted elsewhere ask that copy for the forecast instead of their own server.
export const LOVABLE_FORECAST_URL =
  "https://elena-seventeen-surprise.lovable.app/api/public/forecast";

const LOVABLE_HOSTS = /(^|\.)(lovable\.app|lovable\.dev|lovableproject\.com)$/;

export function forecastEndpoint(hostname: string): string {
  const onLovable =
    hostname === "localhost" || hostname === "127.0.0.1" || LOVABLE_HOSTS.test(hostname);
  return onLovable ? "/api/public/forecast" : LOVABLE_FORECAST_URL;
}
