import { CloudRain, TrendingDown, Bug } from "lucide-react";

const ALERTS = [
  { Icon: CloudRain, tone: "rain", title: "Heavy rainfall expected", body: "78mm forecast in next 48 hours. Delay irrigation and secure drying produce.", time: "2h ago" },
  { Icon: TrendingDown, tone: "price", title: "Onion price down 8%", body: "Lasalgaon mandi reports softening. Hold inventory if storage permits.", time: "Today" },
  { Icon: Bug, tone: "pest", title: "Bollworm risk: Cotton", body: "High humidity + temperature creating favorable conditions in your district.", time: "Yesterday" },
];

const toneStyles: Record<string, string> = {
  rain: "bg-primary/10 text-primary",
  price: "bg-warning/15 text-foreground",
  pest: "bg-destructive/10 text-destructive",
};

export const Alerts = () => (
  <section id="alerts" className="container py-20 md:py-28">
    <div className="flex items-end justify-between mb-10 gap-6">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium">Live alerts</p>
        <h2 className="font-display text-4xl md:text-5xl mt-3 text-balance">When the weather changes, you&apos;ll know first.</h2>
      </div>
      <p className="hidden md:block text-muted-foreground max-w-xs">Rain, pest, and price warnings tailored to your village — pushed before they affect your harvest.</p>
    </div>

    <div className="grid md:grid-cols-3 gap-4">
      {ALERTS.map((a, i) => (
        <article
          key={a.title}
          className="rounded-3xl bg-card p-7 shadow-soft ring-1 ring-border hover:shadow-elevated transition-all duration-500 hover:-translate-y-1 animate-float-up"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className={`inline-flex w-11 h-11 rounded-xl items-center justify-center ${toneStyles[a.tone]}`}>
            <a.Icon className="w-5 h-5" />
          </div>
          <h3 className="font-display text-2xl mt-5 text-card-foreground">{a.title}</h3>
          <p className="mt-2 text-muted-foreground leading-relaxed">{a.body}</p>
          <div className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">{a.time}</div>
        </article>
      ))}
    </div>
  </section>
);