import { EducationItem, ProjectItem, RoleItem, SocialLinkItem } from "@/types/general";
import { Book, BookCheck, Certificate, EthernetPort, GraduationCap } from "lucide-react";
import { SiFacebook, SiGithub, SiInstagram, SiMedium } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";

export const ABOUTE_ME_MAIN_TEXT = `
  I’m Ranga Mudunkotuwa, a Full-Stack Software Engineer, educator, and adaptable problem solver driven by a self-taught, inquisitive mindset. 
  I learn by questioning assumptions, thinking critically, and breaking complex ideas down to their fundamentals, allowing me to master any new skill or domain quickly. Just as importantly, I’m deeply attuned to how people think and feel. 
  Understanding others' thought processes allows me to connect genuinely, collaborate smoothly, and guide people toward a meaningful, shared purpose.
  What shapes my execution across any domain is a holistic, 360-degree approach to problem solving. 
  Rather than viewing a product solely through a developer’s lens, I naturally step into the shoes of the customer, the business owner, and the marketer. 
  Seeing the entire process from a bird’s eye view gives me a complete understanding of what needs to be built and enables me to align and lead the people around me to deliver it in the best way possible.
`

export const ABOUTE_ME_SUB_TEXT = `
  In software engineering, I specialize in building robust ASP.NET Core backends and responsive React/Next.js frontends, supported by Azure cloud services and modern database stacks like Supabase and Neon. 
  Beyond writing clean code, I love architecting scalable web applications and production AI integrations that solve real-world friction and make people’s lives easier.
`

export const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/#contact" },
  { label: "Class-Schedule", href: "/class" },
  { label: "SLI", href: "/sli" },
];

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "Node.js",
];

