export type SkillIcon =
  | "cpu"
  | "layers"
  | "antenna"
  | "wifi"
  | "cloud"
  | "code";

export interface SkillGroup {
  category: string;
  icon: SkillIcon;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "MCUs & Platforms",
    icon: "cpu",
    items: [
      "ESP32 / ESP-IDF",
      "STM32 (F1/F4/L)",
      "Nordic nRF52",
      "ATmega / Arduino",
      "Raspberry Pi",
      "Embedded Linux",
    ],
  },
  {
    category: "RTOS & Frameworks",
    icon: "layers",
    items: [
      "FreeRTOS",
      "Zephyr RTOS",
      "PlatformIO",
      "nRF Connect SDK",
      "STM32Cube",
      "LVGL",
      "Arduino",
    ],
  },
  {
    category: "Communication Protocols",
    icon: "antenna",
    items: [
      "UART / USART",
      "SPI",
      "I2C",
      "MODBUS RTU",
      "RS-232 / RS-485",
      "4–20 mA",
      "SDI-12",
      "TCP/IP",
      "MQTT",
      "HTTP",
    ],
  },
  {
    category: "Wireless & Connectivity",
    icon: "wifi",
    items: [
      "WiFi",
      "BLE 5.0",
      "LoRa / LoRaWAN",
      "Cellular (4G/LTE)",
      "GNSS / GPS",
      "Satellite",
    ],
  },
  {
    category: "IoT Platforms & Cloud",
    icon: "cloud",
    items: ["AWS IoT", "Azure IoT Hub", "Thingsboard", "Node-RED"],
  },
  {
    category: "Languages & Tools",
    icon: "code",
    items: [
      "C",
      "C++",
      "Python",
      "KiCad",
      "EasyEDA",
      "Git",
      "Docker",
      "ROS2",
      "OpenCV / YOLO",
    ],
  },
];
