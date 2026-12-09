import {
  Project,
  WorkExperience,
  EducationModel,
  Skill,
  Certification,
} from "../models/portfolio.model";

export const PORTFOLIO_PROJECTS: Project[] = [
  {
  id: 'laezy-dashboard',
  title: 'Laezy Dashboard',
  category: 'Full Stack',
  description:
    'A self-hosted control room for my Raspberry Pis and the websites they host: health at a glance, one-press deploys and fixes from my phone, with a small AI model running on the Pi itself.',
  image: "app/images/portfolio/laezy-dashboard.svg",
  tags: ['Angular', 'TypeScript', 'Python', 'Flask', 'Raspberry Pi', 'Linux', 'Apache', 'Ollama', 'Local AI', 'PWA'],
  link: 'https://laezydashboard.com/about',
  details:
    'Laezy Dashboard runs on one of my Raspberry Pis and manages the others over SSH. Each Pi shows its temperature, load, memory, disk and services, and I can restart services, install updates or open a terminal in the browser. ' +
    'Websites deploy with one press, keep earlier versions for instant rollback, and get HTTPS certificates automatically. A log explorer searches and charts each site\'s traffic and errors, Splunk-style. ' +
    'A small language model (Qwen 3.5 through Ollama) runs locally on the Pi. It explains failed deploys, sums up visitors and writes a morning summary. When something breaks, it suggests a fix from a fixed list of safe actions, and nothing runs until I approve it. ' +
    'Angular 22 front end installable as an app, Flask API behind Apache, and sign-in with a password plus an authenticator code.',
},
  {
    id: "led-matrix-dashboard",
    title: "Smart LED Matrix Dashboard",
    category: "IoT & Embedded",
    description:
      "A Raspberry Pi–driven 128×64 LED display backed by a custom Flask API. It turns live aircraft, weather alerts, smart-home sensor events, notes and sports scores into an always-on ambient dashboard.",
    image: "/app/images/portfolio/led-matrix-dashboard.gif",
    tags: [
      "Python",
      "Flask",
      "Raspberry Pi",
      "REST API",
      "SQLite",
      "IoT",
      "Pillow",
      "systemd",
    ],
    details: `A two-part system: a Flask backend gathers data from public APIs and smart-home sensors, and a Raspberry Pi renders it on a 128×64 RGB LED matrix through a scene-based display engine.

The panel rotates through live aircraft overhead (airline, route, aircraft type and a radar view), weather and severe-weather alerts that take over the whole screen when something serious is issued, smart-home sensor events and doors left open, upcoming due dates with colour-coded countdowns, live cricket scores, and a daily joke and "on this day" fact when things are quiet. At night it dims and shows only the clock. A thermal receipt printer turns saved notes into physical printouts.

Under the hood, a scene manager drives a non-blocking animation loop with priority interrupts instead of blocking sleeps. Background polling uses caching, adaptive intervals and rate-limit awareness so the display keeps working when an upstream service fails, and restart-safe caching avoids wasting limited API quotas. It runs as a systemd service, with a single-instance lock to protect the hardware, and the server and display live on separate devices.`,
  },
{
  "id": "unifi-nfc-manager",
  "title": "NFC Smart Home Entry System",
  "category": "IoT & Home Automation",
  "description": "A custom hardware and software solution using a Raspberry Pi and PN532 NFC reader to securely arm and disarm a UniFi Dream Machine Pro alarm system, complete with a responsive Flask dashboard for real-time tag management.",
  "image": "app/images/portfolio/nfc-manager.svg",
  "tags": [
    "Raspberry Pi",
    "Python",
    "Flask",
    "Tailwind CSS",
    "UniFi API",
    "IoT",
    "Systemd"
  ],
  "details": "Engineered a physical access control system to interface directly with the UniFi Protect Alarm Manager. The backend runs as a continuous systemd daemon, polling entry sensor states (isBlockedByArmMode) to reliably determine the live system status. A lightweight Flask web application provides a mobile-responsive, Tailwind-styled UI for scanning, assigning, and revoking NFC tags on the fly without service interruptions, while also supporting custom HTTP webhook triggers for extensible home automation.",
  "githubLink": ""
},
  {
    id: "crud-webapp",
    title: "CRUD Web-app",
    category: "A Python Flask Web-app",
    image: "/app/images/portfolio/amdocs--600.png",
    description: "Python Flask Web Application",
    details:
      "Designed and developed a functional CRUD web application using Python Flask, SQLite, and SqlAlchemy. Incorporated features like update, delete and search, to increase efficiency of the team by 20%.",
    tags: ["web-app", "python", "Flask", "SQLite"],
  },
  {
    id: "portfolio-website",
    title: "amaykadakia.com",
    category: "Responsive Web page",
    image: "/app/images/portfolio/square-512x512.png",
    description: "Personal Portfolio Website",
    details:
      "This was a personal project, where I created this webpage that displays my portfolio. A fully responsive website showcasing my work and skills.",
    tags: ["Responsive", "HTML", "CSS", "Angular", "TypeScript"],
    link: "https://github.com/kadakiaamay02/amaykadakia.com",
  },
  {
    id: "binbuddy",
    title: "BinBuddy",
    category: "Multi-Platform Web-app",
    image: "/app/images/portfolio/BinBuddyLogo.png",
    description: "Garbage Truck Tracking Application",
    details:
      "BinBuddy is a Multi-Platform application built using Angular, Ionic framework and Mapbox that tracks the current location of a garbage truck and lets a home owner/resident know how far the truck is and also reminding them about the next day's trash pick-ups.",
    tags: ["Angular", "Ionic", "Google Firebase", "Mapbox"],
    link: "https://blog.uta.edu/cseseniordesign/2022/06/22/bin-buddy/",
  },
  {
    id: "thermi",
    title: "Thermi",
    category: "iOS application",
    image: "/app/images/portfolio/thermi.png",
    description: "Energy-Saving Tips Application",
    details:
      "Provides users with energy-saving tips and suggestions based on the user's outside, inside, and desired temperatures. 3rd place winner at IBM Good Tech Scholars program.",
    tags: ["IBM", "iOS", "Swift"],
    link: "https://github.com/kadakiaamay02/IBM-Good-Tech-Scholars-Program",
  },
  {
    id: "mavs-abroad",
    title: "Mavs Abroad",
    category: "Progressive Web-app",
    image: "/app/images/portfolio/uta.png",
    description: "Study Abroad Itinerary App",
    details:
      "Developed a PWA that lets the students of UT Arlington's study abroad communications class travelling to Japan view the itinerary and play audios of basic Japanese translations in offline mode. This PWA was chosen to be used by the UTA's Study abroad team among 5 other teams that worked on this application.",
    tags: ["PWA", "Drupal", "JavaScript"],
    link: "https://github.com/shubshres/CSE-3311-Team-4",
  },
  {
    id: "financialwise",
    title: "FinancialWise",
    category: "Android application",
    image: "/app/images/portfolio/fw.png",
    description: "Personal Expense Management App",
    details:
      "Created a completely functional android application for personal expense management app to follow the 50/30/20 budgeting rule. Integrated the application with Firebase data systems.",
    tags: ["Android", "Firebase", "Java"],
    link: "https://github.com/kadakiaamay02/FinacialWise",
  },
];

