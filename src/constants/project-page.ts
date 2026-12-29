import type { ProjectPageItem } from "@/interface/pages/project-page.interface";

export const FALLBACK_PROJECTS: ProjectPageItem[] = [
  {
    id: "proj-1",
    title: "Distributed Cloud Telemetry Platform",
    description:
      "Real-time infrastructure monitoring platform with high-throughput stream ingestion and distributed tracing.",
    problem:
      "Existing monolithic APM tools struggled with memory pressure and high tail latencies during sudden traffic spikes.",
    solution:
      "Designed event-driven ingestion workers with Go channels and Redis ring buffers, achieving 50,000 events/sec throughput.",
    year: "2024",
    tags: ["Go", "Redis", "Kafka", "TimescaleDB", "Docker"],
    link: "https://github.com/wicahma",
  },
  {
    id: "proj-2",
    title: "NexCommerce Headless Storefront",
    description:
      "Enterprise e-commerce platform built with a modular headless architecture for lightning-fast catalog navigation.",
    problem:
      "Traditional server-rendered e-commerce pages suffered from sluggish time-to-interactive and slow layout recalculations.",
    solution:
      "Leveraged Next.js Server Components with edge-cached GraphQL queries to attain sub-100ms LCP on product detail pages.",
    year: "2023",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GraphQL"],
    link: "https://github.com/wicahma",
  },
  {
    id: "proj-3",
    title: "Enterprise Document AI Parser",
    description:
      "Automated financial document processing pipeline utilizing OCR and LLM embeddings for structured verification.",
    problem:
      "Manual verification of thousands of invoices and contracts daily led to costly processing delays and input errors.",
    solution:
      "Engineered async task queues with vector similarity search in PostgreSQL via pgvector, reducing review times by 80%.",
    year: "2023",
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "LangChain"],
    link: "https://github.com/wicahma",
  },
  {
    id: "proj-4",
    title: "Modular Monolith Go Starter Kit",
    description:
      "Production-ready Go backend starter kit featuring clean vertical slice architecture and zero-reflection JSON handlers.",
    problem:
      "Microservices overhead often introduces high operational complexity and debugging friction for medium-scale teams.",
    solution:
      "Implemented modular monolith domain isolation communicating through strict interfaces with automated database migrations.",
    year: "2024",
    tags: ["Go", "PostgreSQL", "sqlc", "Docker", "REST API"],
    link: "https://github.com/wicahma",
  },
];
