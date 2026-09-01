import type { Content } from "../content-types";

export const en: Content = {
  nav: [
    { href: "#about", label: "About" },
    { href: "#tech", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ],
  hero: {
    badge: "6+ years of experience",
    name: "Khasanboy Albert",
    role: "AI Engineer & Full-Stack Developer",
    sub: "AI & Full-Stack Engineer building AI-powered products, scalable web applications, SaaS platforms, and production-ready backend systems. Specialized in LLM integrations, AI agents, RAG, TypeScript, React, Next.js, Node.js, Python, AWS, and cloud-native development.",
    location: "Seoul, South Korea",
    cta1: "My Projects",
    cta2: "Contact Me",
    chatTag: "Ask my AI about me — it knows everything.",
    stats: [
      { value: "6+", label: "years experience" },
      { value: "20+", label: "projects" },
      { value: "4", label: "languages" },
    ],
    langs: [
      { code: "EN", label: "English", level: "Fluent" },
      { code: "KO", label: "한국어", level: "Fluent" },
      { code: "UZ", label: "O'zbek", level: "Native" },
      { code: "RU", label: "Русский", level: "Basic" },
    ],
  },
  about: {
    title: "About Me",
    body: [
      "I am a Full-Stack Engineer with 6+ years of experience building scalable web applications, backend systems, SaaS platforms, and AI-powered products.",
      "My core expertise includes TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Python, REST and GraphQL APIs, PostgreSQL, MongoDB, Redis, and cloud-native development with AWS and Docker.",
      "I design production-ready architectures, build reliable APIs and CI/CD pipelines, integrate LLMs and AI agents, and develop RAG and API-driven AI solutions. I also focus on application performance, security, scalability, and maintainable code.",
      "I’m comfortable working across the entire stack—from frontend interfaces and backend architecture to databases, cloud infrastructure, and AI integrations. I work effectively in Agile teams, communicate clearly, and adapt quickly to new technologies and technical challenges."
    ],
  },
  tech: {
    title: "Skills & Technologies",
    subtitle: "Core tools and technologies I work with daily.",
    groups: [
      {
        name: "Programming Languages",
        items: [
          "TypeScript",
          "JavaScript",
          "Python",
          "Java",
          "PHP"
        ],
      },
      {
        name: "Frontend",
        items: [
          "React",
          "Next.js",
          "Redux",
          "Tailwind CSS",
          "Material UI",
          "HTML5",
          "CSS3",
          "Responsive Design",
          "Web Performance"
        ],
      },
      {
        name: "Backend & API",
        items: [
          "Node.js",
          "Express.js",
          "NestJS",
          "FastAPI",
          "Django",
          "REST API",
          "GraphQL",
          "WebSockets",
          "Authentication & Authorization",
          "OAuth 2.0",
          "JWT",
          "API Integration",
          "Microservices",
          "CRUD",
          "Clean Architecture"
        ],
      },
      {
        name: "Databases",
        items: [
          "PostgreSQL",
          "MongoDB",
          "MySQL",
          "Redis",
          "Mongoose",
          "Prisma",
          "SQL",
          "Database Design",
          "Database Optimization"
        ],
      },
      {
        name: "AI Engineering",
        items: [
          "LLM Integration",
          "OpenAI API",
          "Claude API",
          "RAG",
          "Agentic AI",
          "AI Agents",
          "Function Calling / Tool Calling",
          "Prompt Engineering",
          "Embeddings",
          "Vector Search",
          "AI API Integration",
          "Streaming",
          "Structured Outputs",
          "AI Workflows",
          "Model Evaluation",
          "Bayesian Optimization",
          "Active Learning"
        ],
      },
      {
        name: "DevOps & Cloud",
        items: [
          "Docker",
          "Kubernetes",
          "AWS",
          "EC2",
          "S3",
          "Lightsail",
          "Nginx",
          "PM2",
          "Terraform",
          "CI/CD",
          "GitHub Actions",
          "Vercel",
          "Linux",
          "SSL/HTTPS",
          "Cloud Deployment"
        ],
      },
      {
        name: "Search & Data",
        items: [
          "Elasticsearch",
          "OpenSearch",
          "Full-Text Search",
          "Faceted Search",
          "Vector Search",
          "Search Indexing"
        ],
      },
      {
        name: "Mobile Development",
        items: [
          "Flutter",
          "Dart",
          "Firebase",
          "Firebase Authentication",
          "Firestore",
          "REST API Integration",
          "Android",
          "iOS"
        ],
      },
      {
        name: "Authentication & Security",
        items: [
          "JWT",
          "OAuth 2.0",
          "Auth0",
          "Role-Based Access Control",
          "API Security",
          "Password Hashing",
          "CORS",
          "HTTPS",
          "Secure API Design"
        ],
      },
      {
        name: "Tools & Engineering",
        items: [
          "Git",
          "GitHub",
          "VS Code",
          "Postman",
          "MongoDB Compass",
          "Swagger / OpenAPI",
          "npm",
          "Linux",
          "Debugging",
          "Code Review"
        ],
      }
    ],
  },
  exp: {
    title: "Work Experience",
    items: [
      {
        role: "Full-Stack Developer & AI Integration Engineer",
        company: "INOFBEE",
        period: "March 2024 — Present",
        points: [
          "Designed and developed scalable full-stack applications using Next.js, NestJS, FastAPI, and React.",
          "Built reusable frontend architecture and backend services supporting production workloads.",
          "Designed and integrated REST and GraphQL APIs using Clean Architecture principles.",
          "Improved API performance through Redis caching and backend optimization.",
          "Built automated CI/CD pipelines using Docker and Terraform.",
          "Integrated LLM and agentic AI workflows to improve engineering productivity and automate development tasks.",
        ],
      },
      {
        role: "Full-Stack Developer",
        company: "MiriCanvas",
        period: "September 2022 — January 2024",
        points: [
          "Developed scalable full-stack applications using Next.js, React, NestJS, and FastAPI for production environments.",
          "Built reusable frontend components and modular backend services focused on scalability and maintainability.",
          "Designed and integrated RESTful and GraphQL APIs with high-performance backend services.",
          "Improved performance through Redis caching, database optimization, and asynchronous processing.",
          "Integrated LLM and agentic AI workflows to enable intelligent automation and boost engineering productivity.",
        ],
      },
      {
        role: "Backend Developer",
        company: "CONTEC",
        period: "March 2020 — June 2022",
        points: [
          "Designed and implemented scalable backend services and REST APIs using Python, FastAPI, Node.js, and NestJS.",
          "Built modular architectures following Clean Architecture and SOLID principles.",
          "Optimized databases, Redis caching, and API performance to improve scalability and response times.",
          "Containerized services with Docker and supported automated CI/CD deployment workflows.",
          "Implemented secure APIs with authentication, validation, error handling, and monitoring.",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    view: "View All",
    feat: "Featured Projects",
    items: [
      {
        name: "StaticEngine",
        url: "https://staticengine.com",
        desc: "AI-powered SaaS platform for generating and testing high-performing advertising creatives.",
        tags: ["AI", "SaaS", "Full-Stack"],
        category: "AI Platform",
      },
      {
        name: "Python Error Analyzer",
        url: "https://python-error-analyzer.vercel.app",
        desc: "AI-powered tool that analyzes Python errors and provides instant, clear explanations and fixes.",
        tags: ["AI", "Python", "Developer Tool"],
        category: "AI Tool",
      },
      {
        name: "TripOut",
        url: "https://tripout.uz",
        desc: "A full-stack travel platform designed to provide users with a modern web experience for discovering and managing travel-related services.",
        tags: ["Full-Stack", "Travel", "API"],
        category: "Web Platform",
      },
      {
        name: "devicehub.uz",
        url: "https://devicehub.uz",
        desc: "A full-stack e-commerce online store platform for discovering and buying products.",
        tags: ["Full-Stack", "E-commerce", "Store"],
        category: "Web Platform",
      },
      {
        name: "Mehrob.uz",
        url: "https://apps.apple.com/uz/app/mehrob-fm/id1639298197",
        desc: "A Flutter-based cross-platform mobile application with integrated backend services and complete user flows.",
        tags: ["Flutter", "Mobile", "Backend"],
        category: "Mobile App",
      },
    ],
  },
  labels: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    work: "Work",
    ai: "AI",
    contact: "Contact",
  },
  contact: {
    title: "Get In Touch",
    sub: "I'm open to remote AI/Full-Stack roles with international teams. Leave a message or reach out directly.",
    email: "jabborovhasan853@gmail.com",
    phone: "+8210-57191295",
    github: "https://github.com/Hasanboy1295",
    linkedin: "https://www.linkedin.com/in/khasanboy-abdujabborov-3491a0247/",
    website: "https://devicehub.uz",
  },
  chat: {
    title: "Ask my AI",
    intro: "Ask me anything about Khasanboy — his skills, experience, or projects. I'll answer using his profile.",
    placeholder: "Ask me about my skills, experience, or projects...",
    send: "Send",
    hint: "Powered by OpenAI",
    suggestions: [
      "What technologies do you work with?",
      "What projects have you built?",
      "How much experience do you have?",
    ],
  },
  footer: "© 2026 Khasanboy Albert. All rights reserved.",
};
