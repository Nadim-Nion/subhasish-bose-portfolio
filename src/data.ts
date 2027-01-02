import certificateImage from "../src/assets/certificate.webp";
import talk from "./assets/BCU1.webp";
import lab from "./assets/BCU2.1.webp";
import group from "./assets/BCU3.webp";
import library from "./assets/BCU4.webp";
import subhasishDP from "./assets/subhasish-dp.webp";
import control from "./assets/Synergy1.webp";
import team from "./assets/Synergy2.webp";
import panel from "./assets/Synergy3.webp";
import board from "./assets/test.webp";
import type { Job } from "./types";

export const photos = [
  [subhasishDP, "Subhasish Bose", "Birmingham"],
  [library, "University library", "Birmingham"],
  [board, "Distribution board testing", "Singapore"],
  [talk, "Classroom presentation", "Birmingham"],
  [control, "Control room briefing", "Singapore"],
  [group, "Project discussion", "Birmingham"],
  [panel, "Switchgear inspection", "Singapore"],
  [lab, "Computer lab", "Birmingham"],
  [team, "National Heart Centre team visit", "Singapore"],
];
export const menu = [
  "Work",
  "Experience",
  "Education",
  "Certificates",
  "Gallery",
  "Contact",
];
export const work = [
  [
    "Motor control",
    "A starter without a neutral",
    "At Trelawny, I designed and assembled a three-phase, 415 V star-delta starter for industrial machinery. The design paired a power supply without a neutral conductor with 110 V push-button controls. I also built and tested solid-state starters for three supply voltages.",
  ],
  [
    "Interaction design",
    "From user flow to dashboard",
    "At EPaathshalaBD, I translate research on how people use learning products into screen flows. I sketch wireframes, test ideas in prototypes and build reusable interface components for websites, apps and dashboards.",
  ],
  [
    "Energy research",
    "Renewable energy in Bangladesh",
    "My MSc dissertation examined the role of renewable energy in Bangladesh. It brought a project management perspective to a question I had encountered in maintenance work — how do we plan for the power that buildings and their users need?",
  ],
];

// export const jobs = [
//   [
//     "2025 – Present",
//     "UX/UI Designer",
//     "EPaathshalaBD · Bangladesh",
//     "I research user needs and develop prototypes and design systems for digital learning products.",
//   ],
//   [
//     "2021 – 2025",
//     "Design & Development Engineer",
//     "Trelawny SPT Ltd · United Kingdom",
//     "I took control panels from schematics through assembly and commissioning, including variable-frequency drives for grinders and battery-powered motion controls.",
//   ],
//   [
//     "2016 – 2020",
//     "IT Support Specialist",
//     "Bangladesh Institute of Design and Development",
//     "I supported desktops, servers and networks, and planned maintenance for backup power and fire protection systems.",
//   ],
//   [
//     "2013 – 2016",
//     "Electrical Technical Officer",
//     "Synergy FM International · Singapore",
//     "I coordinated preventive maintenance for building controls, transformers and generators. Our planned maintenance KPI rose from 60% to 85%.",
//   ],
//   [
//     "2013",
//     "Hardware Engineer",
//     "Smart Technologies BD · Bangladesh",
//     "I assembled computers and servers, configured networks and supported uninterruptible power supplies.",
//   ],
// ];

export const jobs: Job[] = [
  {
    duration: "2025 – Present",
    position: "UX/UI Designer",
    company: "EPaathshalaBD",
    location: "Bangladesh",
    responsibilities: [
      "Research user needs for digital learning products.",
      "Develop prototypes for digital learning products.",
      "Create design systems for digital learning products.",
    ],
  },
  {
    duration: "2021 – 2025",
    position: "Design & Development Engineer",
    company: "Trelawny SPT Ltd",
    location: "United Kingdom",
    responsibilities: [
      "Developed control panels from electrical schematics.",
      "Assembled electrical control panels.",
      "Commissioned control panels.",
      "Worked with variable-frequency drives for grinders.",
      "Developed battery-powered motion controls.",
    ],
  },
  {
    duration: "2016 – 2020",
    position: "IT Support Specialist",
    company: "Bangladesh Institute of Design and Development",
    location: "Bangladesh",
    responsibilities: [
      "Provided technical support for desktop computers.",
      "Supported server infrastructure.",
      "Provided network support.",
      "Planned maintenance for backup power systems.",
      "Planned maintenance for fire protection systems.",
    ],
  },
  {
    duration: "2013 – 2016",
    position: "Electrical Technical Officer",
    company: "Synergy FM International",
    location: "Singapore",
    responsibilities: [
      "Coordinated preventive maintenance for building controls.",
      "Coordinated preventive maintenance for transformers.",
      "Coordinated preventive maintenance for generators.",
      "Contributed to improving the planned maintenance KPI from 60% to 85%.",
    ],
  },
  {
    duration: "2013",
    position: "Hardware Engineer",
    company: "Smart Technologies BD",
    location: "Bangladesh",
    responsibilities: [
      "Assembled desktop computers.",
      "Assembled servers.",
      "Configured computer networks.",
      "Provided technical support for uninterruptible power supplies.",
    ],
  },
];

export const degrees = [
  [
    "2020 – 2021",
    "MSc in Project Management",
    "Birmingham City University · United Kingdom",
    "Dissertation — Determination of the Role of Renewable Energy in Bangladesh",
  ],
  [
    "Fall 2010",
    "BSc in Electrical & Electronic Engineering",
    "University of Asia Pacific · Dhaka",
    "Project — Smart Home Automation Using Microcontroller",
  ],
];

export const certificates = [
  {
    id: "professional-ux-ui-design",
    title: "Professional UX/UI Design",
    issuer: "Creative IT Institute",
    type: "Certificate of Recognition",
    grade: "A",
    duration: "13 May – 20 September 2026",
    issuedDate: "31 December 2026",
    image: certificateImage,
    description:
      "Successfully completed professional training in UX/UI Design at Creative IT Institute, achieving Grade A.",
  },
];
