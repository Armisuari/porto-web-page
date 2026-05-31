export interface Certification {
  title: string;
  issuer: string;
  year: number;
  credentialId: string;
}

export interface Education {
  degree: string;
  university: string;
  location: string;
  gpa: string;
  activity: string;
}

/** Professional summary — used verbatim in the About section. */
export const bio =
  "With over 4 years of experience as an Embedded Systems Engineer, I specialize in developing IoT devices across sectors such as bio-energy, fleet telematics, aquaculture, and agriculture. Proficient in C/C++ for bare-metal and RTOS-based development using FreeRTOS and Zephyr on Xtensa LX7 and ARM Cortex-M4/M33 architectures, with platforms such as ESP-IDF, PlatformIO, nRF Connect, and STM32Cube. I also use Python for scripting, testing, and building applications on Linux-based systems and SBCs. Strong foundation in electronics and hands-on PCB design using KiCad — bridging R&D to production.";

export const certifications: Certification[] = [
  {
    title: "Embedded System Programming On ARM Cortex-M3/M4 Processor",
    issuer: "Fastbit Embedded Brain Academy (Udemy)",
    year: 2024,
    credentialId: "UC-4548cb6f-9159-4081-85b9-95908ed02f51",
  },
  {
    title: "C++ Programming Beginner to Beyond",
    issuer: "Tim Buchalka's Learn Programming Academy (Udemy)",
    year: 2022,
    credentialId: "UC-d5506d53-038a-4be5-ab10-964ff046c606",
  },
  {
    title: "IoT Makers Development Program",
    issuer: "PT. XL Axiata, Tbk.",
    year: 2020,
    credentialId: "1li8sRkc0t4uwDElJsfkATnXFTN8yIn8U",
  },
];

export const education: Education = {
  degree: "Bachelor's Degree in Electrical Engineering",
  university: "Tadulako University",
  location: "Palu, Indonesia",
  gpa: "3.5 / 4.0",
  activity: "Robotics team for annual competition",
};
