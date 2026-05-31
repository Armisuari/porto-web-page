# Arief Nur Misuari — IoT & Embedded Systems Portfolio

## Owner
- **Name**: Arief Nur Misuari
- **Title**: Embedded System Engineer | Firmware | Electronics | IoT | Robotics
- **Location**: Bandung, Indonesia
- **Email**: ariefnurmisuari@gmail.com
- **GitHub**: https://github.com/armisuari
- **LinkedIn**: https://linkedin.com/in/arief-nur-misuari-7276241bb/

## Professional Summary (use verbatim in About section)
"With over 4 years of experience as an Embedded Systems Engineer, I specialize in
developing IoT devices across sectors such as bio-energy, fleet telematics, aquaculture,
and agriculture. Proficient in C/C++ for bare-metal and RTOS-based development using
FreeRTOS and Zephyr on Xtensa LX7 and ARM Cortex-M4/M33 architectures, with platforms
such as ESP-IDF, PlatformIO, nRF Connect, and STM32Cube. I also use Python for scripting,
testing, and building applications on Linux-based systems and SBCs. Strong foundation in
electronics and hands-on PCB design using KiCad — bridging R&D to production."

---

## Tech Stack (website)
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript — strict mode, no `any` types
- **Styling**: Tailwind CSS v4
- **Content**: MDX for individual project write-ups
- **Deployment**: Vercel

---

