import type { ExperiencePageItem } from "@/interface/pages/experience-page.interface";

export const FALLBACK_EXPERIENCES: ExperiencePageItem[] = [
  {
    id: "exp-1",
    company: "Tech Innovations Corp",
    location: "Jakarta, Indonesia",
    tags: ["Golang", "PostgreSQL", "Redis", "Distributed Systems", "Docker"],
    jobs: [
      {
        id: "job-1",
        role: "Lead Backend Developer",
        period: "2024 - Present",
        isCurrent: true,
        description:
          "Architected high-throughput cloud telemetry platforms and real-time streaming pipelines.",
        competency: [
          "Engineered microservices processing 10k+ requests per second with sub-millisecond latencies.",
          "Optimized PostgreSQL database query planning, indexing, and connection pooling.",
          "Architected real-time streaming pipelines utilizing Redis and Kafka.",
        ],
      },
    ],
  },
  {
    id: "exp-2",
    company: "Fintech Nusantara",
    location: "Jakarta, Indonesia",
    tags: ["Next.js", "TypeScript", "React", "Microservices", "Kafka"],
    jobs: [
      {
        id: "job-2",
        role: "Senior Full Stack Developer",
        period: "2022 - 2024",
        isCurrent: false,
        description:
          "Spearheaded headless core banking services and dynamic customer dashboard portals.",
        competency: [
          "Built performant Next.js client-facing interfaces with server components and edge rendering.",
          "Implemented secure OAuth2/JWT authentication and fine-grained role-based access controls.",
          "Integrated payment gateways and real-time financial transaction reconciliation.",
        ],
      },
    ],
  },
  {
    id: "exp-3",
    company: "Digital Solusindo",
    location: "Bandung, Indonesia",
    tags: ["PostgreSQL", "Go", "Docker", "REST API", "Clean Architecture"],
    jobs: [
      {
        id: "job-3",
        role: "Software Engineer",
        period: "2021 - 2022",
        isCurrent: false,
        description:
          "Engineered scalable microservices and optimized relational database queries.",
        competency: [
          "Developed robust RESTful APIs following domain-driven design and clean architecture.",
          "Containerized microservices with Docker and set up automated CI/CD deployment pipelines.",
          "Conducted code reviews and improved automated unit test coverage across core modules.",
        ],
      },
    ],
  },
];
