export type Product = {
  name: string;
  category: string;
  description: string;
  availability: string;
  specs: string;
  accent: string;
  tint: string;
};

export const products: Product[] = [
  {
    name: "Smart Relay Mini",
    category: "Control",
    description:
      "Single-channel load control that fits a switch box. No neutral required. Joins the mesh and reports live state to the portal.",
    availability: "Beta",
    specs: "Zigbee 3.0 · 10A · 45×45mm",
    accent: "#10b981",
    tint: "rgba(16,185,129,0.08)",
  },
  {
    name: "Climate Sensor",
    category: "Sense",
    description:
      "Temperature, humidity, and air quality in one module. Two-year battery life with magnetic mount for quick placement.",
    availability: "Available",
    specs: "Thread · CR2032 · ±0.1°C",
    accent: "#0ea5e9",
    tint: "rgba(14,165,233,0.08)",
  },
  {
    name: "Vision Hub",
    category: "Security",
    description:
      "4K camera with on-device person detection. Local AI — no cloud subscription, no footage rent to someone else's servers.",
    availability: "Available",
    specs: "Wi-Fi 6 · IR night · microSD",
    accent: "#8b5cf6",
    tint: "rgba(139,92,246,0.09)",
  },
  {
    name: "Energy Monitor",
    category: "Energy",
    description:
      "Clamp-on CT metering for every circuit in the board. Live kWh and cost so operators act before the bill arrives.",
    availability: "Available",
    specs: "Wi-Fi · 100A · kWh logging",
    accent: "#f59e0b",
    tint: "rgba(245,158,11,0.09)",
  },
  {
    name: "Flow Sensor",
    category: "Industrial",
    description:
      "Leak detection and usage tracking for pipes. Optional shutoff valve for automated response when flow looks wrong.",
    availability: "Beta",
    specs: 'LoRa · IP68 · ½"–1"',
    accent: "#06b6d4",
    tint: "rgba(6,182,212,0.09)",
  },
  {
    name: "Rekeni Hub",
    category: "Core",
    description:
      "Edge brain for the mesh — Zigbee, Thread, BLE, and Wi-Fi in one unit. Runs local automations and bridges to the cloud.",
    availability: "Available",
    specs: "Multi-radio · 2GB RAM",
    accent: "#059669",
    tint: "rgba(5,150,105,0.1)",
  },
  {
    name: "IR Blaster",
    category: "Control",
    description:
      "Learn any IR remote in one tap. Drive TVs, AC, and fans from scenes and the portal without line-of-sight babysitting.",
    availability: "Available",
    specs: "Wi-Fi · 360° · 10m",
    accent: "#10b981",
    tint: "rgba(16,185,129,0.08)",
  },
  {
    name: "Motion Sensor",
    category: "Sense",
    description:
      "PIR plus mmWave presence. Knows occupied rooms even when people sit still — fewer false empties, better automation.",
    availability: "Available",
    specs: "Zigbee · 8m · ceiling",
    accent: "#0ea5e9",
    tint: "rgba(14,165,233,0.08)",
  },
  {
    name: "Door Sensor",
    category: "Access",
    description:
      "Magnetic contact for doors, windows, and gates. Instant open/close events into the same access and security workflows.",
    availability: "Available",
    specs: "Zigbee · CR2450 · 3yr",
    accent: "#f59e0b",
    tint: "rgba(245,158,11,0.09)",
  },
];
