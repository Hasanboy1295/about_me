export type Lang = "en" | "uz" | "ru" | "ko";

export interface NavLink {
  href: string;
  label: string;
}

export interface Project {
  name: string;
  url: string;
  desc: string;
  tags: string[];
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface TechGroup {
  name: string;
  items: string[];
}

export interface Content {
  nav: NavLink[];
  hero: {
    badge: string;
    name: string;
    role: string;
    sub: string;
    location: string;
    cta1: string;
    cta2: string;
    chatTag: string;
    stats: { value: string; label: string }[];
    langs: { code: string; label: string; level: string }[];
  };
  about: { title: string; body: string[] };
  tech: {
    title: string;
    subtitle: string;
    groups: TechGroup[];
  };
  exp: { title: string; items: Experience[] };
  projects: { title: string; view: string; feat: string; items: Project[] };
  labels: {
    about: string;
    skills: string;
    experience: string;
    work: string;
    ai: string;
    contact: string;
  };
  contact: {
    title: string;
    sub: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    website: string;
  };
  chat: {
    title: string;
    intro: string;
    placeholder: string;
    send: string;
    hint: string;
    suggestions: string[];
  };
  footer: string;
}
