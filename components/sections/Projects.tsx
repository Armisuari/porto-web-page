"use client";

import { useMemo, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FilterBar } from "@/components/ui/FilterBar";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ALL = "All";

function projectMatches(project: Project, filter: string): boolean {
  if (filter === ALL) return true;
  return (
    project.sector === filter ||
    project.protocols.includes(filter) ||
    project.connectivity.includes(filter) ||
    project.hardware.includes(filter) ||
    project.tags.includes(filter)
  );
}

// Featured first, then most recent — computed once from static data.
const displayProjects = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year
);

const protocolFilters = Array.from(
  new Set(projects.flatMap((p) => p.protocols))
);
const sectorFilters = Array.from(new Set(projects.map((p) => p.sector)));
const filters = [ALL, ...protocolFilters, ...sectorFilters];

const counts: Record<string, number> = Object.fromEntries(
  filters.map((filter) => [
    filter,
    projects.filter((p) => projectMatches(p, filter)).length,
  ])
);

export function Projects() {
  const [active, setActive] = useState(ALL);

  const visible = useMemo(
    () => displayProjects.filter((project) => projectMatches(project, active)),
    [active]
  );

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading title="Projects" eyebrow="// 02" />

      <div className="mb-8 space-y-3">
        <FilterBar
          filters={filters}
          active={active}
          onChange={setActive}
          counts={counts}
        />
        <p className="font-mono text-xs text-muted">
          Showing{" "}
          <span className="text-accent">{visible.length}</span> of{" "}
          {projects.length} projects
          {active !== ALL && (
            <>
              {" "}
              · filtered by <span className="text-amber">{active}</span>
            </>
          )}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
