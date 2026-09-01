import type { Content } from "../content-types";

export const ru: Content = {
  nav: [
    { href: "#about", label: "Обо мне" },
    { href: "#tech", label: "Технологии" },
    { href: "#experience", label: "Опыт" },
    { href: "#projects", label: "Проекты" },
    { href: "#contact", label: "Контакты" },
  ],
  hero: {
    badge: "6+ лет опыта",
    name: "Хасанбой Альберт",
    role: "AI-инженер и Full-Stack разработчик",
    sub: "AI и Full-Stack инженер, создающий AI-продукты, масштабируемые веб-приложения, SaaS-платформы и продакшн-бэкенд-системы. Специализация: LLM-интеграции, AI-агенты, RAG, TypeScript, React, Next.js, Node.js, Python, AWS и облачная разработка.",
    location: "Сеул, Южная Корея",
    cta1: "Мои проекты",
    cta2: "Контакты",
    chatTag: "Спросите моего AI обо мне — он знает всё.",
    stats: [
      { value: "6+", label: "лет опыта" },
      { value: "20+", label: "проектов" },
      { value: "4", label: "языка" },
    ],
    langs: [
      { code: "EN", label: "English", level: "Свободно" },
      { code: "KO", label: "한국어", level: "Свободно" },
      { code: "UZ", label: "O'zbek", level: "Родной" },
      { code: "RU", label: "Русский", level: "Базовый" },
    ],
  },
  about: {
    title: "Обо мне",
    body: [
      "Я Full-Stack инженер с опытом 6+ лет в создании масштабируемых веб-приложений, бэкенд-систем, SaaS-платформ и AI-продуктов.",
      "Моя ключевая экспертиза включает TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Python, REST и GraphQL API, PostgreSQL, MongoDB, Redis, а также облачную разработку с AWS и Docker.",
      "Проектирую производственные архитектуры, строю надёжные API и CI/CD пайплайны, интегрирую LLM и AI-агентов, разрабатываю RAG и API-ориентированные AI-решения. Также уделяю внимание производительности, безопасности, масштабируемости и поддерживаемости кода.",
      "Комфортно работаю по всему стеку — от фронтенд-интерфейсов и бэкенд-архитектуры до баз данных, облачной инфраструктуры и AI-интеграций. Эффективно работаю в Agile-командах, чётко общаюсь и быстро адаптируюсь к новым технологиям и техническим задачам."
    ],
  },
  tech: {
    title: "Технологии",
    subtitle: "Основные инструменты и технологии, с которыми я работаю ежедневно.",
    groups: [
      {
        name: "Языки программирования",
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
        name: "Backend и API",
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
        name: "Базы данных",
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
        name: "AI инженерия",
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
        name: "DevOps и облако",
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
        name: "Поиск и данные",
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
        name: "Мобильная разработка",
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
        name: "Аутентификация и безопасность",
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
        name: "Инструменты и инжиниринг",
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
    title: "Опыт работы",
    items: [
      {
        role: "Full-Stack Разработчик & AI Интегратор",
        company: "INOFBEE",
        period: "Март 2024 — Настоящее время",
        points: [
          "Разрабатывал масштабируемые full-stack приложения на Next.js, NestJS, FastAPI и React.",
          "Строил переиспользуемую фронтенд-архитектуру и бэкенд-сервисы.",
          "Проектировал и интегрировал REST и GraphQL API по принципам Clean Architecture.",
          "Улучшил производительность API с помощью Redis кэширования и оптимизации бэкенда.",
          "Строил автоматизированные CI/CD пайплайны с Docker и Terraform.",
          "Интегрировал LLM и agentic AI рабочие процессы для повышения продуктивности.",
        ],
      },
      {
        role: "Full-Stack Разработчик",
        company: "MiriCanvas",
        period: "Сентябрь 2022 — Январь 2024",
        points: [
          "Создавал full-stack приложения на Next.js, React, NestJS и FastAPI.",
          "Разрабатывал переиспользуемые компоненты и модульные бэкенд-сервисы.",
          "Проектировал RESTful и GraphQL API с высокопроизводительными сервисами.",
          "Повышал производительность через Redis кэширование, оптимизацию БД и асинхронную обработку.",
          "Интегрировал LLM и agentic AI рабочие процессы для интеллектуальной автоматизации.",
        ],
      },
      {
        role: "Backend Разработчик",
        company: "CONTEC",
        period: "Март 2020 — Июнь 2022",
        points: [
          "Проектировал масштабируемые бэкенд-сервисы и REST API на Python, FastAPI, Node.js и NestJS.",
          "Строил модульные архитектуры по принципам Clean Architecture и SOLID.",
          "Оптимизировал базы данных, Redis кэширование и производительность API.",
          "Контейнеризировал сервисы с Docker и поддерживал автоматизированные CI/CD пайплайны.",
        ],
      },
    ],
  },
  projects: {
    title: "Проекты",
    view: "Смотреть все",
    feat: "Мои основные проекты",
    items: [
      {
        name: "StaticEngine",
        url: "https://staticengine.com",
        desc: "AI-платформа SaaS для генерации и тестирования высокоэффективных рекламных креативов.",
        tags: ["AI", "SaaS", "Full-Stack"],
        category: "AI Платформа",
      },
      {
        name: "Python Error Analyzer",
        url: "https://python-error-analyzer.vercel.app",
        desc: "AI-инструмент, который анализирует ошибки Python и даёт мгновенные понятные объяснения и решения.",
        tags: ["AI", "Python", "Developer Tool"],
        category: "AI Инструмент",
      },
      {
        name: "TripOut",
        url: "https://tripout.uz",
        desc: "Полнофункциональная платформа для путешествий с современным веб-интерфейсом для поиска и управления туристическими услугами.",
        tags: ["Full-Stack", "Travel", "API"],
        category: "Веб-платформа",
      },
      {
        name: "devicehub.uz",
        url: "https://devicehub.uz",
        desc: "Полнофункциональная платформа интернет-магазина на базе full-stack e-commerce для поиска и покупки товаров.",
        tags: ["Full-Stack", "E-commerce", "Store"],
        category: "Веб-платформа",
      },
      {
        name: "Mehrob.uz",
        url: "https://apps.apple.com/uz/app/mehrob-fm/id1639298197",
        desc: "Кроссплатформенное мобильное приложение на Flutter с интегрированными бэкенд-сервисами и полными пользовательскими сценариями.",
        tags: ["Flutter", "Mobile", "Backend"],
        category: "Мобильное приложение",
      },
    ],
  },
  labels: {
    about: "Обо мне",
    skills: "Технологии",
    experience: "Опыт",
    work: "Проекты",
    ai: "AI",
    contact: "Контакты",
  },
  contact: {
    title: "Связаться",
    sub: "Открыт для удалённой AI/Full-Stack работы с международными командами. Оставьте сообщение или свяжитесь напрямую.",
    email: "jabborovhasan853@gmail.com",
    phone: "+8210-57191295",
    github: "https://github.com/Hasanboy1295",
    linkedin: "https://www.linkedin.com/in/khasanboy-abdujabborov-3491a0247/",
    website: "https://devicehub.uz",
  },
  chat: {
    title: "Спросить AI",
    intro: "Спросите меня о Хасанбое — его навыках, опыте или проектах. Я отвечу на основе его профиля.",
    placeholder: "Спросите о моих навыках, опыте или проектах...",
    send: "Отправить",
    hint: "Работает на OpenAI",
    suggestions: [
      "С какими технологиями вы работаете?",
      "Какие проекты вы создали?",
      "Сколько у вас опыта?",
    ],
  },
  footer: "© 2026 Хасанбой Альберт. Все права защищены.",
};
