interface FilterBarProps {
  filters: string[];
  active: string;
  onChange: (filter: string) => void;
  counts?: Record<string, number>;
}

export function FilterBar({ filters, active, onChange, counts }: FilterBarProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter projects"
    >
      {filters.map((filter) => {
        const isActive = filter === active;
        const count = counts?.[filter];
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
              isActive
                ? "border-accent bg-accent text-bg shadow-[0_0_16px_-4px_rgba(0,229,160,0.6)]"
                : "border-white/12 text-muted hover:border-accent/60 hover:text-accent"
            }`}
          >
            {filter}
            {typeof count === "number" && (
              <span
                className={`text-[10px] ${
                  isActive ? "text-bg/70" : "text-muted/60"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
