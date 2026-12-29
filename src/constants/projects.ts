import type { ProjectDetailData } from "@/interface/molecules/project-detail";

/** The exact 4 projects requested for the featured showcase */
export const FEATURED_FOUR_PROJECTS: ProjectDetailData[] = [
  {
    id: "77777777-7777-7777-7777-777777777701",
    title: "Onesist",
    description:
      "Full-stack desktop and web workspace for System Analysts: FSD documents, API specs, ERD schemas, test cases, task breakdowns, traceability matrices, and canvas sketches in one place, wired to local CLI AI agents.",
    problem:
      "System analysts produce FSDs, API specs, ERDs, SIT cases, and traceability matrices across scattered files, while AI CLI agents generate artifacts that have no unified viewer or review workflow.",
    solution:
      "Built a Tauri desktop app plus web dashboard with MDXEditor-based FSD analysis, an ERD studio (ReactFlow + Dagre over DBML), parsed OpenAPI spec viewer, sprint/phase task breakdown with Jira and Monday export, SIT case runner, BR-FR-DS-TC traceability with AI gap detection, Excalidraw canvas, and an embedded xterm.js agent terminal.",
    year: "2026",
    tags: [
      "TypeScript",
      "Rust",
      "Tauri",
      "React",
      "ReactFlow",
      "DBML",
      "Excalidraw",
      "LLM Agents",
    ],
    link: "https://onesist.rogasper.com",
  },
  {
    id: "77777777-7777-7777-7777-777777777702",
    title: "TypeScript Gateway",
    description:
      "Production-grade HTTP API gateway written in pure TypeScript on native node:http — zero runtime dependencies, one process, no frameworks.",
    problem:
      "Most gateways pull in a framework, router, HTTP client, metrics library, and dozens of transitive packages before proxying a single byte, inflating the audit surface and supply-chain risk.",
    solution:
      "Implemented every hot-path component — radix router, connection pool, circuit breaker, cache, compression — on the Node.js standard library, reaching sub-10ms P99 latency and 150k+ req/s throughput with a node_modules you can read in one sitting.",
    year: "2026",
    tags: [
      "TypeScript",
      "Node.js",
      "API Gateway",
      "Radix Router",
      "Circuit Breaker",
      "Zero Dependencies",
    ],
    link: "https://tsgate.diama.dev",
  },
  {
    id: "77777777-7777-7777-7777-777777777703",
    title: "Patok",
    description:
      "Indonesian spatial boundaries and address cleansing platform covering 38 provinces down to RT/RW, roads, and POIs by combining Kemendagri and OpenStreetMap data.",
    problem:
      "Inconsistent regional boundary datasets and unstructured address data across Indonesia made geospatial queries, reverse geocoding, and jurisdiction lookups slow and inaccurate.",
    solution:
      "Engineered a spatial data platform on PostGIS with automated GeoJSON harvesting pipelines, geometry compression, hierarchical boundary explorer APIs via Hono, and an interactive MapLibre GL web client.",
    year: "2026",
    tags: [
      "TypeScript",
      "PostGIS",
      "PostgreSQL",
      "Hono",
      "MapLibre GL",
      "Python",
      "GIS",
    ],
    link: "https://patok.diama.dev",
  },
  {
    id: "77777777-7777-7777-7777-777777777705",
    title: "Blindfold",
    description:
      "Secret redaction boundary for LLM agents: registers actual .env values and their transforms so they are masked before the model ever sees them.",
    problem:
      "Agent harnesses scan tool output for credential patterns such as sk- or xoxb-, so non-patterned secrets like SUDO_PASSWORD pass straight to the model, and base64/hex/reversed variants slip past the same scanner.",
    solution:
      "Took the opposite approach: register real values and their transforms into the harness exact-substring scrub boundary, so no pattern guessing is involved and a byte match is masked. Python standard library only.",
    year: "2026",
    tags: ["Python", "Security", "Secret Redaction", "LLM Agents"],
    link: "https://github.com/wicahma/blindfold",
  },
];

export const TARGET_ORDER = [
  "Onesist",
  "TypeScript Gateway",
  "Patok",
  "Blindfold",
];
