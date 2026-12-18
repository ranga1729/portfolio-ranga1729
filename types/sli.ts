import { StaticImageData } from "next/image";

export interface SliResourceLink {
  label: string;
  category: string;
  href: string;
  description: string;
}

export interface SliPartnerItem {
  name: string;
  fullName: string;
  role: string;
  since: string;
  logo: StaticImageData | string;
  logoAlt: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface SliUniversityPartners {
  title: string;
  description: string;
  highlights: string[];
}