import { Icons } from "@/components/icons";
import {
  ZapIcon,
  ShieldIcon,
  CpuIcon,
  RadioIcon,
  GaugeIcon,
  CloudIcon,
} from "lucide-react";

export const BLUR_FADE_DELAY = 0.15;

export const siteConfig = {
  name: "Rekeni",
  description:
    "Hardware for every system — automotive, access, security, energy, and industrial. Design, connect, and operate any device from one platform.",
  cta: "Talk to us",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  keywords: [
    "Rekeni",
    "hardware platform",
    "automotive IoT",
    "access control",
    "security systems",
    "energy hardware",
    "industrial IoT",
    "embedded hardware",
  ],
  links: {
    email: "support@servly.app",
    twitter: "https://x.com/servly_app",
    discord: "https://discord.gg/servly",
    github: "https://github.com/servlyapp",
    instagram: "https://instagram.com/servly_app",
    linkedin: "https://www.linkedin.com/company/servlyapp",
  },
  hero: {
    title: "Hardware for every system.",
    titleExt: "",
    description:
      "From boards to fleets — automotive, access, security, energy, and whatever you ship next.",
    cta: "Talk to us",
    ctaDescription: "Open the dashboard when you're ready.",
  },
  taglines: {
    primary: "Hardware for every system.",
    secondary:
      "Automotive, access, security, energy, industrial — one stack from board to cloud.",
    alternatives: [
      "Build any device.",
      "From silicon to fleet.",
    ],
  },
  valueProps: [
    {
      headline: "Automotive",
      description: "Vehicle systems, fleets, and edge control that stay online.",
    },
    {
      headline: "Access & security",
      description: "Gates, credentials, cameras — one control plane.",
    },
    {
      headline: "Energy & industrial",
      description: "Meters, loads, and plant hardware on the same stack.",
    },
  ],
  whyServly: [
    "Smart relays, meters, hubs, and sensors in one line",
    "Cloud portal with live device state and history",
    "Outbound MQTT / WSS—devices dial out, not in",
    "Energy monitoring and per-circuit control",
    "Multi-site workspaces for homes and buildings",
    "Fast provisioning: hotspot → WiFi → online",
    "Hardware + software designed as one product",
    "Built for the next generation of connected spaces",
  ],
  benefits: {
    soloFounders: {
      pain: "Smart hardware stacks feel fragmented and brittle",
      solution:
        "Start with production-ready devices and a portal that already talks to them.",
    },
    smallTeams: {
      pain: "Every site means a custom install nightmare",
      solution: "Same hardware, same cloud, repeatable provisioning.",
    },
    agencies: {
      pain: "Clients want IoT without owning five vendor portals",
      solution: "One Rekeni workspace across homes, offices, and buildings.",
    },
  },
  features: [
    {
      name: "Smart Relays & Loads",
      description:
        "Single- and dual-channel relays for gates, geysers, pumps, and lights—control any circuit from the portal.",
      icon: <ZapIcon className="h-6 w-6" />,
    },
    {
      name: "Energy Intelligence",
      description:
        "CT clamps, smart meters, and breakers with live metering so you see every watt and act on it.",
      icon: <GaugeIcon className="h-6 w-6" />,
    },
    {
      name: "Hubs & Gateways",
      description:
        "Central hubs that bridge WiFi, Zigbee, and Ethernet—your site's nerve center.",
      icon: <RadioIcon className="h-6 w-6" />,
    },
    {
      name: "Cloud Control Plane",
      description:
        "One dashboard for devices, sites, and teams. History, live state, and remote actions in seconds.",
      icon: <CloudIcon className="h-6 w-6" />,
    },
    {
      name: "Edge Firmware",
      description:
        "Purpose-built firmware that provisions fast, reconnects resiliently, and speaks modern MQTT.",
      icon: <CpuIcon className="h-6 w-6" />,
    },
    {
      name: "Secure Workspaces",
      description:
        "Invite your team, isolate sites, and keep access tight with roles and recovery-aware accounts.",
      icon: <ShieldIcon className="h-6 w-6" />,
    },
  ],
  pricing: [
    {
      name: "Starter",
      price: { monthly: "$0", yearly: "$0" },
      frequency: { monthly: "month", yearly: "year" },
      description: "Perfect for a first site and early hardware tests.",
      features: [
        "1 site / workspace",
        "Up to 5 devices",
        "Live device status",
        "Community support",
        "1 team member",
      ],
      cta: "Start Free",
    },
    {
      name: "Pro",
      price: { monthly: "$29", yearly: "$290" },
      frequency: { monthly: "month", yearly: "year" },
      description: "For homes, workshops, and small buildings.",
      features: [
        "5 sites",
        "Up to 50 devices",
        "Energy history & alerts",
        "Email support",
        "5 team members",
        "Remote control & schedules",
        "Priority firmware updates",
      ],
      popular: true,
      cta: "Get Pro",
    },
    {
      name: "Team",
      price: { monthly: "$99", yearly: "$990" },
      frequency: { monthly: "month", yearly: "year" },
      description: "For integrators and multi-site operators.",
      features: [
        "25 sites",
        "Up to 500 devices",
        "Fleet provisioning",
        "Priority support",
        "20 team members",
        "Advanced energy analytics",
        "SSO integration",
        "Audit logs",
      ],
      cta: "Get Team",
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      frequency: { monthly: "", yearly: "" },
      description: "For campuses, utilities, and regulated deployments.",
      features: [
        "Unlimited sites & devices",
        "Dedicated support",
        "Custom SLA",
        "On-prem / private broker",
        "Custom integrations",
        "Training & onboarding",
        "Hardware volume programs",
      ],
      enterprise: true,
      cta: "Contact Sales",
    },
  ],
  footer: {
    socialLinks: [
      {
        icon: <Icons.github className="h-5 w-5" />,
        url: "https://github.com/servlyapp",
      },
      {
        icon: <Icons.instagram className="h-5 w-5" />,
        url: "https://instagram.com/servly_app",
      },
      {
        icon: <Icons.linkedin className="h-5 w-5" />,
        url: "https://www.linkedin.com/company/servlyapp",
      },
    ],
    links: [
      { text: "Products", url: "/products" },
      { text: "Solutions", url: "/solutions" },
      { text: "Platform", url: "/platform" },
      { text: "Docs", url: "/docs" },
      { text: "About", url: "/about" },
      { text: "Support", url: "/support" },
      { text: "Legal", url: "https://legal.servly.app/terms" },
      {
        text: "Contact",
        url: `https://mail.google.com/mail/?view=cm&fs=1&to=support@servly.app&su=Product%20Inquiry%20-%20Rekeni%20Hardware&body=Hi%20Rekeni%20Team%2C%0A%0AI%20am%20reaching%20out%20to%20learn%20more%20about%20your%20next-generation%20hardware%20platform.%0A%0AThank%20you%2C`,
      },
    ],
    bottomText: "© Rekeni. All rights reserved.",
    brandText: "",
  },
  testimonials: [
    {
      id: 1,
      text: "We swapped three vendor apps for Rekeni. Relays and meters came online in minutes and energy data finally matched reality.",
      name: "Sarah Chen",
      company: "Facilities Lead at TechCorp",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      text: "Provisioning across twelve sites used to take days. With Rekeni hardware, our team repeats the same flow every time.",
      name: "Marcus Johnson",
      company: "Integrations Engineer at BuildCo",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      text: "The cloud control plane is sharp—live state, remote switching, and history without babysitting the LAN.",
      name: "Emily Rodriguez",
      company: "Product Lead at HomeOS",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      text: "We unified breakers, plugs, and sensors under one workspace. Our design system for buildings finally has a hardware spine.",
      name: "Jordan Lee",
      company: "Ops Lead, Fortune 500 Campus",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60",
    },
  ],
  internalBeta: {
    cta: "Talk to us",
    ctaDescription: "Open the dashboard when you're ready.",
  },
};

export type SiteConfig = typeof siteConfig;
