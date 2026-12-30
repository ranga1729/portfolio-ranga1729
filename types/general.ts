import { StaticImageData } from "next/image";
import { IconType } from "react-icons";

export interface RoleItem {
  title: string;
  image: StaticImageData | string;
  tag?: string;
}

export interface SocialLinkItem {
  id: string,
  label: string;
  href: string;
  icon: IconType;
}