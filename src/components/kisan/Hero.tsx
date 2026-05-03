import heroImg from "@/assets/hero-fields.jpg";

export const Hero = ({ children }: { children?: React.ReactNode }) => (
  <section className="relative min-h-[88vh] w-full overflow-hidden">
    <img
      src={heroImg}
      alt="Aerial view of terraced rice fields at golden hour"
      width={1536}
      height={1024}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-hero opacity-80" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(var(--background)/0.4),_transparent_60%)]" />

    <div className="relative container pt-32 md:pt-40 pb-20">
      <div className="max-w-3xl text-primary-foreground animate-float-up">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-foreground/75 mb-6">
          <span className="w-8 h-px bg-primary-foreground/60" /> For the Indian farmer
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] text-balance">
          Right crop.<br />
          <span className="italic text-[hsl(38_92%_75%)]">Right season.</span>{" "}
          Right price.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-xl">
          Kisan Saathi reads the weather, the mandi, and the soil — then tells you exactly what to plant, and when.
        </p>
      </div>
      <div className="mt-12 max-w-2xl animate-float-up [animation-delay:120ms]">
        {children}
      </div>
    </div>
  </section>
);