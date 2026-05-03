import { Sprout } from "lucide-react";

export const Footer = () => (
  <footer className="bg-background border-t border-border">
    <div className="container py-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-primary-foreground">
          <Sprout className="w-5 h-5" />
        </span>
        <div>
          <div className="font-display text-lg text-foreground">Kisan Saathi</div>
          <div className="text-xs text-muted-foreground">Built for the Indian farmer · MVP v1.0</div>
        </div>
      </div>
      <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} Kisan Saathi. Sowing better decisions.</div>
    </div>
  </footer>
);