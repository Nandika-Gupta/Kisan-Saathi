import type { Recommendation } from "@/lib/recommend";
import { TrendingUp, TrendingDown, Minus, Droplets, Thermometer, Wind, ShieldCheck, ShieldAlert, Shield } from "lucide-react";

const trendIcon = (t: Recommendation["trend"]) =>
  t === "Up" ? <TrendingUp className="w-4 h-4" /> : t === "Down" ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />;

const riskMeta = (r: Recommendation["risk"]) => {
  if (r === "Low") return { Icon: ShieldCheck, label: "Low risk", cls: "bg-primary/10 text-primary" };
  if (r === "High") return { Icon: ShieldAlert, label: "High risk", cls: "bg-destructive/10 text-destructive" };
  return { Icon: Shield, label: "Medium risk", cls: "bg-warning/15 text-warning-foreground" };
};

export const ResultPanel = ({ data, location }: { data: Recommendation; location: string }) => {
  const r = riskMeta(data.risk);
  const RIcon = r.Icon;
  return (
    <section id="recommend" className="container -mt-16 md:-mt-24 relative z-10 pb-16">
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Primary card */}
        <div className="lg:col-span-2 rounded-3xl bg-gradient-card shadow-elevated ring-1 ring-border p-8 md:p-10 animate-float-up">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Recommended for {location}</p>
              <h2 className="font-display text-5xl md:text-6xl mt-2 text-foreground flex items-center gap-3">
                <span aria-hidden>{data.emoji}</span>
                {data.crop}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs text-muted-foreground">Confidence</div>
              <div className="font-display text-3xl text-primary">{data.confidence}%</div>
            </div>
          </div>

          <p className="mt-5 text-base text-muted-foreground max-w-xl leading-relaxed">{data.reason}</p>

          <div className="mt-8 grid sm:grid-cols-3 gap-3">
            <Stat label="Mandi price" value={`₹${data.pricePerQuintal.toLocaleString("en-IN")}`} sub="per quintal" icon={trendIcon(data.trend)} accent />
            <div className={`rounded-2xl p-4 ring-1 ring-border ${r.cls}`}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-80"><RIcon className="w-3.5 h-3.5" /> Risk</div>
              <div className="font-display text-2xl mt-2">{r.label}</div>
            </div>
            <Stat label="Trend" value={data.trend} sub="next 30 days" icon={trendIcon(data.trend)} />
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Other good fits</p>
            <div className="flex flex-wrap gap-2">
              {data.alternates.map((a) => (
                <div key={a.crop} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm">
                  <span>{a.emoji}</span> {a.crop}
                  <span className="text-muted-foreground">· {a.score}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weather card */}
        <div className="rounded-3xl bg-primary text-primary-foreground p-8 shadow-elevated animate-float-up [animation-delay:80ms] flex flex-col justify-between min-h-[320px] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-primary-foreground/5 blur-2xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.18em] opacity-70">Field weather</p>
            <div className="font-display text-6xl mt-3">{data.weather.temp}°</div>
            <div className="text-primary-foreground/80">{data.weather.condition}</div>
          </div>
          <div className="relative grid grid-cols-3 gap-3 mt-6">
            <WStat icon={<Droplets className="w-4 h-4" />} label="Rain" value={`${data.weather.rainfall}mm`} />
            <WStat icon={<Wind className="w-4 h-4" />} label="Humidity" value={`${data.weather.humidity}%`} />
            <WStat icon={<Thermometer className="w-4 h-4" />} label="Feels" value={`${data.weather.temp + 2}°`} />
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value, sub, icon, accent }: { label: string; value: string; sub?: string; icon?: React.ReactNode; accent?: boolean }) => (
  <div className={`rounded-2xl p-4 ring-1 ring-border ${accent ? "bg-accent/10" : "bg-background"}`}>
    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">{icon}{label}</div>
    <div className="font-display text-2xl mt-2 text-foreground">{value}</div>
    {sub && <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>}
  </div>
);

const WStat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div>
    <div className="flex items-center gap-1.5 opacity-75 text-xs">{icon}{label}</div>
    <div className="font-display text-lg mt-1">{value}</div>
  </div>
);