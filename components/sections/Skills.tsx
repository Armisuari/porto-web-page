import { skillGroups } from "@/data/skills";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading title="Technical Skills" eyebrow="// 01" />

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-white/8 bg-surface p-6 transition-colors hover:border-accent/30"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-bg text-accent">
                <Icon name={group.icon} size={18} />
              </span>
              <h3 className="font-mono text-sm uppercase tracking-wider text-muted">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <SkillBadge key={item} label={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
