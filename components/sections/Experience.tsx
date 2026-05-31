import { experiences } from "@/data/experience";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading title="Experience" eyebrow="// 03" />

      <ol className="mx-auto max-w-3xl">
        {experiences.map((experience) => (
          <TimelineItem
            key={`${experience.company}-${experience.period}`}
            experience={experience}
          />
        ))}
      </ol>
    </section>
  );
}
