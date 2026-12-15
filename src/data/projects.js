// Each project is a specimen: a little bug drawn in Creature.jsx, shown under the lens.
// `report` feeds its lab report page (/lab/<id>). Facts come from each repo's README and the CV.
// `image: null` shows a drawn plate until a real screenshot is added to public/projects.
export const projects = [
  {
    id: "adventure",
    short: "coding adventure",
    latin: "Ludens codicis",
    title: "Coding Adventure",
    blurb:
      "A personal continuation of a team hackathon project, expanded into five playable coding games.",
    notes: ["five playable modes", "72 quiz questions", "keyboard + reduced motion", "local scores + badges"],
    tags: ["JavaScript", "HTML", "CSS", "localStorage", "Node.js tests"],
    links: [
      { label: "Play", href: "https://coding-adventure-sigma.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/coding-adventure" },
      { label: "Original team project", href: "https://github.com/Milktea0408/Hackathon" },
    ],
    image: "/projects/coding-adventure.webp",
    color: "#FFD23F",
    tint: "#FFE9A8",
    creature: "A yellow bug in a pink crown, waving a little pixel sword.",
    report: {
      aim: "Teach Years 7–12 students and beginner programmers coding ideas through short browser games, with no account or download.",
      method: [
        "Started from a two-mode team hackathon prototype, then carried it on as a personal continuation.",
        "Plain HTML, CSS and JavaScript ES modules: no framework, backend or build step.",
        "Refactored state and rendering, replaced the question bank and added three new game modes.",
        "Node.js checks for the question data and the game logic.",
      ],
      results: [
        "Five modes: Escape Room, Choose Your Adventure, Code Builder, Debug Dash and Creative Lab.",
        "72 quiz questions with explanations, plus 9 Code Builder puzzles across three difficulties.",
        "Keyboard controls, visible focus, a focus-contained dialog and reduced-motion support.",
        "Personal bests and badges saved in the browser, with safe recovery when storage is unavailable.",
      ],
      discussion: [
        "The original team history is preserved, and the repo spells out which work came from the team and which came after.",
        "Creative Lab runs a fixed list of commands instead of arbitrary JavaScript, so it stays safe for students.",
      ],
    },
  },
  {
    id: "cell",
    short: "cell annotation",
    latin: "Cellula annotata",
    title: "Interactive Cell Annotation Platform",
    blurb: "A microscopy image viewer with layered annotation tools, built by a team of five.",
    notes: ["zoom + layered tools", "SVS slide tiling", "FastAPI image processing", "admin user management"],
    tags: ["React", "TypeScript", "FastAPI", "SQLite", "OpenSlide", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/CellAnnotation" }],
    image: "/projects/cell-annotation.webp",
    color: "#FF7BAC",
    tint: "#FFC9DC",
    creature: "A pink cell inside a dashed annotation box tagged cell #12.",
    report: {
      aim: "Give researchers one place to upload huge microscopy slides, annotate cells and export the results.",
      method: [
        "React, Vite and TypeScript on the front; FastAPI and SQLite behind it.",
        "OpenSlide and libvips cut gigantic SVS slides into tiles, so the viewer stays quick.",
        "The frontend ships as a static site on Vercel; the API runs from a Dockerfile on Render with a persistent disk.",
      ],
      results: [
        "Image upload, SVS tiling, mask and annotation editing, exports and admin user management.",
        "Typechecks and tests on the frontend, pytest on the backend, plus written acceptance test cases.",
      ],
      discussion: [
        "Built in a team of five.",
        "The Python backend keeps data and tiles on disk, so it lives on a stateful host apart from the static frontend.",
      ],
    },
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
    image: null,
    color: "#7BD88F",
    tint: "#CFF3D6",
    creature: "A green bug with a sprout on its head, holding a gold coin.",
    report: null,
  },
  {
    id: "crypto",
    short: "cryptochat",
    latin: "Garrulus cryptus",
    title: "CryptoChat",
    blurb: "An AI chat for crypto research, with live market data, news and portfolio tracking.",
    notes: ["AI chat assistant", "Node/Express API", "MongoDB", "recruiter demo mode"],
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "Gemini", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/cryptochat" }],
    image: null,
    color: "#7FC8FF",
    tint: "#CDEBFF",
    creature: "A blue bug typing in a speech bubble, with a gold key.",
    report: {
      aim: "Put crypto market data, financial news, portfolio tracking and an AI assistant in one place.",
      method: [
        "React 18, Vite and Tailwind on the front; Node.js, Express and MongoDB behind a JWT-secured REST API.",
        "Prices and news come from CoinGecko, Twelve Data and Alpha Vantage.",
        "One Docker image serves the API and the built frontend from the same origin.",
      ],
      results: [
        "Began as a UNSW capstone (Feb – May 2025), where I led a team of four using agile.",
        "Chatbot queries answered in under 500 ms for 50+ users.",
        "85%+ test coverage, with GitHub Actions running the checks.",
        "A recruiter demo with sample data, so anyone can try it without signing up.",
      ],
      discussion: [
        "The capstone version used OpenAI; the portfolio version I maintain now runs on Google Gemini.",
        "The demo keeps working when the optional market, news and AI keys aren't configured.",
      ],
    },
  },
  {
    id: "analyzer",
    short: "connection analyzer",
    latin: "Umbra fugiens",
    title: "Instagram Connection Analyzer",
    blurb:
      "Reads your own Instagram export to show mutuals and one-way follows. Nothing leaves your device.",
    notes: ["runs in a Web Worker", "no server, no API", "filters + CSV export", "accessible controls"],
    tags: ["JavaScript", "Web Workers", "File API", "CSV", "Node.js tests"],
    links: [
      { label: "Live", href: "https://connection-analyzer.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/WhoUnfollowed" },
    ],
    image: "/projects/instagram-connection-analyzer.webp",
    color: "#C9BBFF",
    tint: "#EEE9FF",
    creature: "A pale lilac bug with a minus one tag and a magnifying glass.",
    report: {
      aim: "Show people their mutual and one-way Instagram connections from their own export, without sending it anywhere.",
      method: [
        "Plain JavaScript modules with no dependencies, backend, database or Instagram API.",
        "A Web Worker reads the files off the main thread; the parser normalises old and new export formats.",
        "A Content Security Policy blocks network requests from the app's own code.",
      ],
      results: [
        "Followers, following, mutuals and a reciprocity score.",
        "Search, filters, sorting and CSV export that guards against spreadsheet formula injection.",
        "Tests on synthetic fixtures cover parsing, duplicates, split files, dates and CSV.",
      ],
      discussion: [
        "It compares one export snapshot, so it can't prove who unfollowed you or when, and it says so instead of guessing.",
        "An earlier Flask version was replaced with a fully static build.",
      ],
    },
  },
  {
    id: "ats",
    short: "ats game",
    latin: "Curriculum ludicrum",
    title: "Can You Pass the ATS?",
    blurb: "A résumé scoring game for students and early-career candidates.",
    notes: ["transparent scoring", "SWE, data + consulting", "7 feedback items", "nothing stored"],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"],
    links: [
      { label: "Live", href: "https://ats-game-xi.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/ats-game" },
    ],
    image: "/projects/ats-game.webp",
    color: "#FFB067",
    tint: "#FFE0C2",
    creature: "An orange bug holding a ticked-off résumé, with a score of 92.",
    report: {
      aim: "Help students see how a résumé reads to keyword-scanning software, in a way that's fun instead of scary.",
      method: [
        "React, Vite, Tailwind CSS 4 and Framer Motion.",
        "Open scoring out of 100: role keywords 25, measurable results 20, sections and dates 15, length 10, bullets 10, action verbs 10, contact details 10.",
      ],
      results: [
        "Three tracks: SWE, Data, and Product / Tech Consulting.",
        "A score with seven short feedback items and a full breakdown to edit against.",
        "Copy your score without sharing any résumé content.",
      ],
      discussion: [
        "No backend, AI, storage or remote fonts: résumé text lives in memory and disappears on refresh.",
        "It's an educational game, not a real ATS, and the app says so.",
      ],
    },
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
