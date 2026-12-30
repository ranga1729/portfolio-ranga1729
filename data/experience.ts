import { ExperienceItem } from "@/types/experience";

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    company: "Coastal Suites Weligama",
    role: "Freelance Full-Stack Developer & Digital Growth Consultant",
    projects: [
      {
        title: "Coastal Suites Weligama — Hospitality Launch & Web Platform",
        description:
          "End-to-end digital launch for a newly built three-suite boutique villa near Weligama Beach, spanning OTA onboarding, brand identity, social media growth, SEO/AEO/GEO positioning, and a Next.js platform with live cross-platform availability syncing.",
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
          "Booking.com & Airbnb",
          "SEO / AEO / GEO",
          "Google Search Console",
          "Instagram & Facebook",
        ],
        highlights: [
          {
            lead: "Led end-to-end client discovery, OTA onboarding, and launch,",
            detail:
              "translating a newly constructed villa's visibility goals into a multi-channel rollout on Booking.com and Airbnb—setting up dedicated business Google account security, payout and tax details, rate plans, promotions, and room/cancellation policies, driving nearly LKR 300,000 in bookings within the first month.",
          },
          {
            lead: "Managed client communication, governance, and owner training,",
            detail:
              "handing over secured platform access with structured walkthroughs so the owner could operate reservations and pricing independently while retaining backup admin access for ongoing support.",
          },
          {
            lead: "Engineered a server-side multi-OTA availability engine",
            detail:
              "aggregating 6 private Airbnb and Booking.com iCal (.ics) feeds concurrently with Promise.allSettled, node-ical, and 15-minute Next.js server caching—handling UTC-to-Asia/Colombo normalization, exclusive checkout mornings, cancelled-event filtering, and sync health status while keeping feed URLs off the browser.",
          },
          {
            lead: "Built a room-combination matcher and deep-link booking flow",
            detail:
              "evaluating guest dates and occupancy rules (2 guests per suite, infants excluded from room caps) to recommend valid suite pairings or full-villa buyouts, paired with pre-filled WhatsApp inquiries and parameterized Booking.com and Airbnb checkout URLs.",
          },
          {
            lead: "Designed an interactive 2.5D SVG floor plan and modular web UX,",
            detail:
              "letting guests inspect room positioning, private entrances, garden access, and kitchenette differences via hover or tap, alongside a filterable Bento photo gallery with lightbox, host story, multi-platform reviews, and mobile QA down to 320px viewports.",
          },
          {
            lead: "Decoupled map rendering for vendor flexibility",
            detail:
              "using dynamically imported Leaflet/OpenStreetMap and Google Maps components with custom pin markers to remove Google Maps API-key lock-in while preserving direct Google Maps navigation links.",
          },
          {
            lead: "Established brand identity, visual design system, and logo,",
            detail:
              "defining a sunlit coastal design specification (palette, typography, and WCAG AAA contrast rules) and designing a custom CSW architectural monogram symbolizing the three independent suites to stand apart from generic coastal logos.",
          },
          {
            lead: "Drove digital marketing, social media growth, and SEO/AEO/GEO,",
            detail:
              "creating campaign-ready Instagram and Facebook pages, producing Weligama destination guides, review testimonial carousels, and guest-creator collaboration posts, and structuring the Next.js site for search indexing, local tourism intent, and AI-engine discoverability.",
          },
        ],
      },
    ],
  },
  {
    company: "FACTn Software",
    role: "Intern Software Developer",
    projects: [
      {
        title: "ChatN - Multi-Tenant AI API Gateway Platform",
        description: "Unified AI API gateway enabling backend-less chatbots with real-time voice, streaming, and provider-agnostic integrations.",
        techStack: [
          "ASP.NET Core 10",
          "C#",
          "PostgreSQL",
          "Redis",
          "Azure Key Vault",
          "Azure AI Search",
          "Azure Blob Storage",
          "WebSockets",
          "SSE",
        ],
        highlights: [
          {
            lead: "Architected a multi-tenant AI API Gateway",
            detail: "unifying OpenAI and Google Gemini APIs (text, audio, streaming) behind a standardized WebSocket/SSE protocol using Factory and Adapter design patterns.",
          },
          {
            lead: "Engineered resilient AI session management",
            detail: "incorporating Redis-backed state tracking, ephemeral token auth, inactivity timeouts, and automatic provider failover/reconnection logic.",
          },
          {
            lead: "Implemented an enterprise RAG pipeline",
            detail: "using Azure AI Search and Azure Blob Storage featuring vector search, document ingestion, response grounding, and strict project-level tenant isolation.",
          },
          {
            lead: "Designed Model Context Protocol (MCP) tool integration,",
            detail: "building automated tool discovery, namespace collision prevention, and runtime execution proxies.",
          },
          {
            lead: "Built platform governance features",
            detail: "including prompt versioning, API key lifecycle management, Redis rate limiting, usage/cost tracking, and immutable audit logging.",
          },
          {
            lead: "Enforced zero-trust security & privacy",
            detail: "via Azure Key Vault secret management, HMAC key hashing, TLS enforcement, and privacy-first ephemeral session storage without long-term message retention.",
          },
        ],
      },
      {
        title: "MyDrive - Multivendor Automotive Services Platform",
        description: "Platform connecting service providers with vehicle owners, enhanced with real-time conversational AI features.",
        techStack: [
          "Flutter", 
          "ReactJS", 
          "Python", 
          "Google Gemini Live API"
        ],
        highlights: [
          {
            lead: "Developed proof-of-concept (POC) conversational AI chatbots",
            detail: "integrating Google Gemini Live API into the Flutter mobile application for real-time voice interaction.",
          },
          {
            lead: "Engineered dynamic system prompts",
            detail: "to accurately infer user intents, handle contextual follow-up questions, and streamline automotive service bookings.",
          },
          {
            lead: "Evaluated technical feasibility",
            detail: "of real-time voice and chat AI capabilities within mobile user workflows, presenting functional demonstration scenarios to product teams.",
          },
        ],
      },
    ],
  },
  {
    company: "Calcey Technologies",
    role: "Intern Software Developer",
    projects: [
      {
        title: "Fresh Fitness Food (FFF)",
        description: "UK-based personalized nutrition and meal delivery platform offering custom meal plans, dynamic order scheduling, and customer management.",
        techStack: [
          "React.js", 
          "ASP.NET Core", 
          "PostgreSQL", 
          "RESTful APIs"
        ],
        highlights: [
          {
            lead: "Engineered full-stack features",
            detail: "across ASP.NET Core REST APIs and React.js frontends within a cross-functional agile team serving a UK-wide customer base.",
          },
          {
            lead: "Refactored meal order forms",
            detail: "utilizing reusable React design patterns and optimized client-side state management, significantly improving checkout UX and form completion speeds.",
          },
          {
            lead: "Optimized admin & user dashboards,",
            detail: "upgrading database queries in PostgreSQL and streamlining API endpoints to reduce rendering latency and elevating platform performance.",
          },
          {
            lead: "Overhauled meal rating & reporting features,",
            detail: "rebuilding report generation logic to enable accurate, real-time feedback processing for culinary and ops teams.",
          },
          {
            lead: "Developed customer portal enhancements,",
            detail: "including an interactive order history module that delivers detailed order logs and transaction tracking to end users.",
          },
          {
            lead: "Maintained system reliability,",
            detail: "actively debugging complex front-end and back-end defects across administrative workflows to ensure platform stability.",
          },
        ],
      },
    ],
  },
];