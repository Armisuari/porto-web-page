import type { Experience } from "@/data/experience";
import { Icon } from "@/components/ui/Icon";

interface TimelineItemProps {
  experience: Experience;
}

export function TimelineItem({ experience }: TimelineItemProps) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0 before:absolute before:left-[6px] before:top-4 before:h-full before:w-px before:bg-accent/20 last:before:hidden">
      {/* Dot connector */}
      <span
        aria-hidden
        className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg shadow-[0_0_10px_rgba(0,229,160,0.6)]"
      />

      <div className="rounded-lg border border-white/8 bg-surface p-5 transition-colors hover:border-accent/40">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-mono text-base font-bold text-heading">
            {experience.company}
          </h3>
          <span className="font-mono text-xs text-muted">
            {experience.period}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-sm font-medium text-accent">
            {experience.role}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {experience.type}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="inline-flex items-center rounded border border-amber/30 px-2 py-0.5 font-mono text-[10px] text-amber">
            {experience.sector}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <Icon name="map-pin" size={13} />
            {experience.location}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          {experience.description}
        </p>
      </div>
    </li>
  );
}
