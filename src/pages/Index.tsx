import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Header } from "@/components/kisan/Header";
import { Hero } from "@/components/kisan/Hero";
import { LocationInput } from "@/components/kisan/LocationInput";
import { ResultPanel } from "@/components/kisan/ResultPanel";
import { Alerts } from "@/components/kisan/Alerts";
import { Market } from "@/components/kisan/Market";
import { Footer } from "@/components/kisan/Footer";
import { getRecommendation, type Recommendation } from "@/lib/recommend";

const Index = () => {
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<string>("");
  const [result, setResult] = useState<Recommendation | null>(null);

  const handleSubmit = async (loc: string) => {
    setLoading(true);
    try {
      const base = getRecommendation(loc);
      const { data, error } = await supabase.functions.invoke("get-weather", {
        body: { location: loc },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const merged: Recommendation = data
        ? {
            ...base,
            weather: {
              temp: data.temp ?? base.weather.temp,
              humidity: data.humidity ?? base.weather.humidity,
              rainfall: data.rainfall ?? base.weather.rainfall,
              condition: data.condition ?? base.weather.condition,
            },
          }
        : base;

      setLocation(data?.place?.name ? `${data.place.name}${data.place.state ? ", " + data.place.state : ""}` : loc);
      setResult(merged);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Could not fetch live weather, showing estimate.");
      setLocation(loc);
      setResult(getRecommendation(loc));
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        document.getElementById("recommend")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero>
        <LocationInput onSubmit={handleSubmit} loading={loading} />
      </Hero>
      {result && <ResultPanel data={result} location={location} />}
      <Alerts />
      <Market />
      <Footer />
    </main>
  );
};

export default Index;
