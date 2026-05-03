export interface Skill {
  name: string;
  category: string;
  description: string;
  borderColor: "cyan" | "violet";
}

export const skills: Skill[] = [
  {
    name: "C / C++",
    category: "Systems",
    description: "Low-level system programming, memory management, HTTP servers, and concurrent I/O.",
    borderColor: "cyan",
  },
  {
    name: "Python",
    category: "Backend",
    description: "Backend development, automation, scripting, and AI/ML integration.",
    borderColor: "cyan",
  },
  {
    name: "FastAPI",
    category: "Backend",
    description: "High-performance REST APIs with async processing and automatic documentation.",
    borderColor: "violet",
  },
  {
    name: "Docker",
    category: "DevOps",
    description: "Containerization, multi-service environments, and deployment pipelines.",
    borderColor: "cyan",
  },
  {
    name: "PostgreSQL",
    category: "Data",
    description: "Relational database design, queries, and integration with backend services.",
    borderColor: "violet",
  },
  {
    name: "Linux",
    category: "Systems",
    description: "System administration, shell scripting, and server configuration.",
    borderColor: "cyan",
  },
  {
    name: "AI / LLMs",
    category: "AI",
    description: "Multi-LLM orchestration, RAG pipelines, and AI-enabled applications.",
    borderColor: "violet",
  },
  {
    name: "DevOps",
    category: "Infrastructure",
    description: "CI/CD, NGINX, ELK Stack, HashiCorp Vault, and infrastructure automation.",
    borderColor: "cyan",
  },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    items: ["C", "C++", "Python", "Bash", "SQL"],
  },
  {
    title: "Backend & APIs",
    items: ["FastAPI", "REST APIs", "Async Processing", "API Design"],
  },
  {
    title: "Databases & Search",
    items: ["PostgreSQL", "Qdrant", "Vector DBs"],
  },
  {
    title: "DevOps & Infrastructure",
    items: ["Docker", "NGINX", "Linux", "CI/CD", "Microservices"],
  },
  {
    title: "Security & Observability",
    items: ["ELK Stack", "HashiCorp Vault", "ModSecurity", "Monitoring"],
  },
  {
    title: "Concepts",
    items: ["Network Programming", "System Design", "Distributed Systems", "Task Orchestration"],
  },
];
