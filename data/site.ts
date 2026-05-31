export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export const site = {
  name: "Arief Nur Misuari",
  title: "Embedded System Engineer",
  role: "Embedded System Engineer | Firmware | Electronics | IoT | Robotics",
  location: "Bandung, Indonesia",
  email: "ariefnurmisuari@gmail.com",
  github: "https://github.com/armisuari",
  githubHandle: "github.com/armisuari",
  linkedin: "https://linkedin.com/in/arief-nur-misuari-7276241bb/",
  linkedinHandle: "linkedin.com/in/arief-nur-misuari",
  tagline:
    "With over 4 years of experience as an Embedded Systems Engineer, I specialize in developing IoT devices across sectors such as bio-energy, fleet telematics, aquaculture, and agriculture.",
};

export const navLinks: NavLink[] = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const heroStats: HeroStat[] = [
  { value: "4+", label: "Years Experience" },
  { value: "8", label: "Industry Sectors" },
  { value: "10+", label: "Projects" },
];
