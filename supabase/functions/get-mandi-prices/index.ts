import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

const RAPIDAPI_HOST = "india-agriculture-mandi-prices-live-historical.p.rapidapi.com";

// Simple in-memory cache to mitigate RapidAPI rate limits (per-instance)
const CACHE = new Map<string, { at: number; records: unknown[] }>();
const TTL_MS = 10 * 60 * 1000; // 10 minutes

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = await req.json().catch(() => ({}));
    const {
      state = "Punjab",
      commodity = "Wheat",
      start_date,
      end_date,
      limit = 30,
      path,
    } = body as Record<string, string | number | undefined>;
    const apiKey = Deno.env.get("RAPIDAPI_MANDI_KEY");
    if (!apiKey) throw new Error("RAPIDAPI_MANDI_KEY not configured");

    // Default to historical prices (last 14 days). Use `path: "/metadata/commodities"` to fetch metadata.
    const endpoint = (path as string) || "/prices/historical";
    const today = new Date();
    const past = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000);
    const fmt = (d: Date) => d.toISOString().slice(0, 10);
    const params = new URLSearchParams();
    if (endpoint === "/prices/historical") {
      params.append("commodity", String(commodity));
      params.append("state", String(state));
      params.append("start_date", String(start_date ?? fmt(past)));
      params.append("end_date", String(end_date ?? fmt(today)));
      params.append("limit", String(limit));
    } else {
      if (state) params.append("state", String(state));
      if (commodity) params.append("commodity", String(commodity));
    }
    const qs = params.toString();
    const url = `https://${RAPIDAPI_HOST}${endpoint}${qs ? `?${qs}` : ""}`;

    const cacheKey = url;
    const cached = CACHE.get(cacheKey);
    if (cached && Date.now() - cached.at < TTL_MS) {
      return new Response(JSON.stringify({ records: cached.records, cached: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const r = await fetch(url, {
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": RAPIDAPI_HOST,
      },
    });
    const text = await r.text();
    let data: unknown;
    try { data = JSON.parse(text); } catch { data = text; }
    if (!r.ok) {
      console.error(`RapidAPI failed [${r.status}]: ${text.slice(0, 200)}`);
      // Return 200 with empty records + fallback flag so frontend handles gracefully
      return new Response(
        JSON.stringify({ error: `upstream_${r.status}`, fallback: true, records: [] }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const d = data as { records?: unknown; data?: unknown };
    const rawList: Array<Record<string, unknown>> = Array.isArray(data)
      ? (data as Array<Record<string, unknown>>)
      : Array.isArray(d.data)
        ? (d.data as Array<Record<string, unknown>>)
        : Array.isArray(d.records)
          ? (d.records as Array<Record<string, unknown>>)
          : [];

    const records = rawList.map((rec) => ({
      commodity: rec.commodity ?? rec.Commodity ?? rec.name,
      market: rec.market ?? rec.Market,
      state: rec.state ?? rec.State,
      district: rec.district ?? rec.District,
      variety: rec.variety ?? rec.Variety,
      modalPrice: Number(rec.modal_price ?? rec.modalPrice ?? rec.Modal_Price) || 0,
      minPrice: Number(rec.min_price ?? rec.minPrice ?? rec.Min_Price) || 0,
      maxPrice: Number(rec.max_price ?? rec.maxPrice ?? rec.Max_Price) || 0,
      arrivalDate: rec.arrival_date ?? rec.arrivalDate ?? rec.Arrival_Date,
    }));

    CACHE.set(cacheKey, { at: Date.now(), records });
    return new Response(JSON.stringify({ records }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("get-mandi-prices error:", err);
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg, fallback: true, records: [] }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});