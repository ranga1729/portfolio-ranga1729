import { RoleItem, SocialLinkItem } from "@/types/general";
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