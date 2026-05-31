import { bio, certifications, education } from "@/data/about";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading title="About" eyebrow="// 04" />

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Bio */}
        <div className="lg:col-span-3">
          <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
            {bio}
          </p>
        </div>

        {/* Education + certifications */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-xl border border-accent/25 bg-surface p-5">
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-accent">
              Education
            </h3>
            <p className="font-mono text-base font-bold text-heading">
              {education.university}
            </p>
            <p className="mt-1 text-sm text-foreground/80">
              {education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">{education.location}</p>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              <span className="rounded border border-accent/30 px-2 py-0.5 text-accent">
                GPA {education.gpa}
              </span>
              <span className="rounded border border-white/10 px-2 py-0.5 text-muted">
                {education.activity}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-surface p-5">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
              Certifications
            </h3>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li
                  key={cert.credentialId}
                  className="border-l-2 border-amber/40 pl-3"
                >
                  <p className="text-sm font-medium leading-snug text-heading">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {cert.issuer} · {cert.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
