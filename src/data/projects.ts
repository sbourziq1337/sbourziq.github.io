export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  image: string;
  link?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "najda",
    title: "Najda — AI Emergency Response",
    subtitle: "1st Place, CureCode Hackathon (Feb 2026)",
    description:
      "An autonomous multi-agent emergency triage system with planning, execution, and monitoring components. Built for real-world emergency scenarios with intelligent decision-making pipelines.",
    stack: ["Python", "FastAPI", "Multi-Agent AI"],
    image: "/images/project-najda.jpg",
    featured: true,
  },
  {
    id: "retrieval",
    title: "Intelligent Document Retrieval",
    subtitle: "AI-Powered Search Pipeline",
    description:
      "FastAPI backend for document ingestion and retrieval. Asynchronous processing with PostgreSQL and Qdrant for scalable search. Multi-LLM orchestration for AI-assisted retrieval use cases.",
    stack: ["FastAPI", "PostgreSQL", "Qdrant", "LLMs"],
    image: "/images/project-retrieval.jpg",
  },
  {
    id: "transcendence",
    title: "ft_transcendence",
    subtitle: "Secure Infrastructure & Observability",
    description:
      "Full-stack multiplayer web app with hardened deployment. ModSecurity WAF for attack protection, ELK Stack for centralized logging and security event visibility.",
    stack: ["Docker", "NGINX", "ELK", "ModSecurity"],
    image: "/images/project-transcendence.jpg",
  },
];
