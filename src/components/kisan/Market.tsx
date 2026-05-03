import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type MandiRow = { commodity: string; market: string; state: string; modalPrice: number; minPrice: number; maxPrice: number };

const EMOJI: Record<string, string> = {
  Rice: "🌾", Paddy: "🌾", Wheat: "🌾", Cotton: "🪴", Soyabean: "🫘", Soybean: "🫘",
  Maize: "🌽", Groundnut: "🥜", Sugarcane: "🎋", Onion: "🧅", Potato: "🥔", Tomato: "🍅",
};
const emojiFor = (c: string) => EMOJI[c] ?? "🌱";

const FALLBACK: MandiRow[] = [
  { commodity: "Rice", market: "Karnal", state: "Haryana", modalPrice: 4250, minPrice: 4100, maxPrice: 4400 },
  { commodity: "Cotton", market: "Rajkot", state: "Gujarat", modalPrice: 6800, minPrice: 6500, maxPrice: 7100 },
  { commodity: "Soybean", market: "Indore", state: "Madhya Pradesh", modalPrice: 4600, minPrice: 4400, maxPrice: 4800 },
  { commodity: "Maize", market: "Davangere", state: "Karnataka", modalPrice: 2150, minPrice: 2050, maxPrice: 2250 },
  { commodity: "Groundnut", market: "Junagadh", state: "Gujarat", modalPrice: 5900, minPrice: 5700, maxPrice: 6100 },
  { commodity: "Onion", market: "Lasalgaon", state: "Maharashtra", modalPrice: 2400, minPrice: 2200, maxPrice: 2600 },
];

const QUERIES: { commodity: string; state: string }[] = [
  { commodity: "Wheat", state: "Punjab" },
  { commodity: "Paddy(Dhan)(Common)", state: "Punjab" },
  { commodity: "Cotton", state: "Gujarat" },
  { commodity: "Soyabean", state: "Madhya Pradesh" },
  { commodity: "Maize", state: "Karnataka" },
  { commodity: "Groundnut", state: "Gujarat" },
  { commodity: "Onion", state: "Maharashtra" },
  { commodity: "Potato", state: "Uttar Pradesh" },
];

export const Market = () => {
  const [rows, setRows] = useState<MandiRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let alive = true;
    Promise.all(
      QUERIES.map((q) =>
        supabase.functions
          .invoke("get-mandi-prices", { body: q })
          .then(({ data }) => ((data?.records ?? []) as MandiRow[])[0])
          .catch(() => undefined)
      )
    )
      .then((results) => {
        if (!alive) return;
        const valid = results.filter((r): r is MandiRow => !!r && !!r.commodity);
        if (valid.length > 0) {
          setRows(valid);
          setLive(true);
        } else {
          setRows(FALLBACK);
        }
      })
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  const display = rows.length ? rows : FALLBACK;

  return (
  <section id="market" className="bg-foreground text-background py-20 md:py-28">
    <div className="container">
      <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[hsl(38_92%_70%)] font-medium">Today&apos;s mandi</p>
          <h2 className="font-display text-4xl md:text-5xl mt-3 max-w-xl text-balance">Watch the market move, in real-time.</h2>
        </div>
        <div className="text-sm text-background/60">
          {loading ? "Loading…" : live ? "Live · AGMARKNET" : "Sample data"} · ₹/quintal
        </div>
      </div>

      <div className="rounded-3xl bg-background/5 ring-1 ring-background/10 overflow-hidden backdrop-blur-sm">
        {display.map((r, i) => {
          const spread = r.maxPrice - r.minPrice;
          const pct = r.modalPrice ? Math.round((spread / r.modalPrice) * 1000) / 10 : 0;
          const up = r.modalPrice >= (r.minPrice + r.maxPrice) / 2;
          return (
            <div
              key={`${r.commodity}-${i}`}
              className={`grid grid-cols-[auto_1fr_auto_auto] items-center gap-5 px-6 py-5 ${i !== display.length - 1 ? "border-b border-background/10" : ""} hover:bg-background/5 transition-colors`}
            >
              <div className="text-3xl w-10">{emojiFor(r.commodity)}</div>
              <div>
                <div className="font-display text-xl">{r.commodity}</div>
                <div className="text-xs text-background/50">{r.market}{r.state ? `, ${r.state}` : ""}</div>
              </div>
              <div className="font-display text-2xl tabular-nums">₹{r.modalPrice.toLocaleString("en-IN")}</div>
              <div className={`inline-flex items-center gap-1 text-sm tabular-nums ${up ? "text-[hsl(142_60%_70%)]" : "text-[hsl(22_78%_70%)]"}`}>
                {up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                ±{pct}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
};