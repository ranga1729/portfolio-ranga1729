import { LucideIcon } from "lucide-react";

export interface EducationHighlight {
  label: string;
  value: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  icon: LucideIcon;
  status?: string;
  highlights: EducationHighlight[];
}