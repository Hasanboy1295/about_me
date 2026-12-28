export type Lang = "en" | "uz" | "ru" | "ko";

export interface NavLink {
  href: string;
  label: string;
}

export interface Project {
  name: string;
  url?: string;
  images?: string[];
  desc: string;
  tags: string[];
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  url?: string;
  current?: boolean;
  summary?: string;
  points: string[];
  stack: string[];
}

export interface TechGroup {
  name: string;
  items: string[];
}

export type ServiceIcon = "code" | "api" | "ai" | "cloud" | "database" | "mobile";

export interface ServiceItem {
  icon: ServiceIcon;
  name: string;
  desc: string;
  points: string[];
}

export interface Content {
  nav: NavLink[];
  navRole: string;
  hire: string;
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
  about: {
    title: string;
    body: string[];
    badge1: string;
    badge2: string;
    skillsTitle: string;
    skills: { name: string; percent: number }[];
  };
  tech: {
    title: string;
    subtitle: string;
    groups: TechGroup[];
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  exp: {
    title: string;
    current: string;
    items: Experience[];
    achievement: { title: string; date: string; desc: string };
  };
  projects: { title: string; view: string; feat: string; items: Project[] };
  labels: {
    about: string;
    skills: string;
    services: string;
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
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      failed: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
    };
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
