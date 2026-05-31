interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
}

export function SectionHeading({ title, eyebrow }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="mb-2 pl-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>
      )}
      <div className="flex items-center gap-4">
        <h2 className="border-l-4 border-accent pl-4 font-mono text-2xl font-bold text-heading sm:text-3xl">
          {title}
        </h2>
        <span
          aria-hidden
          className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent"
        />
      </div>
    </div>
  );
}
