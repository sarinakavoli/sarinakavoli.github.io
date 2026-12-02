export type ProjectId = 'shaghayegh' | 'musicmind' | 'campus' | 'planner' | 'bike' | 'site'

export type Project = {
  name: string
  meta: string
  summary: string
  points: string[]
  tech: string[]
  links: [label: string, url: string][]
  year: string
  short: string
  featured?: boolean
}

export const PROJECTS: Record<ProjectId, Project> = {
  shaghayegh: {
    name: "Shaghayegh",
    meta: "HuskyHack 2026, “Untold Story” award, team of 2, 12 hours",
    summary: "An interactive 3D field of more than 40,000 poppies beneath Damavand Mountain. Each flower represents a victim, a life, and a story that should never be forgotten. Visitors land in the field and walk through thousands of flowers stretching across the landscape.",
    points: [
      "Built with my teammate Hilda Karimpour in only 12 hours at HuskyHack 2026",
      "Rendered a field of 40,000+ poppies as an explorable 3D environment in Three.js",
      "Modelled assets in Blender and used Python in our pipeline",
      "Won the “Untold Story” award; we plan to keep developing it"
    ],
    tech: [
      "Three.js",
      "Blender",
      "Python"
    ],
    links: [
      [
        "See the project",
        "https://lnkd.in/eX_r7tyT"
      ],
      [
        "Devpost",
        "https://lnkd.in/eNmCwF3N"
      ]
    ],
    year: "2026",
    short: "An explorable 3D field of 40,000+ poppies beneath Damavand, built in 12 hours with a teammate. Each flower stands for a life and a story."
  },
  musicmind: {
    name: "MusicMind",
    meta: "Oct 2026 – present, EECS 3311 Software Design",
    summary: "A Java AI agent that turns plain language goals, like “chill songs for studying late at night”, into real Spotify playlists using OpenAI GPT-4o.",
    points: [
      "Integrated the Spotify (OAuth PKCE), Last.fm and OpenAI APIs",
      "Stored listening history and preferences in PostgreSQL",
      "Applied Strategy, Command, Adapter and Facade patterns across a shared JavaFX GUI and CLI core",
      "Wrote 1,039 JUnit tests, including repository tests against embedded PostgreSQL"
    ],
    tech: [
      "Java",
      "JavaFX",
      "OpenAI",
      "PostgreSQL"
    ],
    links: [
      [
        "View on GitHub",
        "https://github.com/sarinakavoli/EECS3311-MusicMind"
      ]
    ],
    year: "2026",
    short: "An AI agent that turns plain language goals into Spotify playlists.",
    featured: true
  },
  campus: {
    name: "YorkU Campus Game",
    meta: "May 2026 – present, undergraduate research, team of 5",
    summary: "A Unity game that helps first year students find their way around York University by exploring playable versions of real campus locations.",
    points: [
      "Built 4 campus levels in Unity/C#, modelling key locations in Blender",
      "Implemented gameplay mechanics and UI that guide new students",
      "Collaborated on Git in a team of 5",
      "Refined gameplay from the feedback of 10+ student playtesters"
    ],
    tech: [
      "Unity",
      "C#",
      "Blender"
    ],
    links: [
      [
        "More on GitHub",
        "https://github.com/sarinakavoli"
      ]
    ],
    year: "2026",
    short: "Four Unity campus levels guiding first year students around York. Undergraduate research."
  },
  planner: {
    name: "Smart Study Planner",
    meta: "Jan – Mar 2026, full stack web app",
    summary: "A full stack study planner that keeps track of assignments with a calendar view, overdue alerts and tracking by category.",
    points: [
      "React front end with calendar view, overdue alerts and categories",
      "5 REST API endpoints in Spring Boot to create, update, delete, search and track tasks",
      "Tasks stored in PostgreSQL",
      "JUnit tests for the REST API"
    ],
    tech: [
      "React",
      "Spring Boot",
      "PostgreSQL"
    ],
    links: [
      [
        "View on GitHub",
        "https://github.com/sarinakavoli/smart-study-planner"
      ]
    ],
    year: "2026",
    short: "A full stack planner with a calendar view, overdue alerts and a REST API."
  },
  bike: {
    name: "Bike Sharing Database",
    meta: "Sep – Dec 2025, database design",
    summary: "A relational database for a real bike sharing platform, designed from business requirements to reporting queries.",
    points: [
      "Turned business requirements into ER diagrams and a normalized schema",
      "Designed a 3NF database with 14 tables",
      "Enforced integrity with keys, constraints and referential rules",
      "Wrote 20+ SQL reporting queries"
    ],
    tech: [
      "SQL Server",
      "SQL"
    ],
    links: [
      [
        "More on GitHub",
        "https://github.com/sarinakavoli"
      ]
    ],
    year: "2025",
    short: "A normalized database with 14 tables for SoBi Hamilton."
  },
  site: {
    name: "This Website",
    meta: "Nov 2026, personal project",
    summary: "This portfolio: a clean multipage site with a hanging, flippable ID badge and light and dark themes.",
    points: [
      "A draggable, flippable hanging ID badge",
      "Light/dark themes that remember your choice"
    ],
    tech: [
      "React",
      "Vite",
      "TypeScript"
    ],
    links: [
      [
        "View the code",
        "https://github.com/sarinakavoli/sarinakavoli.github.io"
      ]
    ],
    year: "2026",
    short: "The site you’re on, with a hanging, flippable ID badge and light and dark themes."
  }
}

export function getProject(id: string | null): Project {
  return id !== null && Object.prototype.hasOwnProperty.call(PROJECTS, id) ? PROJECTS[id as ProjectId] : PROJECTS.shaghayegh
}