export const EXPERIENCE_DATA: WorkExperience[] = [
  {
    company: "Fidelity Investments",
    role: "Senior Frontend Developer",
    period: "October 2025 - Present",
    description: [
      "Responsible for maintaining an enterprise-wide Angular monorepo used across multiple business units, ensuring code quality, consistency, and seamless integration of new features and updates.",
      "Led frontend development efforts for strategic initiatives partnering with Product, Design, and engineering teams to deliver complex user experiences and integrations.",
      "Designed and implemented reusable platform capabilities, including custom state management/store solutions, feature flag integrations, request interception frameworks, and shared application infrastructure.",
      "Modernized Angular application architecture by driving adoption of standalone components and updating code generation tooling to align with latest Angular standards and best practices.",
      "Enhanced developer productivity through onboarding automation, application scaffolding improvements, schema library updates, and support for numerous API and application integrations.",
      "Developed and documented foundational platform services, including Interceptor integrations, SharedCoreHostService enhancements, and experience configuration frameworks used across multiple applications.",
      "Championed code quality and engineering excellence by authoring custom linting rules, improving test standards, conducting extensive peer reviews, and contributing hundreds of merged pull requests.",
      "Built tooling and automation solutions including Jenkins build failure notifications, long-lived branch monitoring, PR scoring enhancements, and CI/CD workflow improvements.",
      "Delivered accessibility improvements, navigation integrations, content management integrations, and responsive UI implementations for customer-facing applications.",
      "Provided technical consulting and architectural guidance to development teams on platform integrations, cloud application patterns, feature implementations, and frontend best practices.",
      "Recognized as a trusted cross-functional contributor, frequently selected to lead ambiguous initiatives, unblock teams, and drive delivery across multiple concurrent workstreams.",
      "Mentored early-career associates, supported internship and mentorship programs, and actively contributed to engineering community initiatives through code reviews, office hours, and technical knowledge sharing.",
      "Impact over January - June 2026: Delivered 64 completed stories and approximately 150 story points across key platform and product initiatives. Authored 127+ merged pull requests and reviewed 295+ pull requests, ranking among the top code reviewers on the team. Contributed 16-18% of team delivery capacity while supporting multiple enterprise teams and product areas simultaneously."
    ],
  },
  {
    company: "Fidelity Investments",
    role: "Full-stack Engineer",
    period: "July 2024 - October 2025",
    description: [
      "Architected and designed a scalable, modular Angular application to streamline the participant verification process, incorporating best practices for front-end development, component-driven architecture, and performance optimization.",
      "Integrated GraphQL with Apollo to enable efficient and flexible data retrieval, reducing API response times and improving overall application responsiveness.",
      "Facilitated and supported production deployments, ensuring smooth rollouts and providing post-installation support to address any issues or optimizations.",
    ],
  },
  {
    company: "Fidelity Investments",
    role: "Associate Software Engineer",
    period: "January 2023 - June 2024",
    description: [
      "Contributed to an Agile team developing an Angular application integrated with a Java API, aimed at enhancing Fidelity's customer service capabilities for improved customer satisfaction.",
      "Implemented E2E tests and unit tests using Playwright and Jasmine Karma to ensure application functionality.",
      "Actively participated in cross-functional collaboration, gathering and advocating user feedback to drive continuous improvement and align technical solutions with business product goals.",
    ],
  },
  {
    company: "Amdocs, Inc. - AT&T",
    role: "Software Engineer Intern",
    period: "June 2022 - August 2022",
    description: [
      "Designed and developed a functional CRUD web application using Python Flask, SQLite, and SQLAlchemy. Incorporated features like update, delete and search to increase efficiency of the team by 20%.",
    ],
  },
  {
    company: "IBM Good Tech Scholars Program",
    role: "Participant - 3rd Place Winner",
    period: "May 2021 - June 2021",
    description: ["Project: Thermi"],
  },
];

