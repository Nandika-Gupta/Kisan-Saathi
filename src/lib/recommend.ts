export type Recommendation = {
  crop: string;
  emoji: string;
  confidence: number;
  risk: "Low" | "Medium" | "High";
  trend: "Up" | "Stable" | "Down";
  pricePerQuintal: number;
  reason: string;
  weather: { temp: number; rainfall: number; humidity: number; condition: string };
  alternates: { crop: string; emoji: string; score: number }[];
};

const CROPS = [
  { crop: "Basmati Rice", emoji: "🌾", price: 4250, risk: "Medium" as const, trend: "Up" as const, reason: "Monsoon-fed soils and steady export demand favor paddy this season." },
  { crop: "Cotton", emoji: "🪴", price: 6800, risk: "High" as const, trend: "Up" as const, reason: "Strong textile demand; watch bollworm and irrigation needs." },
  { crop: "Soybean", emoji: "🫘", price: 4600, risk: "Low" as const, trend: "Stable" as const, reason: "Resilient to variable rainfall with stable mandi prices." },
  { crop: "Maize", emoji: "🌽", price: 2150, risk: "Low" as const, trend: "Up" as const, reason: "Short cycle crop, rising poultry-feed demand pushing prices up." },
  { crop: "Sugarcane", emoji: "🎋", price: 3400, risk: "Medium" as const, trend: "Stable" as const, reason: "Assured procurement but heavy water requirement." },
  { crop: "Groundnut", emoji: "🥜", price: 5900, risk: "Medium" as const, trend: "Up" as const, reason: "Oilseed prices firming; suits well-drained sandy loam." },
  { crop: "Wheat", emoji: "🌾", price: 2400, risk: "Low" as const, trend: "Stable" as const, reason: "Reliable rabi staple with MSP support." },
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function getRecommendation(location: string): Recommendation {
  const h = hash(location.trim().toLowerCase() || "india");
  const primary = CROPS[h % CROPS.length];
  const alts = [CROPS[(h + 2) % CROPS.length], CROPS[(h + 4) % CROPS.length]]
    .filter((c) => c.crop !== primary.crop)
    .slice(0, 2)
    .map((c, i) => ({ crop: c.crop, emoji: c.emoji, score: 78 - i * 7 }));

  const conditions = ["Partly cloudy", "Light showers", "Clear", "Humid", "Overcast"];
  return {
    ...primary,
    pricePerQuintal: primary.price,
    confidence: 82 + (h % 12),
    weather: {
      temp: 24 + (h % 10),
      rainfall: 5 + (h % 40),
      humidity: 55 + (h % 30),
      condition: conditions[h % conditions.length],
    },
    alternates: alts,
  };
}