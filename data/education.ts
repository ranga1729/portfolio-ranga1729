import { EducationItem } from "@/types/education";
import { Book, BookCheck, Certificate, EthernetPort, GraduationCap } from "lucide-react";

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