export const EDUCATION_DATA: EducationModel[] = [
  {
    school: "Georgia Institute of Technology",
    degree: "Master of Science in Computer Science",
    period: "January 2024 - Present",
    description: ["Specialization: Artificial Intelligence"],
  },
  {
    school: "University of Texas at Arlington",
    degree: "Bachelor of Science in Computer Science",
    period: "August 2021 - December 2022",
    description: [
      "Operating Systems, Linear Algebra, Computer Networks, Introduction to Software Engineering, Object-Oriented Software Engineering, Databases, Professional Practices, Programming Languages, Software Project Management, Software Design Patterns, Information Security, Artificial Intelligence, Software Testing and Maintenance, Graphics",
    ],
  },
  {
    school: "Ohlone College",
    degree: "",
    period: "August 2018 - August 2020",
    description: [
      "Introduction to Programming in C++, Introduction to Programming in Java, Object-Oriented Programming in C++, Programming with Data Structures, Discrete Structures, Unix/Linux, Assembly Language Programming",
    ],
  },
];

export const SKILLS_DATA: Skill[] = [
  { name: "Angular", category: "Frontend" },
  { name: "Nx", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Ionic", category: "Frontend" },

  { name: "Java", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "C++", category: "Backend" },
  { name: "C", category: "Backend" },

  { name: "MySQL Workbench", category: "Data" },
  { name: "SQLite", category: "Data" },
  { name: "SQLAlchemy", category: "Data" },

  { name: "AWS", category: "Cloud & DevOps" },
  { name: "Azure", category: "Cloud & DevOps" },
  { name: "Jenkins", category: "Cloud & DevOps" },
  { name: "Linux", category: "Cloud & DevOps" },

  { name: "Playwright", category: "Testing & tools" },
  { name: "Figma", category: "Testing & tools" },
  { name: "Android Studio", category: "Testing & tools" },
  { name: "Drupal", category: "Testing & tools" },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    organization: "HackerRank",
    certifications: [
      { title: "Angular (Intermediate)", link: "https://www.hackerrank.com/certificates/iframe/173a01159fc7" },
      { title: "Angular (Basic)", link: "https://www.hackerrank.com/certificates/iframe/a113a598493b" },
      { title: "Python (Basic)", link: "https://www.hackerrank.com/certificates/iframe/8ddc26928670" },
      { title: "SQL (Intermediate)", link: "https://www.hackerrank.com/certificates/iframe/95eea452a2c1" },
      { title: "SQL (Basic)", link: "https://www.hackerrank.com/certificates/iframe/622f360efcc2" },
    ],
  },
  {
    organization: "IBM",
    certifications: [
      { title: "Cloud Essentials", link: "https://www.credly.com/badges/ea499b1a-a793-4199-9f64-f265492a4c87" },
      { title: "Enterprise Design Thinking Practitioner", link: "https://www.credly.com/badges/39810390-5c43-41cf-89bf-03a3b105ede9" },
      { title: "Working in a Digital World: Professional Skills", link: "https://www.credly.com/badges/3dea4d27-2822-4011-a055-375f2a933e10" },
    ],
  },
];