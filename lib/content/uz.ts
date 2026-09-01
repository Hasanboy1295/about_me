import type { Content } from "../content-types";

export const uz: Content = {
  nav: [
    { href: "#about", label: "Men haqimda" },
    { href: "#tech", label: "Texnologiyalar" },
    { href: "#experience", label: "Tajriba" },
    { href: "#projects", label: "Loyihalar" },
    { href: "#contact", label: "Aloqa" },
  ],
  hero: {
    badge: "6+ yillik tajriba",
    name: "Khasanboy Albert",
    role: "AI muhandisi va Full-Stack Developer",
    sub: "AI-quvvatlangan mahsulotlar, kengaytiriladigan web-ilovalar, SaaS platformalar va ishlab chiqarishga tayyor backend tizimlarni quruvchi AI va Full-Stack muhandis. LLM integratsiyalari, AI agentlar, RAG, TypeScript, React, Next.js, Node.js, Python, AWS va bulutga asoslangan ishlanmalarga ixtisoslashgan.",
    location: "Seoul, Janubiy Koreya",
    cta1: "Loyihalarim",
    cta2: "Aloqa",
    chatTag: "Mening AI'imdan men haqimda so'rang — hammasini biladi.",
    stats: [
      { value: "6+", label: "yil tajriba" },
      { value: "20+", label: "loyiha" },
      { value: "4", label: "til" },
    ],
    langs: [
      { code: "EN", label: "English", level: "Erkin" },
      { code: "KO", label: "한국어", level: "Erkin" },
      { code: "UZ", label: "O'zbek", level: "Ona tili" },
      { code: "RU", label: "Русский", level: "Boshlang'ich" },
    ],
  },
  about: {
    title: "Men haqimda",
    body: [
      "Men 6+ yillik tajribaga ega Full-Stack muhandisiman. Kengaytiriladigan web-ilovalar, backend tizimlar, SaaS platformalar va AI-quvvatlangan mahsulotlarni yarataman.",
      "Asosiy tajribam TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Python, REST va GraphQL API, PostgreSQL, MongoDB, Redis hamda AWS va Docker bilan bulutga asoslangan ishlanmalarni o‘z ichiga oladi.",
      "Ishlab chiqarishga tayyor arxitekturalarni loyihalayman, ishonchli API va CI/CD quvurlarini quraman, LLM va AI agentlarni integratsiya qilaman, RAG va API-ga asoslangan AI yechimlarini ishlab chiqaman. Shuningdek, ilova samaradorligi, xavfsizligi, kengayuvchanligi va qulay saqlanadigan kodga e’tibor qarataman.",
      "Butun stek bo‘ylab — frontend interfeyslardan backend arxitektura, ma’lumotlar bazalari, bulut infratuzilmasi va AI integratsiyalarigacha — qulay ishlayman. Agile jamoalarda samarali ishlayman, aniq muloqot qilaman va yangi texnologiyalar hamda texnik vazifalarga tez moslashaman."
    ],
  },
  tech: {
    title: "Texnologiyalar",
    subtitle: "Har kuni ishlaydigan asosiy vositalar va texnologiyalar.",
    groups: [
      {
        name: "Dasturlash tillari",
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
        name: "Backend va API",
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
        name: "Ma'lumotlar bazalari",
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
        name: "DevOps va Cloud",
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
        name: "Qidiruv va ma'lumotlar",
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
        name: "Mobil ishlanma",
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
        name: "Autentifikatsiya va xavfsizlik",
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
        name: "Vositalar va muhandislik",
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
    title: "Ish tajribasi",
    items: [
      {
        role: "Full-Stack Developer & AI Integration Engineer",
        company: "INOFBEE",
        period: "Mart 2024 — Hozir",
        points: [
          "Next.js, NestJS, FastAPI va React yordamida kengaytiriladigan full-stack ilovalar ishlab chiqdim.",
          "Qayta foydalanuvchi frontend arxitektura va backend xizmatlarini qurdim.",
          "Clean Architecture prinsiplari bilan REST va GraphQL API larni loyihaladim va integratsiya qildim.",
          "Redis keshlash va backend optimizatsiyasi orqali API samaradorligini oshirdim.",
          "Docker va Terraform bilan avtomatlashtirilgan CI/CD jarayonlarini qurdim.",
          "LLM va agentic AI ish oqimlarini integratsiya qilib, muhandislik unumdorligini oshirdim.",
        ],
      },
      {
        role: "Full-Stack Developer",
        company: "MiriCanvas",
        period: "Sentyabr 2022 — Yanvar 2024",
        points: [
          "Next.js, React, NestJS va FastAPI bilan ishlab chiqarishga mo'ljallangan full-stack ilovalar yaratdim.",
          "Kengaytiriladigan va qayta foydalanuvchi frontend komponentlar hamda backend xizmatlar qurdim.",
          "Yuqori samarali backend xizmatlar bilan RESTful va GraphQL API larni loyihaladim.",
          "Redis keshlash, ma'lumotlar bazasi optimizatsiyasi va asinxron ishlov berish orqali samaradorlikni oshirdim.",
          "LLM va agentic AI ish oqimlarini integratsiya qilib, aqlli avtomatlashtirishni yo'lga qo'ydim.",
        ],
      },
      {
        role: "Backend Developer",
        company: "CONTEC",
        period: "Mart 2020 — Iyun 2022",
        points: [
          "Python, FastAPI, Node.js va NestJS bilan kengaytiriladigan backend xizmatlar va REST API larni loyihaladim.",
          "Clean Architecture va SOLID prinsiplariga amal qiluvchi modulli arxitekturalar qurdim.",
          "Ma'lumotlar bazalari, Redis keshlash va API samaradorligini optimizatsiya qildim.",
          "Docker bilan xizmatlarni konteynerlash va avtomatlashtirilgan CI/CD ishlab chiqishni amalga oshirdim.",
        ],
      },
    ],
  },
  projects: {
    title: "Loyihalar",
    view: "Barchasini ko'rish",
    feat: "Asosiy loyihalarim",
    items: [
      {
        name: "StaticEngine",
        url: "https://staticengine.com",
        desc: "AI-powered SaaS platform for generating and testing high-performing advertising creatives.",
        tags: ["AI", "SaaS", "Full-Stack"],
        category: "AI Platforma",
      },
      {
        name: "Python Error Analyzer",
        url: "https://python-error-analyzer.vercel.app",
        desc: "Python xatolarini tahlil qiluvchi va tez, aniq tushuntirish hamda yechimlar beruvchi AI-vositasi.",
        tags: ["AI", "Python", "Developer Tool"],
        category: "AI Vositasi",
      },
      {
        name: "TripOut",
        url: "https://tripout.uz",
        desc: "A full-stack travel platform designed to provide users with a modern web experience for discovering and managing travel-related services.",
        tags: ["Full-Stack", "Travel", "API"],
        category: "Veb-platforma",
      },
      {
        name: "devicehub.uz",
        url: "https://devicehub.uz",
        desc: "Mahsulotlarni topish va sotib olish uchun full-stack e-commerce asosida qurilgan onlayn-do'kon platformasi.",
        tags: ["Full-Stack", "E-commerce", "Store"],
        category: "Veb-platforma",
      },
      {
        name: "Mehrob.uz",
        url: "https://apps.apple.com/uz/app/mehrob-fm/id1639298197",
        desc: "A Flutter-based cross-platform mobile application with integrated backend services and complete user flows.",
        tags: ["Flutter", "Mobile", "Backend"],
        category: "Mobil ilova",
      },
    ],
  },
  labels: {
    about: "Men haqimda",
    skills: "Texnologiyalar",
    experience: "Tajriba",
    work: "Loyihalar",
    ai: "AI",
    contact: "Aloqa",
  },
  contact: {
    title: "Bog'lanish",
    sub: "Xalqaro jamoalar bilan masofaviy AI/Full-Stack rollarga ochiqman. Xabar qoldiring yoki to'g'ridan-to'g'ri bog'laning.",
    email: "jabborovhasan853@gmail.com",
    phone: "+8210-57191295",
    github: "https://github.com/Hasanboy1295",
    linkedin: "https://www.linkedin.com/in/khasanboy-abdujabborov-3491a0247/",
    website: "https://devicehub.uz",
  },
  chat: {
    title: "AI'dan so'rang",
    intro: "Khasanboy haqida — ko'nikmalari, tajribasi yoki loyihalari haqida istalgan narsani so'rang. Profili asosida javob beraman.",
    placeholder: "Ko'nikmalarim, tajribam yoki loyihalarim haqida so'rang...",
    send: "Yuborish",
    hint: "OpenAI tomonidan quvvatlanadi",
    suggestions: [
      "Qanday texnologiyalar bilan ishlaysiz?",
      "Qanday loyihalar qurgansiz?",
      "Qancha tajribangiz bor?",
    ],
  },
  footer: "© 2026 Khasanboy Albert. Barcha huquqlar himoyalangan.",
};
