export interface TimelineItem {
  date: string;
  title: string;
  subtitle?: string;
  description: string;
}

export const timeline: TimelineItem[] = [
  {
    date: "Oct 2023 – Present",
    title: "1337 Coding School (42 Network / UM6P)",
    subtitle: "Software Engineering Curriculum",
    description:
      "Level 10.83 Common Core completed. Relevant coursework: Algorithms, system design, distributed systems, databases, network programming.",
  },
  {
    date: "Feb 2026",
    title: "CureCode Hackathon — 1st Place",
    subtitle: "Among 50+ teams",
    description:
      "Built an autonomous multi-agent emergency response system (Najda) with planning, execution, and monitoring components.",
  },
  {
    date: "Mar 2026",
    title: "Intelligent Document Retrieval System",
    subtitle: "Personal Project",
    description:
      "FastAPI backend with PostgreSQL and Qdrant for scalable search pipelines. Multi-LLM orchestration for AI-assisted retrieval.",
  },
  {
    date: "Dec 2025",
    title: "ft_transcendence",
    subtitle: "1337 Project",
    description:
      "Secure infrastructure deployment with Docker, ModSecurity WAF, and ELK Stack for centralized logging and security monitoring.",
  },
  {
    date: "Sep 2025",
    title: "Inception",
    subtitle: "1337 Project",
    description:
      "Docker-based multi-service infrastructure with NGINX, WordPress, MariaDB, TLS, network isolation, and least-privilege access.",
  },
  {
    date: "Aug 2025",
    title: "Webserv",
    subtitle: "1337 Project",
    description:
      "HTTP/1.1 web server built from scratch in C++ with non-blocking I/O, request parsing, routing, static file serving, and CGI execution.",
  },
];
