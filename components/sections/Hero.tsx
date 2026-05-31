import { heroStats, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      {/* Dot-grid background, faded toward the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,229,160,0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 78%)",
        }}
      />
      {/* Soft teal glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="mb-5 font-mono text-sm text-accent">
          <span className="text-muted">{"// "}</span>
          {site.role}
        </p>

        <h1 className="font-mono text-4xl font-bold leading-[1.05] tracking-tight text-heading sm:text-6xl lg:text-7xl">
          ARIEF NUR
          <br />
          MISUARI
          <span className="ml-2 inline-block h-[0.82em] w-[0.5ch] translate-y-[0.06em] animate-blink bg-accent align-baseline" />
        </h1>

        <p className="mt-6 font-mono text-xl text-accent sm:text-2xl">
          {site.title}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
          {site.tagline}
        </p>

        {/* Stat pills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline gap-2 rounded-full border border-accent/25 bg-surface px-4 py-2"
            >
              <span className="font-mono text-lg font-bold text-accent">
                {stat.value}
              </span>
              <span className="font-mono text-xs text-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-mono text-sm font-bold text-bg transition-all duration-200 hover:shadow-[0_0_24px_-4px_rgba(0,229,160,0.7)]"
          >
            View Projects
            <Icon name="arrow-down" size={16} />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-accent/40 px-6 py-3 font-mono text-sm font-bold text-accent transition-all duration-200 hover:border-accent hover:bg-accent/5"
          >
            GitHub
            <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
