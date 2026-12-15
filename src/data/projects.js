// Each project is a specimen: a little bug drawn in Creature.jsx, shown under the lens.
export const projects = [
  {
    id: "adventure",
    short: "coding adventure",
    latin: "Ludens codicis",
    title: "Coding Adventure",
    blurb:
      "A personal continuation of a team hackathon project, expanded into five playable coding games.",
    notes: ["five playable modes", "data-driven challenges", "keyboard + reduced motion", "local scores + badges"],
    tags: ["JavaScript", "HTML", "CSS", "localStorage", "Node.js tests"],
    links: [
      { label: "Play", href: "https://coding-adventure-sigma.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/coding-adventure" },
      { label: "Original team project", href: "https://github.com/Milktea0408/Hackathon" },
    ],
    image: "/projects/coding-adventure.png",
    color: "#FFD23F",
    tint: "#FFE9A8",
    creature: "A yellow bug in a pink crown, waving a little pixel sword.",
  },
  {
    id: "cell",
    short: "cell annotation",
    latin: "Cellula annotata",
    title: "Interactive Cell Annotation Platform",
    blurb: "A microscopy image viewer with layered annotation tools and a sample demo workflow.",
    notes: ["zoom + layered tools", "JSON + composite export", "FastAPI image processing", "synthetic sample image"],
    tags: ["React", "TypeScript", "FastAPI", "SQLite", "OpenSlide", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/CellAnnotation" }],
    image: "/projects/cell-annotation.png",
    color: "#FF7BAC",
    tint: "#FFC9DC",
    creature: "A pink cell inside a dashed annotation box tagged cell #12.",
  },
  {
    id: "spend",
    short: "spend wise",
    latin: "Nummus prudens",
    title: "Spend Wise",
    blurb: "Budgeting, transactions and personal finance workflows, with AI help from Gemini.",
    notes: ["budgets", "transactions", "Gemini insights"],
    tags: ["React", "Spring Boot", "PostgreSQL", "Gemini"],
    links: [],
    image: "/projects/spendwise.png",
    color: "#7BD88F",
    tint: "#CFF3D6",
    creature: "A green bug with a sprout on its head, holding a gold coin.",
  },
  {
    id: "crypto",
    short: "cryptochat",
    latin: "Garrulus cryptus",
    title: "CryptoChat",
    blurb: "An AI chat for crypto, with live market data and portfolio features.",
    notes: ["OpenAI chat", "Node/Express API", "MongoDB", "Alpha Vantage + Twelve Data"],
    tags: ["React", "Node.js", "MongoDB", "JWT", "OpenAI", "REST APIs"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/cryptochat" }],
    image: "/projects/cryptochat.png",
    color: "#7FC8FF",
    tint: "#CDEBFF",
    creature: "A blue bug typing in a speech bubble, with a gold key.",
  },
  {
    id: "analyzer",
    short: "connection analyzer",
    latin: "Umbra fugiens",
    title: "Instagram Connection Analyzer",
    blurb: "Finds who stopped following you, from your own Instagram export, entirely on your device.",
    notes: ["local processing", "Instagram JSON parser", "filters + CSV export", "accessible tabs"],
    tags: ["JavaScript", "Web Workers", "File API", "CSV", "Testing"],
    links: [
      { label: "Live", href: "https://connection-analyzer.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/WhoUnfollowed" },
    ],
    image: "/projects/instagram-connection-analyzer.png",
    color: "#C9BBFF",
    tint: "#EEE9FF",
    creature: "A pale lilac bug with a minus one tag and a magnifying glass.",
  },
  {
    id: "ats",
    short: "ats game",
    latin: "Curriculum ludicrum",
    title: "Can You Pass the ATS?",
    blurb: "A résumé scoring game for early-career candidates.",
    notes: ["rule-based scoring", "SWE + data roles", "7 concise feedback items", "local state"],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"],
    links: [
      { label: "Live", href: "https://ats-game-xi.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/ats-game" },
    ],
    image: "/projects/ats-game.png",
    color: "#FFB067",
    tint: "#FFE0C2",
    creature: "An orange bug holding a ticked-off résumé, with a score of 92.",
  },
];

export const skills = [
  "React", "TypeScript", "Python", "FastAPI", "Java", "SQL",
  "Docker", "REST APIs", "MongoDB", "CI/CD", "Testing", "OpenAI",
];

export const RESUME = "/Ei-Phyu-Phyu-Mon-CV.pdf";
export const EMAIL = "mailto:eppmon27@gmail.com";
export const GITHUB = "https://github.com/eppm27";
export const LINKEDIN = "https://www.linkedin.com/in/ei-phyu-phyu-mon-8517181ba/";
