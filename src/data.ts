import library from "./assets/BCU4.webp";
import lab from "./assets/BCU2.1.webp";
import talk from "./assets/BCU1.webp";
import group from "./assets/BCU3.webp";
import team from "./assets/Synergy2.webp";
import board from "./assets/test.webp";
import control from "./assets/Synergy1.webp";
import panel from "./assets/Synergy3.webp";
export const photos = [
  [library, "University library", "Birmingham"],
  [board, "Distribution board testing", "Singapore"],
  [talk, "Classroom presentation", "Birmingham"],
  [control, "Control room briefing", "Singapore"],
  [group, "Project discussion", "Birmingham"],
  [panel, "Switchgear inspection", "Singapore"],
  [lab, "Computer lab", "Birmingham"],
  [team, "National Heart Centre team visit", "Singapore"],
];
export const menu = ["Work", "Experience", "Education", "Gallery"];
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

/* export const jobs = [
  [
    "February 2025 – Present",
    "UX/UI Designer",
    "EPaathshalaBD · Bangladesh",
    "I research user needs and develop prototypes and design systems for digital learning products.",
  ],
  [
    "June 2021 – January 2025",
    "Design & Development Engineer",
    "Trelawny SPT Ltd · United Kingdom",
    "I took control panels from schematics through assembly and commissioning, including variable-frequency drives for grinders and battery-powered motion controls.",
  ],
  [
    "April 2016 – December 2019",
    "Automation & IT Support Specialist",
    "Bangladesh Institute of Design and Development (BIDD) · Bangladesh",
    "I supported desktops, servers and networks, and planned maintenance for backup power and fire protection systems.",
  ],
  [
    "October 2013 – February 2016",
    "Electrical Technical Officer",
    "Synergy FM International Pte Ltd. · Singapore",
    "I coordinated preventive maintenance for building controls, transformers and generators. Our planned maintenance KPI rose from 60% to 85%.",
  ],
  [
    "April 2011 - June 2013",
    "Hardware Engineer",
    "Smart Technologies BD · Bangladesh",
    "I assembled computers and servers, configured networks and supported uninterruptible power supplies.",
  ],
]; */

export const jobs = [
  {
    duration: "February 2025 – Present",
    position: "UX/UI Designer",
    company: "EPaathshalaBD",
    location: "Bangladesh",
    responsibilities: [
      "Conduct qualitative and quantitative user research to understand user behaviour, needs and usability challenges.",
      "Design engaging landing pages and responsive websites to enhance user experience.",
      "Develop intuitive mobile application interfaces and dashboards using user-centred design principles.",
      "Create user flows, wireframes and interactive prototypes to communicate design concepts.",
      "Develop and maintain reusable design systems to ensure visual consistency across digital products.",
      "Collaborate with team members to improve accessibility, usability and overall product experience.",
      "Translate user and business requirements into practical interface design solutions.",
    ],
  },
  {
    duration: "June 2021 – January 2025",
    position: "Design & Development Engineer (R&D)",
    company: "Trelawny SPT Ltd.",
    location: "United Kingdom",
    responsibilities: [
      "Led the assembly and development of electrical products, control panels and industrial machinery, including star-delta starters, solid-state starters, floor scrapers and variable-frequency drive (VFD) systems.",
      "Designed electrical schematics, developed prototypes and implemented control systems from concept through final delivery.",
      "Conducted research and development of electronic circuits, component integration, system testing and commissioning.",
      "Interpreted technical drawings, wiring diagrams and work instructions for the accurate assembly of 415V, 230V and 110V control systems.",
      "Assembled and tested motor starters, VFD panels and integrated control systems for single-phase and three-phase applications.",
      "Managed inventory, product lifecycle activities, ICF documentation and the preparation of operation and maintenance manuals.",
      "Investigated and resolved customer-reported and internal quality issues.",
      "Supported preventive maintenance, continuous engineering improvements and product development initiatives.",
    ],
  },
  {
    duration: "April 2016 – December 2019",
    position: "Automation & IT Support Specialist",
    company: "Bangladesh Institute of Design and Development (BIDD)",
    location: "Bangladesh",
    responsibilities: [
      "Planned and managed maintenance operations for electrical systems, generators, uninterruptible power supplies (UPS), servers and fire protection systems.",
      "Led project planning, cost estimation, risk management and key performance indicator (KPI) tracking.",
      "Maintained three generators with capacities ranging from 500 kVA to 1,000 kVA.",
      "Managed online UPS systems ranging from 50 kVA to 200 kVA and their associated battery banks.",
      "Managed IT infrastructure, servers, local area networks (LAN), internet services and cybersecurity backups.",
      "Performed preventive maintenance of electrical and extra-low voltage (ELV) systems.",
      "Maintained fire protection infrastructure, including sprinklers, hydrants and fire alarm panels.",
      "Provided technical training to team members and served as a technical lead for maintenance and networking activities.",
    ],
  },
  {
    duration: "October 2013 – February 2016",
    position: "Electrical Technical Officer",
    company: "Synergy FM International Pte Ltd.",
    location: "Singapore",
    responsibilities: [
      "Managed preventive maintenance of electrical systems, transformers, generators and uninterruptible power supplies (UPS).",
      "Maintained building management systems (BMS), public address systems, CCTV, access control and extra-low voltage (ELV) systems.",
      "Planned and monitored maintenance projects and improved the planned maintenance KPI from 60% to 85%.",
      "Interpreted electrical drawings and installed switchboards, control panels and electrical wiring systems.",
      "Troubleshot and maintained building automation systems, programmable logic controllers (PLC) and motion control systems.",
      "Supported networking infrastructure and identified technical faults affecting building operations.",
      "Ensured compliance with electrical inspections across orange, blue, green and progressive inspection phases.",
      "Participated in fire drill activities and supported operational safety requirements.",
    ],
  },
  {
    duration: "April 2011 – June 2013",
    position: "Hardware Engineer",
    company: "Smart Technologies BD Ltd.",
    location: "Bangladesh",
    responsibilities: [
      "Installed and configured networking components, including switches, routers, firewalls and wireless systems.",
      "Configured subnetting, TCP/IP protocols, LAN/WAN infrastructure, servers and cloud-based systems.",
      "Installed and maintained online UPS systems with capacities ranging from 50 kVA to 500 kVA.",
      "Installed, maintained and troubleshot electrical and electronic components.",
      "Assembled and configured desktop computers, servers and IT hardware.",
      "Provided software installation, hardware troubleshooting and technical support.",
      "Managed government and non-government tender projects involving IT and networking infrastructure.",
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