export const ROLES: RoleItem[] = [
  {
    title: "Developer",
    image: "/images/roles/developer.webp",
    tag: "ASP.NET Core • React/Next • AI",
  },
  {
    title: "Infras. & Network Enthusiast",
    image: "/images/roles/network.webp",
    tag: "SysAdmin • Cloud • Security",
  },
  {
    title: "Teacher",
    image: "/images/roles/teacher.webp",
    tag: "OL/AL ICT Tutor",
  },
  {
    title: "Student",
    image: "/images/roles/student.webp",
    tag: "Masters • Cisco CCNA",
  },
  {
    title: "Guitarist",
    image: "/images/roles/guitarist.webp",
    tag: "Adding Rythms for Life",
  },
  {
    title: "Existential Thinker",
    image: "/images/roles/thinker.webp",
    tag: "Question everything",
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    period: "2025 Dec — Present",
    title: "Cisco CCNA",
    institution: "University of Moratuwa",
    icon: EthernetPort,
    status: "In-Progress",
    highlights: [
      { label: "Focus", value: "Networking & Infrastructure" },
      { label: "Status", value: "In-Progress" },
    ],
  },
  {
    period: "2023 Oct — 2026 Nov",
    title: "Bachelor of Information Technology",
    institution: "University of Colombo School of Computing",
    icon: GraduationCap,
    highlights: [
      { label: "GPA", value: "3.81" },
      { label: "Field", value: "Information Technology" },
    ],
  },
  {
    period: "2023 Feb — 2024 May",
    title: "Calcey Springboard Apprenticeship Program",
    institution: "Calcey Technologies",
    icon: Certificate,
    highlights: [
      { label: "Track", value: "Industry Software Engineering Apprenticeship" },
    ],
  },
  {
    period: "2019 Jan — 2023 Jan",
    title: "G.C.E. Advanced Level",
    institution: "Royal College, Colombo 7",
    icon: BookCheck,
    highlights: [
      { label: "Stream", value: "Physical Science" },
      { label: "Results", value: "B, C, C" },
    ],
  },
  {
    period: "2018 Dec",
    title: "G.C.E. Ordinary Level",
    institution: "Homagama Maha Vidyalaya",
    icon: Book,
    highlights: [
      { label: "Results", value: "9As" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Koa - Clothing",
    description:
      "An e-commerce store built for a garment brand to launch its new clothing line, featuring clean CQRS architecture, cloud media storage, and transactional notifications.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN",
      "ASP.NET Core Web API",
      "MediatR",
      "CQRS",
      "Clean Architecture",
      "Entity Framework Core",
      "PostgreSQL",
      "Supabase",
      "Clerk Auth",
      "Azure Communication Service",
    ],
    githubUrl: "https://github.com/ranga1729/wichithra-clothing.git",
  },
  {
    title: "FaceTrack",
    description:
      "Flask-based facial recognition attendance system using Python and OpenCV to identify registered users and automate attendance marking.",
    techStack: [
      "Python",
      "Flask",
      "OpenCV",
      "face-recognition",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    githubUrl: "https://github.com/ranga1729/facetrack.git",
  },
  {
    title: "Wine Analytics: Dashboard (NLP)",
    description:
      "Python-based wine analytics platform combining statistical analysis, NLP, sentiment analysis, and interactive Plotly Dash visualizations to explore global wine ratings, pricing, regional patterns, and consumer reviews.",
    techStack: [
      "Python",
      "Jupyter Notebook",
      "NumPy",
      "Pandas",
      "NLTK",
      "Hugging Face Transformers",
      "Matplotlib",
      "Plotly",
      "Dash",
    ],
    githubUrl: "https://github.com/Lithasa/WineAnalytics.git",
  },
];

export type OrbitRingTier = "inner" | "middle" | "outer";

export interface TechStackItem {
  name: string;
  category: string;
  iconUrl: string;
  ring: OrbitRingTier;
}

export const TECH_STACKS: TechStackItem[] = [
  // Inner Ring — Core Languages & Primary Frameworks
  {
    name: "C#",
    category: "Language",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
    ring: "inner",
  },
  {
    name: "TypeScript",
    category: "Language",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    ring: "inner",
  },
  {
    name: "Python",
    category: "Language",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    ring: "inner",
  },
  {
    name: "ASP.NET Core",
    category: "Backend",
    iconUrl: "https://cdn.jsdelivr.net/gh/selfhst/icons/svg/asp-net-core.svg",
    ring: "inner",
  },
  {
    name: "Next.js",
    category: "Frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    ring: "inner",
  },
  {
    name: "React",
    category: "Frontend",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    ring: "inner",
  },

  // Middle Ring — Databases, Cloud & Infrastructure
  {
    name: "PostgreSQL",
    category: "Database",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    ring: "middle",
  },
  {
    name: "Redis",
    category: "Caching",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
    ring: "middle",
  },
  {
    name: "Microsoft Azure",
    category: "Cloud",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
    ring: "middle",
  },
  {
    name: "Supabase",
    category: "Backend & Storage",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
    ring: "middle",
  },
  {
    name: "Neon",
    category: "Backend & Storage",
    iconUrl: "https://cdn.simpleicons.org/neon",
    ring: "middle",
  },
  {
    name: "Docker",
    category: "DevOps",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    ring: "middle",
  },
  {
    name: "Git",
    category: "Version Control",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    ring: "middle",
  },
  {
    name: "SQLite",
    category: "Database",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
    ring: "middle",
  },

  // Outer Ring — AI, Mobile, Styling & Data Ecosystem
  {
    name: "Google Gemini",
    category: "AI & Live API",
    iconUrl: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/google-gemini.svg",
    ring: "outer",
  },
  {
    name: "OpenAI",
    category: "AI Integration",
    iconUrl: "https://cdn.jsdelivr.net/gh/selfhst/icons/svg/openai-light.svg",
    ring: "outer",
  },
  {
    name: "Flutter",
    category: "Mobile",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
    ring: "outer",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    ring: "outer",
  },
  {
    name: "Node.js",
    category: "Runtime",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    ring: "outer",
  },
  {
    name: "Flask",
    category: "Backend",
    iconUrl: "https://cdn.simpleicons.org/flask",
    ring: "outer",
  },
  {
    name: "OpenCV",
    category: "Computer Vision",
    iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
    ring: "outer",
  },
  {
    name: "Hugging Face",
    category: "NLP & ML",
    iconUrl: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/huggingface-color.svg",
    ring: "outer",
  },
  {
    name: "Java",
    category: "Language",
    iconUrl: "https://cdn.jsdelivr.net/gh/selfhst/icons/svg/java.svg",
    ring: "outer",
  },
  {
    name: "OpenCode",
    category: "Coding Agent",
    iconUrl: "https://cdn.simpleicons.org/opencode",
    ring: "outer",
  },
  {
    name: "JavaScript",
    category: "Language",
    iconUrl: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/javascript.svg",
    ring: "outer",
  },
  {
    name: "ShadCN",
    category: "Component Library",
    iconUrl: "https://cdn.simpleicons.org/shadcnui/FFFFFF",
    ring: "outer",
  },
  {
    name: "Clerk",
    category: "Authentication",
    iconUrl: "https://cdn.simpleicons.org/clerk",
    ring: "outer",
  },
  {
    name: "Vercel",
    category: "Deployment",
    iconUrl: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/vercel-light.svg",
    ring: "outer",
  },
  {
    name: "Render",
    category: "Deployment",
    iconUrl: "https://cdn.simpleicons.org/render/FFFFFF",
    ring: "outer",
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/ranga1729/",
    icon: SiFacebook,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/_ranga1729/",
    icon: SiInstagram,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rangabandara1729/",
    icon: SlSocialLinkedin,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/ranga1729",
    icon: SiGithub,
  },
  {
    id: "medium",
    label: "Medium",
    href: "https://medium.com/@rangamudunkotuwa1729",
    icon: SiMedium,
  },
];

export const PERSONAL_NUMBER = "+94778252292"
export const PERSONAL_EMAIL = "rangabandara1729@gmail.com"
export const CV_LINK = "https://drive.google.com/file/d/1Gy6hr3StWbVpSBBqXX5v8ByIL9IRB-Nm/view?usp=sharing"