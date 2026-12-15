import type { ComponentType } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import FiverrIcon from "./components/common/FiverrIcon";

export const PERSONAL_INFO = {
  name: "Dhiraj Harwani",
  email: "harwanidhiraj23@gmail.com",
  phone: "+918849892389",
  title: "Full Stack Developer",
  location: "Rajkot, India",
  timezone: "IST (UTC+5:30)",
  availability: "Available for Full-Time & Freelance",
  fiverrUrl: "https://www.fiverr.com/dhiraj_harwani",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Dhiraj_Harwani_Full_Stack_Developer.pdf",
  summary:
    "Full Stack Developer with 4+ years of experience building scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js), Shopify and Laravel. Experienced in developing custom Shopify themes, Shopify app development, Checkout Extensibility, Shopify Functions, and REST APIs. Proficient in JavaScript, TypeScript, React.js, Next.js, Nest.js, and modern frontend development with a strong focus on performance, scalability, and clean code.",
} as const;

export interface FreelanceService {
  title: string;
  description: string;
  deliverables: string[];
  tags: string[];
}

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    title: "Shopify Store & Theme Development",
    description:
      "Custom Shopify themes, reusable Liquid sections, and responsive storefront experiences tailored to your brand and conversion goals.",
    deliverables: [
      "Custom Liquid sections & theme customization",
      "Storefront UX & third-party app integrations",
      "Speed optimization & mobile responsiveness",
    ],
    tags: ["Shopify", "Liquid", "Theme CLI", "Tailwind CSS"],
  },
  {
    title: "Shopify Apps & Checkout Extensibility",
    description:
      "Embedded Shopify apps, custom checkout validation/rules, and automated merchant workflows built with modern Shopify APIs.",
    deliverables: [
      "Embedded React + Shopify Polaris apps",
      "Shopify Functions & Checkout UI Extensions",
      "Admin Metafields, GraphQL/REST APIs & Webhooks",
    ],
    tags: ["Shopify Functions", "Polaris", "Checkout UI", "Webhooks"],
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "End-to-end scalable SaaS platforms, dashboards, and REST/real-time backends using MERN, Next.js, Nest.js, or Laravel.",
    deliverables: [
      "React.js / Next.js responsive frontend architecture",
      "Node.js, Express.js, Nest.js, or Laravel backends",
      "PostgreSQL / MongoDB / MySQL schema & JWT auth",
    ],
    tags: ["React.js", "Next.js", "Node.js", "Nest.js", "Laravel"],
  },
  {
    title: "API Integrations, Bug Fixes & Upgrades",
    description:
      "Quick-turnaround debugging, payment gateway integrations, dependency upgrades, and performance tuning for existing codebases.",
    deliverables: [
      "Payment gateways & third-party REST API integration",
      "Frontend load-time & database query optimization",
      "Legacy dependency upgrades & clean refactoring",
    ],
    tags: ["REST APIs", "Socket.io", "TypeScript", "Optimization"],
  },
];

export const PROJECT_INQUIRY_TYPES: string[] = [
  "Shopify Store / Theme",
  "Shopify App / Checkout",
  "Full-Stack Web App",
  "Bug Fix / Optimization",
  "Full-Time / Retainer",
];

export interface EngineeringPillar {
  title: string;
  description: string;
  tags: string[];
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    title: "Full-Stack Architecture",
    description:
      "Designing modular React, Next.js, Node.js, Nest.js, and Laravel applications with reusable component systems and clean API boundaries.",
    tags: ["React.js", "Next.js", "Nest.js", "Laravel"],
  },
  {
    title: "Shopify & Checkout Extensibility",
    description:
      "Building embedded Shopify apps, custom Liquid themes, Shopify Functions, and Checkout UI Extensions tailored for merchant conversion.",
    tags: ["Shopify Functions", "Liquid", "Polaris"],
  },
  {
    title: "Performance & Code Quality",
    description:
      "Improving load speed and maintainability through code splitting, lazy loading, memoization, and disciplined Git review workflows.",
    tags: ["TypeScript", "Optimization", "Git"],
  },
  {
    title: "Real-Time & Data Systems",
    description:
      "Engineering reliable REST APIs, Socket.io real-time workflows, JWT authentication, and relational/NoSQL database schemas.",
    tags: ["PostgreSQL", "MongoDB", "Socket.io"],
  },
];

