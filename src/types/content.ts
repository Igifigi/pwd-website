import type { Localized } from "./i18n";

export type EquipmentCategory =
  | "laptop"
  | "monitor"
  | "keyboard"
  | "mouse"
  | "webcam";

export type EquipmentItem = {
  id: string;
  category: EquipmentCategory;
  name: string;
  quantity: number;
  description: Localized;
  image?: string;
};

export type TeamMember = {
  id: string;
  slug?: string;
  name: string;
  role?: Localized;
  bio: Localized;
  initials: string;
  photo?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  gallery?: string[];
};

export type NewsPost = {
  slug: string;
  date: string;
  title: Localized;
  excerpt: Localized;
  body: Localized<string[]>;
  image?: string;
  /** CSS object-position for the cover crop, e.g. "50% 62%". Defaults to center. */
  imagePosition?: string;
};

export type DocumentEntry = {
  id: string;
  title: Localized;
  href?: string;
};

export type TrustedByLogo = {
  id: string;
  label: string;
  image?: string;
};

export type NavItem = {
  key: "home" | "about" | "services" | "news" | "documents" | "contact";
  href: string;
};
