import { useState } from "react";
import { MapPin, Loader2, ArrowRight } from "lucide-react";

const SUGGESTIONS = ["Bangalore", "Pune", "Lucknow", "Nashik", "Coimbatore"];

export const LocationInput = ({
  onSubmit,
  loading,
}: {
  onSubmit: (location: string) => void;
  loading: boolean;
}) => {
  const [value, setValue] = useState("");

  const submit = (v: string) => {
    if (!v.trim()) return;
    onSubmit(v.trim());
  };

  return (
    <div>
      <form
        onSubmit={(e) => { e.preventDefault(); submit(value); }}
        className="flex items-center gap-2 p-2 rounded-2xl bg-card/95 backdrop-blur-md shadow-elevated ring-1 ring-primary-foreground/10"
      >
        <div className="pl-3 pr-1 text-muted-foreground">
          <MapPin className="w-5 h-5" />
        </div>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your village, district or city"
          className="flex-1 bg-transparent py-3 text-card-foreground placeholder:text-muted-foreground focus:outline-none text-base"
        />
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-60 transition-all hover:shadow-glow"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
          <span className="hidden sm:inline">{loading ? "Analyzing" : "Recommend"}</span>
        </button>
      </form>
      <div className="mt-4 flex items-center gap-2 flex-wrap text-sm text-primary-foreground/75">
        <span className="opacity-70">Try:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => { setValue(s); submit(s); }}
            className="px-3 py-1 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-md ring-1 ring-primary-foreground/15 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};