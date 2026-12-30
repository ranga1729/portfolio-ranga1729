import { ProjectItem } from "@/types/projects";

export const PROJECTS: ProjectItem[] = [
  {
    title: "Coastal Suites Weligama",
    description:
      "End-to-end digital launch and Next.js platform for a boutique villa, combining live 6-feed OTA iCal syncing, room-combination deep links, an interactive 2.5D floor plan, and OpenStreetMap views with SEO, brand design, OTA setup, client training, and social media growth.",
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN",
      "Motion",
      "node-ical",
      "date-fns",
      "Zod",
      "Leaflet / OpenStreetMap",
      "SEO / AEO / GEO",
      "Booking.com & Airbnb",
      "Social Media Marketing",
    ],
    githubUrl: "https://github.com/ranga1729/coastal-suites-weligama.git",
    deployedUrl: "https://coastalsuitesw.vercel.app/calendar"
  },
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
    deployedUrl: "https://www.koaclothing.shop/"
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
    deployedUrl: null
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
    deployedUrl: null
  },
];