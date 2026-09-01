import type { Content } from "../content-types";

export const ko: Content = {
  nav: [
    { href: "#about", label: "소개" },
    { href: "#tech", label: "기술" },
    { href: "#experience", label: "경력" },
    { href: "#projects", label: "프로젝트" },
    { href: "#contact", label: "연락처" },
  ],
  hero: {
    badge: "6년+ 경력",
    name: "카산보이 알베르트",
    role: "AI 엔지니어 & 풀스택 개발자",
    sub: "AI 기반 제품, 확장 가능한 웹 애플리케이션, SaaS 플랫폼, 프로덕션용 백엔드 시스템을 구축하는 AI & 풀스택 엔지니어입니다. LLM 통합, AI 에이전트, RAG, TypeScript, React, Next.js, Node.js, Python, AWS 및 클라우드 개발에 특화되어 있습니다.",
    location: "서울, 대한민국",
    cta1: "내 프로젝트",
    cta2: "연락처",
    chatTag: "저의 AI에게 저에 대해 물어보세요 — 모든 것을 알고 있습니다.",
    stats: [
      { value: "6+", label: "년 경력" },
      { value: "20+", label: "프로젝트" },
      { value: "4", label: "언어" },
    ],
    langs: [
      { code: "EN", label: "English", level: "유창함" },
      { code: "KO", label: "한국어", level: "유창함" },
      { code: "UZ", label: "O'zbek", level: "모국어" },
      { code: "RU", label: "Русский", level: "기초" },
    ],
  },
  about: {
    title: "소개",
    body: [
      "저는 6년 이상의 경력을 가진 풀스택 엔지니어로, 확장 가능한 웹 애플리케이션, 백엔드 시스템, SaaS 플랫폼, AI 기반 제품을 구축합니다.",
      "핵심 전문 분야는 TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Python, REST 및 GraphQL API, PostgreSQL, MongoDB, Redis, 그리고 AWS와 Docker를 활용한 클라우드 네이티브 개발입니다.",
      "프로덕션에 적합한 아키텍처 설계, 안정적인 API와 CI/CD 파이프라인 구축, LLM 및 AI 에이전트 통합, RAG와 API 기반 AI 솔루션 개발을 담당합니다. 또한 애플리케이션 성능, 보안, 확장성, 유지보수 가능한 코드에 집중합니다.",
      "프론트엔드 인터페이스부터 백엔드 아키텍처, 데이터베이스, 클라우드 인프라, AI 통합까지 전체 스택 전반에 걸쳐 편안하게 작업합니다. Agile 팀에서 효과적으로 협업하며 명확하게 소통하고 새로운 기술과 기술적 과제에 빠르게 적응합니다."
    ],
  },
  tech: {
    title: "기술",
    subtitle: "매일 사용하는 핵심 도구와 기술입니다.",
    groups: [
      {
        name: "프로그래밍 언어",
        items: [
          "TypeScript",
          "JavaScript",
          "Python",
          "Java",
          "PHP"
        ],
      },
      {
        name: "프론트엔드",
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
        name: "백엔드 & API",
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
        name: "데이터베이스",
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
        name: "AI 엔지니어링",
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
        name: "DevOps & 클라우드",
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
        name: "검색 & 데이터",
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
        name: "모바일 개발",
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
        name: "인증 & 보안",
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
        name: "도구 & 엔지니어링",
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
    title: "경력",
    items: [
      {
        role: "Full-Stack 개발자 & AI 통합 엔지니어",
        company: "INOFBEE",
        period: "2024년 3월 — 현재",
        points: [
          "Next.js, NestJS, FastAPI, React를 사용하여 확장 가능한 full-stack 애플리케이션을 설계 및 개발했습니다.",
          "재사용 가능한 프론트엔드 아키텍처와 백엔드 서비스를 구축했습니다.",
          "Clean Architecture 원칙으로 REST 및 GraphQL API를 설계하고 통합했습니다.",
          "Redis 캐싱과 백엔드 최적화로 API 성능을 개선했습니다.",
          "Docker와 Terraform으로 자동화된 CI/CD 파이프라인을 구축했습니다.",
          "LLM 및 agentic AI 워크플로우를 통합하여 엔지니어링 생산성을 향상시켰습니다.",
        ],
      },
      {
        role: "Full-Stack 개발자",
        company: "MiriCanvas",
        period: "2022년 9월 — 2024년 1월",
        points: [
          "Next.js, React, NestJS, FastAPI로 프로덕션 환경의 full-stack 애플리케이션을 개발했습니다.",
          "확장성과 유지보수성에 중점을 둔 재사용 컴포넌트와 모듈형 백엔드 서비스를 구축했습니다.",
          "고성능 백엔드 서비스와 함께 RESTful 및 GraphQL API를 설계 및 통합했습니다.",
          "Redis 캐싱, DB 최적화, 비동기 처리를 통해 성능을 개선했습니다.",
          "LLM 및 agentic AI 워크플로우를 통합하여 지능형 자동화를 구현했습니다.",
        ],
      },
      {
        role: "백엔드 개발자",
        company: "CONTEC",
        period: "2020년 3월 — 2022년 6월",
        points: [
          "Python, FastAPI, Node.js, NestJS로 확장 가능한 백엔드 서비스와 REST API를 설계 및 구현했습니다.",
          "Clean Architecture와 SOLID 원칙에 따른 모듈형 아키텍처를 구축했습니다.",
          "DB, Redis 캐싱, API 성능을 최적화하여 확장성과 응답 속도를 개선했습니다.",
          "Docker로 서비스를 컨테이너화하고 자동화된 CI/CD 워크플로우를 지원했습니다.",
        ],
      },
    ],
  },
  projects: {
    title: "프로젝트",
    view: "모두 보기",
    feat: "주요 프로젝트",
    items: [
      {
        name: "StaticEngine",
        url: "https://staticengine.com",
        desc: "고성능 광고 크리에이티브를 생성하고 테스트하는 AI 기반 SaaS 플랫폼입니다.",
        tags: ["AI", "SaaS", "Full-Stack"],
        category: "AI 플랫폼",
      },
      {
        name: "Python Error Analyzer",
        url: "https://python-error-analyzer.vercel.app",
        desc: "Python 오류를 분석하고 즉각적인 이해하기 쉬운 설명과 해결책을 제공하는 AI 도구입니다.",
        tags: ["AI", "Python", "Developer Tool"],
        category: "AI 도구",
      },
      {
        name: "TripOut",
        url: "https://tripout.uz",
        desc: "현대적인 웹 경험을 제공하여 여행 관련 서비스를 발견하고 관리할 수 있는 풀스택 여행 플랫폼입니다.",
        tags: ["Full-Stack", "Travel", "API"],
        category: "웹 플랫폼",
      },
      {
        name: "devicehub.uz",
        url: "https://devicehub.uz",
        desc: "제품을 탐색하고 구매할 수 있는 풀스택 전자상거래 기반의 온라인 스토어 플랫폼입니다.",
        tags: ["Full-Stack", "E-commerce", "Store"],
        category: "웹 플랫폼",
      },
      {
        name: "Mehrob.uz",
        url: "https://apps.apple.com/uz/app/mehrob-fm/id1639298197",
        desc: "백엔드 서비스와 완전한 사용자 흐름이 통합된 Flutter 기반 크로스플랫폼 모바일 애플리케이션입니다.",
        tags: ["Flutter", "Mobile", "Backend"],
        category: "모바일 앱",
      },
    ],
  },
  labels: {
    about: "소개",
    skills: "기술",
    experience: "경력",
    work: "프로젝트",
    ai: "AI",
    contact: "연락처",
  },
  contact: {
    title: "연락하기",
    sub: "국제 팀과의 원격 AI/Full-Stack 역할에 열려 있습니다. 메시지를 남겨주세요.",
    email: "jabborovhasan853@gmail.com",
    phone: "+8210-57191295",
    github: "https://github.com/Hasanboy1295",
    linkedin: "https://www.linkedin.com/in/khasanboy-abdujabborov-3491a0247/",
    website: "https://devicehub.uz",
  },
  chat: {
    title: "AI에게 물어보기",
    intro: "카산보이에 대해 무엇이든 물어보세요 — 기술, 경력, 프로젝트. 그의 프로필을 바탕으로 답변해 드립니다.",
    placeholder: "제 기술, 경력, 프로젝트에 대해 물어보세요...",
    send: "보내기",
    hint: "OpenAI 기반",
    suggestions: [
      "어떤 기술을 사용하시나요?",
      "어떤 프로젝트를 만드셨나요?",
      "경력이 얼마나 되나요?",
    ],
  },
  footer: "© 2026 카산보이 알베르트. 모든 권리 보유.",
};