## Design Aesthetic
- **Theme**: Deep dark background (#080d0b), industrial/firmware terminal feel
- **Primary accent**: Teal-green (#00e5a0) — borders, highlights, CTAs, active states
- **Secondary accent**: Amber (#f59e0b) — tag badges, protocol labels
- **Tertiary**: Muted slate (#94a3b8) — secondary text, dividers
- **Typography**:
  - Headings + nav: `Space Mono` (monospace, technical, distinctive)
  - Body text: `DM Sans` (clean, readable)
- **Aesthetic details**:
  - Subtle dot-grid or circuit-trace SVG background on hero section
  - Glowing teal border on hover for project cards (box-shadow glow)
  - Section dividers as thin teal lines
  - Skill badges: dark pill with teal border, monospace font
  - Stats/numbers in monospace with teal color
- **Never use**: purple gradients, Inter as heading font, white backgrounds,
  generic SaaS card layouts, rounded blob shapes

---

## Portfolio Sections (in order)
1. **NavBar** — Fixed top, "ARM" monogram logo left, smooth-scroll links right
   Links: Skills | Projects | Experience | About | Contact
2. **Hero** — Full viewport, name large in Space Mono, subtitle "Embedded System Engineer",
   tagline about IoT/firmware depth, two CTAs: "View Projects ↓" + "GitHub ↗"
   Include: years of experience stat, number of sectors stat, number of projects stat
3. **Skills** — Six grouped badge sections (see Skills Data below)
4. **Projects** — Filterable card grid with FilterBar (filter by sector or protocol)
5. **Experience** — Vertical timeline of work history (see Experience Data below)
6. **About** — Bio paragraph + education + certifications
7. **Contact** — GitHub, LinkedIn, email icon links

---

## Skills Data (for `data/skills.ts`)

```ts
export const skillGroups = [
  {
    category: "MCUs & Platforms",
    icon: "cpu",
    items: ["ESP32 / ESP-IDF", "STM32 (F1/F4/L)", "Nordic nRF52",
            "ATmega / Arduino", "Raspberry Pi", "Embedded Linux"]
  },
  {
    category: "RTOS & Frameworks",
    icon: "layers",
    items: ["FreeRTOS", "Zephyr RTOS", "PlatformIO", "nRF Connect SDK",
            "STM32Cube", "LVGL", "Arduino"]
  },
  {
    category: "Communication Protocols",
    icon: "antenna",
    items: ["UART / USART", "SPI", "I2C", "MODBUS RTU", "RS-232 / RS-485",
            "4–20 mA", "SDI-12", "TCP/IP", "MQTT", "HTTP"]
  },
  {
    category: "Wireless & Connectivity",
    icon: "wifi",
    items: ["WiFi", "BLE 5.0", "LoRa / LoRaWAN", "Cellular (4G/LTE)",
            "GNSS / GPS", "Satellite"]
  },
  {
    category: "IoT Platforms & Cloud",
    icon: "cloud",
    items: ["AWS IoT", "Azure IoT Hub", "Thingsboard", "Node-RED"]
  },
  {
    category: "Languages & Tools",
    icon: "code",
    items: ["C", "C++", "Python", "KiCad", "EasyEDA", "Git",
            "Docker", "ROS2", "OpenCV / YOLO"]
  }
]
```

---

## Projects Data (for `data/projects.ts`)

All 8 real projects from CV. Use these exactly:

```ts
export const projects: Project[] = [
  {
    slug: "ucollect-box",
    title: "UCollect Box",
    company: "Noovoleum",
    sector: "Bio-energy / Waste Management",
    description: "Full firmware lifecycle management for an industrial IoT device in the waste management sector. Reduced critical system errors by 25% through systematic root-cause debugging and performance tuning.",
    hardware: ["ESP32", "Cellular Module", "GNSS Module"],
    protocols: ["UART", "SPI", "I2C", "MODBUS", "MQTT"],
    connectivity: ["Cellular", "GNSS"],
    platforms: ["AWS IoT", "Thingsboard", "Node-RED"],
    languages: ["C/C++", "Python"],
    tags: ["RTOS", "OTA", "LVGL", "PCB Design", "Industrial"],
    featured: true,
    year: 2025
  },
  {
    slug: "smarttag-pod",
    title: "SmartTag / SmartPod",
    company: "Lifiot",
    sector: "Construction / Power Tools",
    description: "Designed initial firmware architecture and peripheral drivers from scratch for BLE-based devices monitoring construction drill tools. Accelerated product timeline by 50%.",
    hardware: ["Nordic nRF52"],
    protocols: ["UART", "SPI", "I2C", "MQTT"],
    connectivity: ["BLE 5.0"],
    platforms: ["AWS IoT"],
    languages: ["C/C++"],
    tags: ["RTOS", "BLE Mesh", "Firmware Architecture"],
    featured: true,
    year: 2026
  },
  {
    slug: "rally-car-tracker",
    title: "Rally Car Fleet Tracker",
    company: "TransTRACK",
    sector: "Fleet Telematics",
    description: "Built firmware for a GPS/satellite fleet tracking device for rally car management. Multi-network connectivity combining cellular and satellite for reliable remote coverage.",
    hardware: ["STM32", "Cellular Module", "GNSS Module", "Satellite Module"],
    protocols: ["UART", "RS-232", "TCP/IP"],
    connectivity: ["Cellular", "GNSS", "Satellite"],
    platforms: [],
    languages: ["C/C++"],
    tags: ["RTOS", "Fleet Management", "FOTA", "Telematics"],
    featured: true,
    year: 2025
  },
  {
    slug: "shrimp-paddle-monitor",
    title: "Shrimp Paddle Monitoring Device",
    company: "eFishery",
    sector: "Aquaculture",
    description: "End-to-end hardware + firmware for monitoring paddle aerators in shrimp ponds. Covered PCB design, peripheral integration, calibration, IoT connectivity, and pilot field testing. Reduced dev timeline by 15%.",
    hardware: ["ESP32"],
    protocols: ["SPI", "MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Node-RED"],
    languages: ["C/C++"],
    tags: ["RTOS", "PCB Design", "Pilot Testing", "Aquaculture"],
    featured: false,
    year: 2023
  },
  {
    slug: "smart-fish-feeder-azure",
    title: "Smart Fish Feeder — Azure IoT Integration",
    company: "eFishery",
    sector: "Aquaculture",
    description: "Integrated Azure IoT Hub SDK into constrained embedded firmware and developed a modular Azure IoT library optimized for low memory footprint. Achieved 20% memory usage reduction.",
    hardware: ["ESP32"],
    protocols: ["MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Azure IoT Hub"],
    languages: ["C/C++"],
    tags: ["RTOS", "Memory Optimization", "Library Development", "Azure"],
    featured: false,
    year: 2024
  },
  {
    slug: "carbon-gas-monitor",
    title: "Carbon Gas Monitoring Device",
    company: "Algatek Karbon Nusantara",
    sector: "Environmental / Algae Tech",
    description: "Rapid prototyping of a CO₂ gas monitoring device for algae cultivation. Full hardware + sensor firmware development that accelerated the initial product timeline by 50%.",
    hardware: ["STM32", "CO₂ Sensor"],
    protocols: ["UART"],
    connectivity: [],
    platforms: [],
    languages: ["C/C++"],
    tags: ["RTOS", "LVGL", "Rapid Prototyping", "Environmental"],
    featured: false,
    year: 2025
  },
  {
    slug: "iot-logger-sensor",
    title: "General Purpose IoT Logger",
    company: "PT. Eldepe Kalibrasi Instrumenindo",
    sector: "Agriculture / Industrial",
    description: "Multi-protocol sensor logger for agricultural and industrial applications. Custom PCB for SBC extension and sensor adapter. Supports MODBUS, 4–20 mA, and SDI-12 probes. Improved data collection efficiency by 20%.",
    hardware: ["Raspberry Pi", "Custom PCB"],
    protocols: ["UART", "MODBUS", "SDI-12"],
    connectivity: [],
    platforms: [],
    languages: ["C/C++", "Python"],
    tags: ["PCB Design", "4-20mA", "SDI-12", "Multi-sensor"],
    featured: false,
    year: 2022
  },
  {
    slug: "smart-hydroponics",
    title: "Smart Hydroponics Water System",
    company: "Heddow Steltz",
    sector: "Agriculture",
    description: "Full-stack IoT prototype for automated hydroponic water management. Designed custom PCB for Raspberry Pi extension with sensor modules and relay drivers. Reduced manual effort by 30%.",
    hardware: ["Raspberry Pi", "Custom PCB"],
    protocols: ["MQTT"],
    connectivity: ["WiFi"],
    platforms: ["Thingsboard"],
    languages: ["Python"],
    tags: ["PCB Design", "Relay Control", "Hydroponics", "Dashboard"],
    featured: false,
    year: 2021
  }
]
```

---

## Experience Timeline Data (for `data/experience.ts`)

```ts
export const experiences = [
  {
    company: "Noovoleum",
    role: "Embedded System Engineer",
    type: "Full-time",
    period: "July 2025 – Present",
    location: "Cimahi, Indonesia (Hybrid)",
    sector: "Bio-energy / Waste Management",
    description: "Full firmware lifecycle for the UCollect Box. Feature design, debugging, PCB design, OTA updates. Reduced critical system errors by ~25%."
  },
  {
    company: "Lifiot",
    role: "Freelance Firmware Engineer",
    type: "Part-time",
    period: "Feb 2026 – Present",
    location: "Dubai, UAE (Remote)",
    sector: "Construction Tools / IoT",
    description: "Designed SmartTag/Pod firmware architecture from ground up. Peripheral drivers, BLE stack, systematic debugging. Accelerated initial timeline by ~50%."
  },
  {
    company: "TransTRACK",
    role: "IoT Engineer",
    type: "Full-time",
    period: "Apr 2025 – Sep 2025",
    location: "Jakarta, Indonesia",
    sector: "Fleet Telematics",
    description: "Firmware development for Rally Car Fleet Tracking device. Cellular + satellite connectivity, GNSS integration, hardware prototyping."
  },
  {
    company: "Algatek Karbon Nusantara",
    role: "Freelance Embedded Engineer",
    type: "Part-time",
    period: "Jan 2025 – June 2025",
    location: "Indonesia (Remote)",
    sector: "Environmental / Algae Tech",
    description: "Hardware and firmware for CO₂ gas monitoring device. Accelerated timeline by ~50%."
  },
  {
    company: "eFishery",
    role: "Junior → Associate Firmware Engineer",
    type: "Full-time",
    period: "Dec 2022 – Feb 2025",
    location: "Bandung, Indonesia (Hybrid)",
    sector: "Aquaculture",
    description: "2+ years building production IoT devices for smart fish feeders, shrimp paddle monitoring, and water quality sensors. Azure IoT library, PCB design, field pilot testing."
  },
  {
    company: "PT. Eldepe Kalibrasi Instrumenindo",
    role: "Junior Embedded Engineer",
    type: "Full-time",
    period: "Mar 2022 – Oct 2022",
    location: "Jakarta, Indonesia (Hybrid)",
    sector: "Agriculture / Industrial",
    description: "Proof-of-concept IoT logger with multi-protocol sensor support (MODBUS, 4–20 mA, SDI-12). PCB design for SBC extension. 20% data collection efficiency gain."
  },
  {
    company: "Heddow Steltz",
    role: "Freelance IoT Developer",
    type: "Part-time",
    period: "Oct 2021 – Dec 2021",
    location: "Singapore (Remote)",
    sector: "Agriculture",
    description: "Smart hydroponics IoT prototype with custom PCB, sensor integration, relay drivers, Thingsboard dashboard. 30% operational effort reduction."
  },
  {
    company: "PT. XL Axiata Tbk",
    role: "IoT Developer Intern",
    type: "Internship",
    period: "July 2020 – Dec 2020",
    location: "Jakarta, Indonesia (Hybrid)",
    sector: "Telecommunications",
    description: "Developed WaletQu — an IoT device for automated swiftlet breeding. Multi-sensor integration, ESP32, MQTT, Thingsboard. 30% reduction in manual operations."
  }
]
```

---

## Certifications Data (for `data/about.ts`)
```ts
export const certifications = [
  {
    title: "Embedded System Programming On ARM Cortex-M3/M4 Processor",
    issuer: "Fastbit Embedded Brain Academy (Udemy)",
    year: 2024,
    credentialId: "UC-4548cb6f-9159-4081-85b9-95908ed02f51"
  },
  {
    title: "C++ Programming Beginner to Beyond",
    issuer: "Tim Buchalka's Learn Programming Academy (Udemy)",
    year: 2022,
    credentialId: "UC-d5506d53-038a-4be5-ab10-964ff046c606"
  },
  {
    title: "IoT Makers Development Program",
    issuer: "PT. XL Axiata, Tbk.",
    year: 2020,
    credentialId: "1li8sRkc0t4uwDElJsfkATnXFTN8yIn8U"
  }
]

export const education = {
  degree: "Bachelor's Degree in Electrical Engineering",
  university: "Tadulako University",
  location: "Palu, Indonesia",
  gpa: "3.5 / 4.0",
  activity: "Robotics team for annual competition"
}
```

---

## File Structure
```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # composes all sections
│   ├── globals.css
│   └── projects/[slug]/page.tsx    # project detail page
├── components/
│   ├── NavBar.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── ProjectCard.tsx
│       ├── SkillBadge.tsx
│       ├── FilterBar.tsx
│       └── TimelineItem.tsx
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   └── about.ts
├── content/projects/               # MDX write-ups
├── public/projects/                # project images (add later)
├── CLAUDE.md
└── next.config.ts
```

---

## Component Rules
- Server components by default. Add `"use client"` only for FilterBar and NavBar
- Use Next.js `<Image>` for all images; fallback to a dark placeholder if no image
- Smooth scroll: `html { scroll-behavior: smooth }` in globals.css
- Section IDs: `#skills` `#projects` `#experience` `#about` `#contact`
- FilterBar filters by `sector` OR `protocols` OR `tags`
- Project detail page at `/projects/[slug]` — show all metadata + MDX write-up
- No external UI component libraries — Tailwind only
- No database, no API routes, no auth — static data only