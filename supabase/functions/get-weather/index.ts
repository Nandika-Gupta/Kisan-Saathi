import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { location } = await req.json();
    if (!location || typeof location !== "string" || location.length > 200) {
      return new Response(JSON.stringify({ error: "Invalid location" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("OPENWEATHER_API_KEY");
    if (!apiKey) throw new Error("OPENWEATHER_API_KEY not configured");

    // Geocode
    const geoRes = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)},IN&limit=1&appid=${apiKey}`,
    );
    const geo = await geoRes.json();
    if (!Array.isArray(geo) || geo.length === 0) {
      return new Response(JSON.stringify({ error: "Location not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { lat, lon, name, state } = geo[0];

    const wRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
    );
    const w = await wRes.json();
    if (!wRes.ok) throw new Error(`Weather API failed: ${JSON.stringify(w)}`);

    const result = {
      place: { name, state, lat, lon },
      temp: Math.round(w.main?.temp ?? 0),
      humidity: w.main?.humidity ?? 0,
      condition: w.weather?.[0]?.description ?? "Unknown",
      windKmh: Math.round((w.wind?.speed ?? 0) * 3.6),
      rainfall: Math.round((w.rain?.["1h"] ?? w.rain?.["3h"] ?? 0) * 10) / 10,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("get-weather error:", err);
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});