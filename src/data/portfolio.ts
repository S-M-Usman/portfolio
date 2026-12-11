export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number; icon?: string }[];
}

export const PORTFOLIO_DATA = {
  name: "Developer Portfolio",
  title: "Full-Stack Software Engineer & AI Builder",
  bio: "Building robust web applications, modern developer tools, and intelligent AI-powered solutions with exceptional user experiences.",
  location: "San Francisco, CA (Remote)",
  email: "developer@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",

  projects: [
    {
      id: "ai-code-companion",
      title: "AI Code Companion",
      description: "An intelligent context-aware developer assistant integrating LLMs with local AST analysis.",
      longDescription: "Built a high-performance agentic coding assistant that parses project structure, runs tests, and suggests precise refactoring patches with real-time feedback loops.",
      tags: ["TypeScript", "Next.js", "Anthropic API", "Tailwind CSS", "MCP"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      id: "cloud-pulse-dashboard",
      title: "CloudPulse Analytics",
      description: "Real-time infrastructure monitoring dashboard with predictive telemetry and anomaly detection.",
      longDescription: "Engineered a scalable multi-cloud monitoring dashboard featuring live websockets, custom time-series charts, and automated incident response hooks.",
      tags: ["React", "Node.js", "WebSocket", "Tailwind CSS", "Chart.js"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      id: "dev-nexus-hub",
      title: "DevNexus CLI & Hub",
      description: "A centralized plugin ecosystem and command runner for multi-agent software workflows.",
      longDescription: "Created a modular CLI tool that orchestrates parallel tasks, manages environment configs, and connects securely to remote MCP servers.",
      tags: ["Node.js", "TypeScript", "MCP", "Commander"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
    }
  ] as Project[],

  skills: [
    {
      name: "Frontend",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML5 / CSS3", level: 95 },
      ]
    },
    {
      name: "Backend & Cloud",
      skills: [
        { name: "Node.js / Express", level: 90 },
        { name: "Python / FastAPI", level: 85 },
        { name: "PostgreSQL / Prisma", level: 85 },
        { name: "REST & GraphQL APIs", level: 90 },
      ]
    },
    {
      name: "AI & Tools",
      skills: [
        { name: "LLM Integration & Prompting", level: 95 },
        { name: "Model Context Protocol (MCP)", level: 90 },
        { name: "Git & CI/CD Pipelines", level: 90 },
        { name: "Docker & Kubernetes", level: 80 },
      ]
    }
  ] as SkillCategory[],

  experience: [
    {
      role: "Senior Full-Stack Engineer",
      company: "AI Systems Inc.",
      period: "2024 — Present",
      description: "Leading development of agentic AI workflows, developer tools, and cloud-native architecture.",
    },
    {
      role: "Full-Stack Software Engineer",
      company: "CloudScale Technologies",
      period: "2022 — 2024",
      description: "Architected high-throughput microservices and responsive frontend dashboard applications.",
    },
    {
      role: "Frontend Developer",
      company: "Digital Craft Studio",
      period: "2020 — 2022",
      description: "Created bespoke web experiences, animations, and accessible design systems for enterprise clients.",
    }
  ]
};
