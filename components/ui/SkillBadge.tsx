interface SkillBadgeProps {
  label: string;
}

export function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/30 bg-bg px-3 py-1.5 font-mono text-xs text-foreground/90 transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-[0_0_14px_-3px_rgba(0,229,160,0.55)]">
      {label}
    </span>
  );
}
