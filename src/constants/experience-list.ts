import type { CardExperience } from "@/interface/molecules/experience-list";

export const DEFAULT_EXPERIENCES: CardExperience[] = [
  {
    id: "exp-1",
    role: "Lead Backend Developer",
    company: "Tech Innovations Corp",
    period: "2024 - Present",
    location: "Jakarta, ID",
    tags: ["Golang", "PostgreSQL", "Redis", "Distributed Systems"],
    image: "https://picsum.photos/seed/tech-corp/200/200",
    description:
      "Architected high-throughput cloud telemetry platforms and real-time streaming pipelines.",
    competency: [
      "Engineered microservices processing 10k+ requests per second with sub-millisecond latencies.",
      "Optimized PostgreSQL database query planning, indexing, and connection pooling.",
      "Architected real-time streaming pipelines utilizing Redis and Kafka.",
    ],
  },
  {
    id: "exp-2",
    role: "Senior Full Stack",
    company: "Fintech Nusantara",
    period: "2022 - 2024",
    location: "Jakarta, ID",
    tags: ["Next.js", "TypeScript", "Microservices", "Kafka"],
    image: "https://picsum.photos/seed/fintech-nusantara/200/200",
    description:
      "Spearheaded headless core banking services and dynamic customer dashboard portals.",
    competency: [
      "Built performant Next.js client-facing interfaces with server components and edge rendering.",
      "Implemented secure OAuth2/JWT authentication and fine-grained role-based access controls.",
      "Integrated payment gateways and real-time financial transaction reconciliation.",
    ],
  },
  {
    id: "exp-3",
    role: "Software Engineer",
    company: "Digital Solusindo",
    period: "2021 - 2022",
    location: "Bandung, ID",
    tags: ["PostgreSQL", "Go", "Docker", "REST API"],
    image: "https://picsum.photos/seed/digital-solusindo/200/200",
    description:
      "Engineered scalable microservices and optimized relational database queries.",
    competency: [
      "Developed robust RESTful APIs following domain-driven design and clean architecture.",
      "Containerized microservices with Docker and set up automated CI/CD deployment pipelines.",
      "Conducted code reviews and improved automated unit test coverage across core modules.",
    ],
  },
  {
    id: "exp-4",
    role: "Cloud Infrastructure Eng",
    company: "Astra Cloud Media",
    period: "2020 - 2021",
    location: "Surabaya, ID",
    tags: ["AWS", "Kubernetes", "CI/CD", "Terraform"],
    image: "https://picsum.photos/seed/astra-cloud/200/200",
    description:
      "Managed containerized infrastructure with automated deployments and observability.",
    competency: [
      "Provisioned cloud resources on AWS using Terraform infrastructure-as-code.",
      "Configured Prometheus, Grafana, and OpenTelemetry monitoring dashboards.",
      "Maintained 99.9% uptime for mission-critical client deployments.",
    ],
  },
  {
    id: "exp-5",
    role: "Junior Web Developer",
    company: "Nusantara Cyber Labs",
    period: "2019 - 2020",
    location: "Jakarta, ID",
    tags: ["React", "HTML/CSS", "JavaScript"],
    image: "https://picsum.photos/seed/cyber-labs/200/200",
    description:
      "Built responsive web applications and collaborated with UI/UX designers.",
    competency: [
      "Created pixel-perfect interactive web pages from Figma design specifications.",
      "Optimized client-side web asset loading times and Core Web Vitals.",
      "Worked closely with QA engineers to debug and fix cross-browser compatibility issues.",
    ],
  },
];
