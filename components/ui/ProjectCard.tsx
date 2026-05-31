import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Icon, type IconName } from "@/components/ui/Icon";

/** Pick a representative placeholder icon from a project's connectivity profile. */
function placeholderIcon(project: Project): IconName {
  const c = project.connectivity.join(" ").toLowerCase();
  if (/satellite|cellular|gnss|gps/.test(c)) return "antenna";
  if (/wifi|ble|lora/.test(c)) return "wifi";
  if (project.platforms.length > 0) return "cloud";
  return "cpu";
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border bg-surface transition-all duration-300 hover:-translate-y-1 ${
        project.featured
          ? "border-accent/40 hover:border-accent hover:shadow-[0_0_34px_-6px_rgba(0,229,160,0.45)]"
          : "border-white/8 hover:border-accent hover:shadow-[0_0_28px_-8px_rgba(0,229,160,0.4)]"
      }`}
    >
      {/* Cover image / themed placeholder */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/5 bg-bg">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} — ${project.company}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              backgroundImage:
                "radial-gradient(rgba(0,229,160,0.16) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <Icon
              name={placeholderIcon(project)}
              size={56}
              className="text-accent/30 transition-colors duration-300 group-hover:text-accent/60"
            />
          </div>
        )}

        {project.featured && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-accent/50 bg-bg/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent backdrop-blur">
            ★ Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span className="truncate">{project.company}</span>
          <span className="shrink-0 text-accent">{project.year}</span>
        </div>

        <h3 className="font-mono text-lg font-bold leading-snug text-heading transition-colors group-hover:text-accent">
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-foreground/80">
          {project.description}
        </p>

        {/* Hardware (teal) + protocol (amber) badges */}
        <div className="mt-1 flex flex-wrap gap-1.5">
          {project.hardware.map((hw) => (
            <span
              key={hw}
              className="rounded border border-accent/30 px-1.5 py-0.5 font-mono text-[10px] text-accent"
            >
              {hw}
            </span>
          ))}
          {project.protocols.map((p) => (
            <span
              key={p}
              className="rounded border border-amber/30 px-1.5 py-0.5 font-mono text-[10px] text-amber"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Tags + optional source link */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-muted">
            {project.tags.map((tag) => (
              <span key={tag}>#{tag.replace(/\s+/g, "")}</span>
            ))}
          </div>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="relative z-10 shrink-0 text-muted transition-colors hover:text-accent"
            >
              <Icon name="github" size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