export interface SocialLink {
  icon: ComponentType<{ className?: string }>;
  href: string;
  label: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: Github,
    href: "https://github.com/harwanidhiraj",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/harwani-dhiraj-395a88214/",
    label: "LinkedIn",
  },
  {
    icon: FiverrIcon,
    href: PERSONAL_INFO.fiverrUrl,
    label: "Fiverr",
  },
  {
    icon: MessageCircle,
    href: `https://wa.me/${PERSONAL_INFO.phone.replace("+", "")}?text=${encodeURIComponent("Hi Dhiraj! I reviewed your portfolio and would love to connect.")}`,
    label: "WhatsApp",
  },
  {
    icon: Mail,
    href: `mailto:${PERSONAL_INFO.email}`,
    label: "Email",
  },
];

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const ROLES: string[] = [
  "Full Stack Developer",
  "Freelance MERN & Shopify Developer",
  "Senior Software Engineer",
  "MERN Stack Developer",
  "Shopify Developer",
  "React.js / Next.js Developer",
  "Node.js / Nest.js Developer",
  "Laravel"
];

export const HERO_TECH_TAGS: string[] = [
  "React.js",
  "Next.js",
  "Shopify",
  "Node.js",
  "Nest.js",
  "Laravel",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "SQL",
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Nest.js", "Laravel", "REST APIs", "Socket.io"],
  },
  {
    title: "Shopify Ecosystem",
    skills: [
      "Shopify Theme Development",
      "Liquid",
      "Shopify CLI",
      "Shopify Admin API",
      "Storefront API",
      "Shopify Polaris",
      "App Extensions",
      "Shopify Functions",
      "Checkout Extensibility",
      "Webhooks",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    title: "ORM & Query Builders",
    skills: ["TypeORM", "Prisma", "Sequelize"],
  },
  {
    title: "Development Tools",
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Jira",
      "Trello",
      "VS Code",
      "Postman",
    ],
  },
  {
    title: "Deployment & Hosting",
    skills: ["Vercel", "Netlify", "Render"],
  },
  {
    title: "Operating Systems",
    skills: ["Windows", "Linux"],
  },
];

export type ProjectCategory = "Shopify" | "Full Stack" | "Mobile";

