import ifsLogo from "@/public/images/sli/IFS_logo.png";
import sl2cLogo from "@/public/images/sli/sl2c_logo.webp";

import type {
  SliPartnerItem,
  SliResourceLink,
  SliUniversityPartners,
} from "@/types/sli";

export const SLI_WEBSITE_URL = "https://www.slinspire.lk";
export const SLI_PRESENTATION = "https://drive.google.com/file/d/1OcoadWJAESRZogivSNCeHlcmamN2koPu/view?usp=sharing"
export const SLI_COMPASS_BOOK = "https://slinspire.lk/book/career-compass-book-2026.pdf"

export const SLI_PROJECT_DESCRIPTION = `
IEEE Sri Lanka Inspire (SLI) is a national volunteer initiative under IEEE Young Professionals Sri Lanka, collaborating with SL2College and 
22 university IEEE Student Branches across all nine provinces. 
Its purpose is to provide pre-university O/L and A/L students with clear guidance, mentorship, and accurate resources—helping them make
confident, informed choices across academic, professional, and vocational pathways regardless of location.
`

export const SLI_RESOURCES: SliResourceLink[] = [
  {
    label: "SL Inspire Official Website",
    category: "Program",
    href: "https://www.slinspire.lk",
    description: "Official hub for the IEEE Sri Lanka INSPIRE initiative.",
  },
  {
    label: "University Grants Commission (UGC)",
    category: "Degrees",
    href: "https://www.ugc.ac.lk/",
    description: "State university admissions, handbooks, and recognized local degrees.",
  },
  {
    label: "TVET Guide (NVQ)",
    category: "Vocational",
    href: "https://www.nvq.gov.lk/TVET_GUIDE/",
    description: "Directory of NVQ vocational training courses across Sri Lanka.",
  },
  {
    label: "Interest-Free Student Loans",
    category: "Funding",
    href: "https://www.studentloan.mohe.gov.lk",
    description: "Government interest-free loan scheme for private degree programs.",
  },
  {
    label: "OUSL Foundation Programmes",
    category: "Without A/L",
    href: "https://ou.ac.lk/foundationpro/",
    description: "Open University foundation pathways toward degrees without A/L.",
  },
  {
    label: "DTET Course Directory",
    category: "Vocational",
    href: "http://dtet.gov.lk/en/course-details/",
    description: "Technical college courses under the Department of Technical Education.",
  },
  {
    label: "NAITA Courses",
    category: "Apprenticeship",
    href: "https://naita.gov.lk/courses",
    description: "Industrial training and apprenticeship programs nationwide.",
  },
  {
    label: "SLITHM Courses",
    category: "Hospitality",
    href: "https://www.slithm.edu.lk/courses/",
    description: "Hotel, culinary, tourism, and event management qualifications.",
  },
  {
    label: "Ocean University NVQ",
    category: "Vocational",
    href: "https://ocu.ac.lk/nvq-certificate-courses/",
    description: "Marine, technical, graphic design, and NVQ certificate courses.",
  },
  {
    label: "National Youth Corps",
    category: "Youth",
    href: "https://youthcorps.lk/home/",
    description: "IT, English, and hospitality NVQ programs for school leavers.",
  },
  {
    label: "13 Years Guaranteed Education",
    category: "School Stream",
    href: "https://moe.gov.lk/wp-content/uploads/2025/06/Annex1NoticeVSStudentAdmission2025FINAL.pdf",
    description: "Ministry of Education admission notice for the 26 vocational tracks.",
  },
];

export const SLI_PARTNERS_DESCRIPTION =
  "Collaborating with leading organizations to provide guidance on the best educational opportunities for Sri Lankan students.";

export const SLI_PARTNERS: SliPartnerItem[] = [
  {
    name: "IFS",
    fullName: "IFS",
    role: "Sponsoring Partner",
    since: "Since March 2020",
    logo: ifsLogo,
    logoAlt: "IFS logo",
    description:
      "IFS is a leading global software company with a long-standing presence in Sri Lanka, known for investing significantly in technology talent, education, and community development across the country. Through its dedicated outreach and the IFS Foundation, IFS partners closely with IEEE Sri Lanka Inspire to bring logistical support to the Career Compass career guidance program, broadening student access to university admissions guidance, scholarship pathways, technical and vocational routes, and practical career skills. IFS's collaboration with IEEE Sri Lanka Inspire began in March 2020 and has enhanced both the scale and quality of these initiatives by enabling more school and regional sessions, speaker engagements, and resource sharing—creating valuable connections between students and professionals. In addition to their contributions to IEEE Sri Lanka Inspire, IFS and its Foundation also support a range of broader community projects that improve education, healthcare, and employment for young people and communities throughout Sri Lanka.",
    href: "https://ifs.com/",
    linkLabel: "Visit Website",
  },
  {
    name: "SL2C",
    fullName: "SL2College",
    role: "Educational Partner",
    since: "Since 2015",
    logo: sl2cLogo,
    logoAlt: "SL2College (SL2C) — Bridging the Gap in Higher Education",
    description:
      "SL2College is a Sri Lankan educational nonprofit established in 2005 with the mission of helping students achieve their higher education goals by sharing experiences, providing guidance, and offering practical information on both local and international study options. Since partnering with IEEE Sri Lanka Inspire in 2015, SL2College has played a pivotal role in strengthening the Career Compass program by contributing volunteer mentors and specialized guidance on university admissions, scholarships, standardized tests, and program selection—particularly for students at the O/L and A/L stages preparing for higher education. The strategies and content developed through this collaboration continue to support Career Compass sessions, university-based seminars, and various school outreach activities, where ambassadors and mentors share practical timelines, decision pathways, and real-life experiences to help students make confident, well-informed choices. Beyond its collaboration with IEEE Sri Lanka Inspire, SL2College continues its broader mission through webinars, an active ambassador network, and ongoing mentorship, empowering students to navigate higher education opportunities in Sri Lanka and beyond.",
    href: "https://web.facebook.com/sl2college/",
    linkLabel: "Visit Facebook Page",
  },
];

export const SLI_UNIVERSITY_PARTNERS: SliUniversityPartners = {
  title: "University Partners",
  description:
    "IEEE Sri Lanka Inspire collaborates with 22 IEEE Student Branches established at universities across Sri Lanka, enabling the Career Compass program to reach schools in all nine provinces through local hosting, volunteer support, and speaker coordination. With these branches as on-ground partners, sessions are delivered consistently and contextually, ensuring equitable access to higher-education guidance and mentoring nationwide.",
  highlights: ["22 IEEE Student Branches", "All 9 Provinces"],
};