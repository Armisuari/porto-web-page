import { site } from "@/data/site";
import { Icon, type IconName } from "@/components/ui/Icon";

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: IconName;
  external?: boolean;
}

const links: ContactLink[] = [
  {
    label: "GitHub",
    value: site.githubHandle,
    href: site.github,
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    value: site.linkedinHandle,
    href: site.linkedin,
    icon: "linkedin",
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: "mail",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
        {"// 05 — Get in touch"}
      </p>
      <h2 className="font-mono text-3xl font-bold text-heading sm:text-5xl">
        Let&apos;s build something.
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-foreground/75">
        Open to embedded systems, firmware, and IoT opportunities. Reach out
        through any of the channels below.
      </p>

      <div className="mt-12 flex flex-wrap items-stretch justify-center gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group flex min-w-[200px] flex-1 flex-col items-center gap-3 rounded-xl border border-white/8 bg-surface px-6 py-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_26px_-8px_rgba(0,229,160,0.45)] sm:max-w-[230px]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-bg text-muted transition-colors group-hover:border-accent group-hover:text-accent">
              <Icon name={link.icon} size={22} />
            </span>
            <span className="font-mono text-sm font-bold text-heading">
              {link.label}
            </span>
            <span className="break-all font-mono text-xs text-muted transition-colors group-hover:text-accent">
              {link.value}
            </span>
          </a>
        ))}
      </div>

      <p className="mt-16 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {site.name} · {site.location}
      </p>
    </section>
  );
}