export interface Project {
  title: string;
  subtitle?: string;
  description?: string;
  category?: ProjectCategory;
  bullets: string[];
  tags: string[];
  isNew?: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "DineOra",
    subtitle: "Multi-Tenant QR Menu & Restaurant Ordering SaaS",
    category: "Full Stack",
    isNew: true,
    bullets: [
      "Built a multi-tenant restaurant SaaS platform with tenant-isolated workspaces, role-based access (Owner, Manager, Kitchen Staff, Super Admin), and dynamic plan quotas.",
      "Implemented table-bound QR digital menus, customizable dish modifiers, persistent cart, server-verified checkout pricing, and live order tracking.",
      "Engineered a live Kanban kitchen order board with printable tickets, branded QR table card generator, Cloudinary signed uploads, and revenue analytics.",
      "Secured with Auth.js v5 JWT session versioning, HMAC-SHA256 Email OTP verification/recovery via Nodemailer, sliding-window rate limiting, and strict tenant guards.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "Auth.js",
      "Cloudinary",
      "Nodemailer",
      "Zod",
    ],
    liveUrl: "https://dineora-hospitalityos.vercel.app/"
  },
  {
    title: "RuleForge",
    subtitle: "Shopify Rules & Checkout Customization App",
    category: "Shopify",
    isNew: true,
    bullets: [
      "Developed a Shopify embedded app for advanced checkout validation and customization using Shopify Functions and Checkout UI Extensions.",
      "Built a no-code rule builder with React.js, Shopify Polaris, and Express.js for managing checkout, payment, and shipping rules.",
      "Integrated Shopify Admin Metafields and Webhooks to synchronize rules and track real-time checkout analytics.",
      "Developed scalable backend services using Node.js, Express.js, and PostgreSQL with support for rule versioning, scheduling, and analytics dashboards.",
    ],
    tags: [
      "Shopify",
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Shopify Polaris",
      "Shopify Functions",
      "Checkout UI Extensions",
    ],
  },
  {
    title: "TERRE DES HOMMES SUISSE - TDHS",
    subtitle: "NGO Operational Platform",
    category: "Full Stack",
    bullets: [
      "Built modules for NGO operations supporting children's rights initiatives across 10 countries.",
      "Developed secure REST APIs and enhanced database design and authentication.",
      "Improved API performance by implementing Version 2 architecture.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    liveUrl: "https://terredeshommessuisse.ch/en/accueil/"
  },
  {
    title: "POWER OF PRAYER - POP",
    subtitle: "Faith-Based Community Platform",
    category: "Mobile",
    bullets: [
      "Developed a faith-based community platform that empowers users to take greater responsibility for their prayer life.",
      "Updated the application to the latest version, upgrading dependencies to improve performance, stability, and maintainability.",
    ],
    tags: ["Flutter", "Node.js", "Express.js", "PostgreSQL"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.powerofprayer&hl=en_IN"
  },
  {
    title: "EVENT MANAGEMENT SYSTEM",
    subtitle: "Real-time Event & Booking Platform",
    category: "Full Stack",
    bullets: [
      "Developed event creation, ticket booking/cancellation, and dynamic seating management features.",
      "Integrated Nodemailer for automated email notifications.",
      "Implemented Socket.io for real-time in-app notifications.",
      "Built and integrated REST APIs to support frontend functionality.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Socket.io"],
  },
  {
    title: "JOB JUNCTION",
    subtitle: "Recruitment & Freelance Platform",
    category: "Full Stack",
    bullets: [
      "Developed a job portal for recruiters and job seekers.",
      "Built job posting, proposal management, and messaging modules.",
      "Created reusable React components for improved maintainability.",
      "Integrated REST APIs for seamless frontend-backend communication.",
      "Implemented responsive user interfaces for multiple user roles.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    liveUrl: "https://dk.life/"
  },
  {
    title: "LOGGY - CAR MAINTENANCE TRACKER",
    subtitle: "Vehicle Service Tracking System",
    category: "Full Stack",
    bullets: [
      "Built vehicle maintenance tracking platform.",
      "Focused on data accuracy, performance, and seamless user experience.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "SQL"],
    liveUrl: "https://loggy.com/"
  },
];

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  description?: string;
  bullets: string[];
  tags?: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Software Engineer",
    company: "Tatva Soft",
    location: "Rajkot",
    period: "June 2023 – Present",
    bullets: [
      "Developed scalable React.js applications using reusable component architecture with Redux Toolkit, Material UI, and Tailwind CSS.",
      "Integrated REST APIs and improved frontend performance and page load speed using lazy loading, memoization, and code splitting.",
      "Collaborated closely with backend and UI/UX teams in Agile sprints while maintaining clean code standards via Git workflows and code reviews.",
      "Developed custom Shopify themes, reusable Liquid sections, and theme components to improve store customization and maintainability.",
      "Customized Shopify Checkout and storefront functionality, and implemented third-party app integrations.",
    ],
    tags: [
      "React.js",
      "Redux Toolkit",
      "Material UI",
      "Tailwind CSS",
      "Shopify",
      "Liquid",
      "Checkout Extensibility",
    ],
  },
  {
    role: "Jr. Software Engineer",
    company: "Tri-state Technology",
    location: "Ahmedabad",
    period: "June 2022 – June 2023",
    bullets: [
      "Designed and developed scalable RESTful APIs using Node.js and Express.js for enterprise web applications.",
      "Designed database schemas and optimized queries across MongoDB and PostgreSQL to improve application performance.",
      "Implemented secure JWT authentication, third-party APIs, and payment gateway integrations.",
      "Collaborated with frontend developers for API integration following Agile practices and Git version control.",
    ],
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "JWT",
      "REST APIs",
    ],
  },
];

export interface Education {
  degree: string;
  school: string;
  year: string;
  cgpa?: string;
}

export const EDUCATION: Education[] = [
  {
    degree: "Computer Science And Engineering Science",
    school: "GTU, SREZ College (Sanjaybhai Rajguru College of Engineering)",
    year: "2019 – 2022",
    cgpa: "8.0/10",
  },
];

