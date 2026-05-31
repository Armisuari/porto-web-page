export interface Project {
  slug: string;
  title: string;
  company: string;
  sector: string;
  description: string;
  hardware: string[];
  protocols: string[];
  connectivity: string[];
  platforms: string[];
  languages: string[];
  tags: string[];
  featured: boolean;
  year: number;
  /** Optional cover image. Drop a file in `public/projects/<slug>.*` and set the path here (e.g. "/projects/ucollect-box.jpg"). */
  image?: string;
  /** Optional source-code / repository link. Renders a GitHub icon on the card when set. */
  github?: string;
}

export const projects: Project[] = [
  {
    slug: "ucollect-box",
    title: "UCollect Box",
    company: "Noovoleum",
    sector: "Bio-energy / Waste Management",
    description:
      "Full firmware lifecycle management for an industrial IoT device in the waste management sector. Reduced critical system errors by 25% through systematic root-cause debugging and performance tuning.",
    hardware: ["ESP32", "Cellular Module", "GNSS Module"],
    protocols: ["UART", "SPI", "I2C", "MODBUS", "MQTT"],
    connectivity: ["Cellular", "GNSS"],
    platforms: ["AWS IoT", "Thingsboard", "Node-RED"],
    languages: ["C/C++", "Python"],
    tags: ["RTOS", "OTA", "LVGL", "PCB Design", "Industrial"],
    featured: true,
    year: 2025,
  },
  {
    slug: "smarttag-pod",
    title: "SmartTag / SmartPod",
    company: "Lifiot",
    sector: "Construction / Power Tools",
    description:
      "Designed initial firmware architecture and peripheral drivers from scratch for BLE-based devices monitoring construction drill tools. Accelerated product timeline by 50%.",
    hardware: ["Nordic nRF52"],
    protocols: ["UART", "SPI", "I2C", "MQTT"],
    connectivity: ["BLE 5.0"],
    platforms: ["AWS IoT"],
    languages: ["C/C++"],
    tags: ["RTOS", "BLE Mesh", "Firmware Architecture"],
    featured: true,
    year: 2026,
  },
  {
    slug: "rally-car-tracker",
    title: "Rally Car Fleet Tracker",
    company: "TransTRACK",
    sector: "Fleet Telematics",
    description:
      "Built firmware for a GPS/satellite fleet tracking device for rally car management. Multi-network connectivity combining cellular and satellite for reliable remote coverage.",
    hardware: ["STM32", "Cellular Module", "GNSS Module", "Satellite Module"],
    protocols: ["UART", "RS-232", "TCP/IP"],
    connectivity: ["Cellular", "GNSS", "Satellite"],
    platforms: [],
    languages: ["C/C++"],
    tags: ["RTOS", "Fleet Management", "FOTA", "Telematics"],
    featured: true,
    year: 2025,
  },
  {
    slug: "shrimp-paddle-monitor",
    title: "Shrimp Paddle Monitoring Device",
    company: "eFishery",
    sector: "Aquaculture",
    description:
      "End-to-end hardware + firmware for monitoring paddle aerators in shrimp ponds. Covered PCB design, peripheral integration, calibration, IoT connectivity, and pilot field testing. Reduced dev timeline by 15%.",
    hardware: ["ESP32"],
    protocols: ["SPI", "MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Node-RED"],
    languages: ["C/C++"],
    tags: ["RTOS", "PCB Design", "Pilot Testing", "Aquaculture"],
    featured: false,
    year: 2023,
  },
  {
    slug: "smart-fish-feeder-azure",
    title: "Smart Fish Feeder — Azure IoT Integration",
    company: "eFishery",
    sector: "Aquaculture",
    description:
      "Integrated Azure IoT Hub SDK into constrained embedded firmware and developed a modular Azure IoT library optimized for low memory footprint. Achieved 20% memory usage reduction.",
    hardware: ["ESP32"],
    protocols: ["MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Azure IoT Hub"],
    languages: ["C/C++"],
    tags: ["RTOS", "Memory Optimization", "Library Development", "Azure"],
    featured: false,
    year: 2024,
  },
  {
    slug: "carbon-gas-monitor",
    title: "Carbon Gas Monitoring Device",
    company: "Algatek Karbon Nusantara",
    sector: "Environmental / Algae Tech",
    description:
      "Rapid prototyping of a CO₂ gas monitoring device for algae cultivation. Full hardware + sensor firmware development that accelerated the initial product timeline by 50%.",
    hardware: ["STM32", "CO₂ Sensor"],
    protocols: ["UART"],
    connectivity: [],
    platforms: [],
    languages: ["C/C++"],
    tags: ["RTOS", "LVGL", "Rapid Prototyping", "Environmental"],
    featured: false,
    year: 2025,
  },
  {
    slug: "iot-logger-sensor",
    title: "General Purpose IoT Logger",
    company: "PT. Eldepe Kalibrasi Instrumenindo",
    sector: "Agriculture / Industrial",
    description:
      "Multi-protocol sensor logger for agricultural and industrial applications. Custom PCB for SBC extension and sensor adapter. Supports MODBUS, 4–20 mA, and SDI-12 probes. Improved data collection efficiency by 20%.",
    hardware: ["Raspberry Pi", "Custom PCB"],
    protocols: ["UART", "MODBUS", "SDI-12"],
    connectivity: [],
    platforms: [],
    languages: ["C/C++", "Python"],
    tags: ["PCB Design", "4-20mA", "SDI-12", "Multi-sensor"],
    featured: false,
    year: 2022,
  },
  {
    slug: "smart-hydroponics",
    title: "Smart Hydroponics Water System",
    company: "Heddow Steltz",
    sector: "Agriculture",
    description:
      "Full-stack IoT prototype for automated hydroponic water management. Designed custom PCB for Raspberry Pi extension with sensor modules and relay drivers. Reduced manual effort by 30%.",
    hardware: ["Raspberry Pi", "Custom PCB"],
    protocols: ["MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Thingsboard"],
    languages: ["Python"],
    tags: ["PCB Design", "Relay Control", "Hydroponics", "Dashboard"],
    featured: false,
    year: 2021,
  },
];

/** Find a single project by its slug. */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
