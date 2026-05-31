import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";

// Static map of slug -> MDX write-up. Keeping this explicit (rather than a
// dynamic template-literal import) keeps the bundler happy and type-safe.
const contentImporters: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  "ucollect-box": () => import("@/content/projects/ucollect-box.mdx"),
  "smarttag-pod": () => import("@/content/projects/smarttag-pod.mdx"),
  "rally-car-tracker": () => import("@/content/projects/rally-car-tracker.mdx"),
  "shrimp-paddle-monitor": () =>
    import("@/content/projects/shrimp-paddle-monitor.mdx"),
  "smart-fish-feeder-azure": () =>
    import("@/content/projects/smart-fish-feeder-azure.mdx"),
  "carbon-gas-monitor": () =>
    import("@/content/projects/carbon-gas-monitor.mdx"),
  "iot-logger-sensor": () => import("@/content/projects/iot-logger-sensor.mdx"),
  "smart-hydroponics": () => import("@/content/projects/smart-hydroponics.mdx"),
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

interface BadgeRowProps {
  label: string;
  items: string[];
  tone: "accent" | "amber" | "muted";
}

function BadgeRow({ label, items, tone }: BadgeRowProps) {
  if (items.length === 0) return null;
  const toneClass =
    tone === "accent"
      ? "border-accent/30 text-accent"
      : tone === "amber"
        ? "border-amber/30 text-amber"
        : "border-white/12 text-muted";
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <span className="w-32 shrink-0 font-mono text-xs uppercase tracking-wider text-muted">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className={`rounded border px-2 py-0.5 font-mono text-xs ${toneClass}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const importer = contentImporters[slug];

  if (!project || !importer) {
    notFound();
  }

  const { default: Writeup } = await importer();

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
      >
        <Icon name="arrow-left" size={16} />
        Back to projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
          <span>{project.company}</span>
          <span className="text-accent">·</span>
          <span className="text-accent">{project.year}</span>
        </div>

        <h1 className="mt-3 font-mono text-3xl font-bold leading-tight text-heading sm:text-4xl">
          {project.title}
        </h1>

        <span className="mt-4 inline-flex items-center rounded border border-amber/30 px-2.5 py-1 font-mono text-xs text-amber">
          {project.sector}
        </span>

        {project.image && (
          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/8">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.company}`}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <p className="mt-6 text-base leading-relaxed text-foreground/85 sm:text-lg">
          {project.description}
        </p>
      </header>

      {/* Tech metadata */}
      <div className="mt-8 space-y-3 rounded-xl border border-white/8 bg-surface p-5">
        <BadgeRow label="Hardware" items={project.hardware} tone="accent" />
        <BadgeRow label="Protocols" items={project.protocols} tone="amber" />
        <BadgeRow
          label="Connectivity"
          items={project.connectivity}
          tone="accent"
        />
        <BadgeRow label="Platforms" items={project.platforms} tone="muted" />
        <BadgeRow label="Languages" items={project.languages} tone="muted" />
        <BadgeRow label="Tags" items={project.tags} tone="muted" />
      </div>

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/40 px-4 py-2 font-mono text-sm text-accent transition-colors hover:border-accent hover:bg-accent/5"
        >
          <Icon name="github" size={18} />
          View source
        </a>
      )}

      <div className="my-10 h-px bg-gradient-to-r from-accent/30 to-transparent" />

      {/* MDX write-up */}
      <article className="max-w-none">
        <Writeup />
      </article>

      <div className="mt-16 border-t border-white/8 pt-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <Icon name="arrow-left" size={16} />
          Back to all projects
        </Link>
      </div>
    </main>
  );
}
