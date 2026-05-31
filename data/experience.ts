export interface Experience {
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  sector: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    company: "Noovoleum",
    role: "Embedded System Engineer",
    type: "Full-time",
    period: "July 2025 – Present",
    location: "Cimahi, Indonesia (Hybrid)",
    sector: "Bio-energy / Waste Management",
    description:
      "Full firmware lifecycle for the UCollect Box. Feature design, debugging, PCB design, OTA updates. Reduced critical system errors by ~25%.",
  },
  {
    company: "Lifiot",
    role: "Freelance Firmware Engineer",
    type: "Part-time",
    period: "Feb 2026 – Present",
    location: "Dubai, UAE (Remote)",
    sector: "Construction Tools / IoT",
    description:
      "Designed SmartTag/Pod firmware architecture from ground up. Peripheral drivers, BLE stack, systematic debugging. Accelerated initial timeline by ~50%.",
  },
  {
    company: "TransTRACK",
    role: "IoT Engineer",
    type: "Full-time",
    period: "Apr 2025 – Sep 2025",
    location: "Jakarta, Indonesia",
    sector: "Fleet Telematics",
    description:
      "Firmware development for Rally Car Fleet Tracking device. Cellular + satellite connectivity, GNSS integration, hardware prototyping.",
  },
  {
    company: "Algatek Karbon Nusantara",
    role: "Freelance Embedded Engineer",
    type: "Part-time",
    period: "Jan 2025 – June 2025",
    location: "Indonesia (Remote)",
    sector: "Environmental / Algae Tech",
    description:
      "Hardware and firmware for CO₂ gas monitoring device. Accelerated timeline by ~50%.",
  },
  {
    company: "eFishery",
    role: "Junior → Associate Firmware Engineer",
    type: "Full-time",
    period: "Dec 2022 – Feb 2025",
    location: "Bandung, Indonesia (Hybrid)",
    sector: "Aquaculture",
    description:
      "2+ years building production IoT devices for smart fish feeders, shrimp paddle monitoring, and water quality sensors. Azure IoT library, PCB design, field pilot testing.",
  },
  {
    company: "PT. Eldepe Kalibrasi Instrumenindo",
    role: "Junior Embedded Engineer",
    type: "Full-time",
    period: "Mar 2022 – Oct 2022",
    location: "Jakarta, Indonesia (Hybrid)",
    sector: "Agriculture / Industrial",
    description:
      "Proof-of-concept IoT logger with multi-protocol sensor support (MODBUS, 4–20 mA, SDI-12). PCB design for SBC extension. 20% data collection efficiency gain.",
  },
  {
    company: "Heddow Steltz",
    role: "Freelance IoT Developer",
    type: "Part-time",
    period: "Oct 2021 – Dec 2021",
    location: "Singapore (Remote)",
    sector: "Agriculture",
    description:
      "Smart hydroponics IoT prototype with custom PCB, sensor integration, relay drivers, Thingsboard dashboard. 30% operational effort reduction.",
  },
  {
    company: "PT. XL Axiata Tbk",
    role: "IoT Developer Intern",
    type: "Internship",
    period: "July 2020 – Dec 2020",
    location: "Jakarta, Indonesia (Hybrid)",
    sector: "Telecommunications",
    description:
      "Developed WaletQu — an IoT device for automated swiftlet breeding. Multi-sensor integration, ESP32, MQTT, Thingsboard. 30% reduction in manual operations.",
  },
];
