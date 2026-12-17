// Each project is a specimen: a little bug drawn in Creature.jsx, shown under the lens.
// `report` feeds its lab report page (/lab/<id>). Facts come from each repo's README and the CV.
// `image: null` shows a drawn plate until a real screenshot is added to public/projects.
// `imageAlt` describes the main screenshot and `imageCaption` labels it in the lab report.
// `gallery` adds more figures to the report: mark a portrait first figure `tall` to sit it beside the rest,
// or a landscape one `wide` to give it a row of its own.
export const projects = [
  {
    id: "adventure",
    short: "coding adventure",
    latin: "Ludens codicis",
    title: "Coding Adventure",
    blurb:
      "A personal continuation of a team hackathon project, expanded into five playable coding games.",
    notes: ["five games on one path", "88 quiz questions", "XP, streaks + a daily warm-up", "keyboard + reduced motion"],
    tags: ["JavaScript", "HTML", "CSS", "localStorage", "Node.js tests", "Playwright"],
    links: [
      { label: "Play", href: "https://coding-adventure-sigma.vercel.app/" },
      { label: "GitHub", href: "https://github.com/eppm27/coding-adventure" },
      { label: "Original team project", href: "https://github.com/Milktea0408/Hackathon" },
    ],
    image: "/projects/coding-adventure.webp",
    imageAlt:
      "Coding Adventure home: the five games on a winding path, Pip the robot beside the next one, and a side panel with a 3-day streak, 140 XP, today's goal and a warm-up question.",
    imageCaption: "the path home, with Pip at the next game",
    gallery: [
      {
        src: "/projects/coding-adventure-phone.webp",
        alt: "The path on a phone: two finished games with checks and their best scores, and Code Builder marked as the next stop.",
        caption: "the path on a phone",
        tall: true,
      },
      {
        src: "/projects/coding-adventure-builder.webp",
        alt: "Code Builder: three lines of JavaScript to put in order, with up and down buttons, and Pip holding blocks.",
        caption: "Code Builder, put the lines in order",
      },
      {
        src: "/projects/coding-adventure-lab.webp",
        alt: "Creative Lab: a plan of Repeat 4 times, Move right and Say hello, and Pip at the flag saying Hello!",
        caption: "Creative Lab, Pip runs your plan",
      },
    ],
    color: "#FFD23F",
    tint: "#FFE9A8",
    creature: "A yellow bug in a pink crown, waving a little pixel sword.",
    report: {
      aim: "Teach Years 7–12 students and beginner programmers coding ideas through short browser games, with no account or download.",
      method: [
        "Started from a two-mode team hackathon prototype, then carried it on as a personal continuation.",
        "Plain HTML, CSS and JavaScript ES modules: no framework, backend or build step.",
        "Refactored state and rendering, replaced the question bank and added three new game modes.",
        "Pip, the mascot, is drawn by code as SVG, with a pose for each game. No generated images.",
        "Node.js unit tests for the questions, scoring and progress, and Playwright tests that play every game on desktop and phone.",
      ],
      results: [
        "Five modes: Escape Room, Choose Your Adventure, Code Builder, Debug Dash and Creative Lab.",
        "A home page shaped like a path: finished games get a check and their best score, and Pip waits at the next one.",
        "88 quiz questions and 15 Debug Dash bugs, each wrong answer explained, plus 9 Code Builder puzzles across three difficulties.",
        "XP for every finished round, a day streak, a daily goal and a daily warm-up question, all saved in the browser with no sign-up.",
        "Keyboard controls, visible focus, a focus-contained dialog, 44px tap targets and reduced-motion support.",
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
    blurb:
      "A budget tracker for expenses, spending goals and reports, with optional spending tips from Gemini. Built in a team of five, where I drew the wireframes and worked on the frontend; I maintain it now.",
    notes: ["goals + recurring expenses", "PDF reports", "93 backend tests", "Gemini spending tips"],
    tags: ["React", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Gemini"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/SpendWise" }],
    image: "/projects/spend-wise.webp",
    imageAlt:
      "Spend Wise wireframes: a dashboard with balance and a save-versus-spend chart, a reports page with top categories, and AI spending suggestions.",
    imageCaption: "wireframes for the dashboard, reports and AI tips",
    gallery: [
      {
        src: "/projects/spend-wise-expense.webp",
        alt: "Wireframes for the expense flow: the transaction list, adding, editing and deleting a transaction.",
        caption: "wireframes: adding and editing expenses",
        wide: true,
      },
      {
        src: "/projects/spend-wise-goals.webp",
        alt: "Wireframes for spending goals: current goals with a progress bar, and a form to create a goal.",
        caption: "wireframes: spending goals",
      },
      {
        src: "/projects/spend-wise-settings.webp",
        alt: "Wireframes for settings with dark theme and dyslexia font toggles, a profile form and currency conversion.",
        caption: "wireframes: settings, profile and currency",
      },
    ],
    color: "#7BD88F",
    tint: "#CFF3D6",
    creature: "A green bug with a sprout on its head, holding a gold coin.",
    report: {
      aim: "Help people see where their money goes, set spending goals and keep to them.",
      method: [
        "I drew the wireframes first, phone-sized: every screen from sign-in and the dashboard to goals, reports, AI tips and achievements.",
        "React 19, Vite and Tailwind CSS on the front; Java 17, Spring Boot 3.5, Spring Data JPA and PostgreSQL behind it.",
        "Session-based sign-in, with password recovery through security questions.",
        "Gemini tips and currency conversion are called from Spring Boot only, so no provider keys ever reach the browser.",
      ],
      results: [
        "Expense history with filters, recurring expenses and spending goals.",
        "Weekly, monthly and yearly reports, exportable as PDF.",
        "Achievements, dark mode and an easier-to-read font option.",
        "93 backend tests across 15 test classes. I wrote the controller tests covering every endpoint.",
        "Since the course, I've moved PDF reports onto the server, shown only the categories you actually spent in, put one signed-in check on every expense route, and fixed the phone layout.",
      ],
      discussion: [
        "Built in a team of five for ELEC5619 in 2025. I worked on the frontend and kept our tasks on track in Jira; the repo credits every teammate by name.",
        "Our retrospective's main lesson: write each meeting's decisions in a shared log, so five people with different backgrounds stay aligned.",
        "The public repo carries no database contents or credentials, and demo users are off by default.",
      ],
    },
  },
  {
    id: "crypto",
    short: "cryptochat",
    latin: "Garrulus cryptus",
    title: "CryptoChat",
    blurb:
      "An AI research assistant for crypto: plain-English answers built from live prices, news and your own portfolio, with charts drawn into the chat.",
    notes: ["answers stream in, with charts", "calm terminal look", "prices in AUD", "try it: no sign-up demo"],
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Gemini", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/CryptoChat" }],
    image: "/projects/cryptochat.webp",
    imageAlt:
      "CryptoChat home screen: Bit asks what you would like to know, above a question box and a demo portfolio worth $36,064.",
    gallery: [
      {
        src: "/projects/cryptochat-chat.webp",
        alt: "Bit answering How is Bitcoin performing? with price facts and a 30-day line chart.",
        caption: "Bit answers with a chart",
        tall: true,
      },
      {
        src: "/projects/cryptochat-coin.webp",
        alt: "The Bitcoin page: price, a one-line summary from Bit, a week of prices and two buttons.",
        caption: "a coin page, extra detail folded away",
      },
      {
        src: "/projects/cryptochat-wallet.webp",
        alt: "The wallet: worth now, change today and gain since purchase, above a table of three coins.",
        caption: "the wallet, gains since purchase in AUD",
      },
    ],
    color: "#7FC8FF",
    tint: "#CDEBFF",
    creature: "A blue bug typing in a speech bubble, with a gold key.",
    report: {
      aim: "Put crypto prices, news, portfolio tracking and an AI assistant in one place, in a way a first-time visitor understands without a tour.",
      method: [
        "React 19, Vite and Tailwind on the front; Node.js, Express and MongoDB behind a REST API, with sessions in httpOnly cookies.",
        "Gemini's answers stream to the browser word by word. Each question carries the user's wallet, the last few messages and market data for the coins it mentions.",
        "When a chart helps, Gemini describes it in a small JSON block; the server fills it with real prices and the app draws it.",
        "Prices from CoinGecko and news from Alpha Vantage and RapidAPI refresh hourly into MongoDB, so pages never wait on outside APIs.",
        "One Docker image serves the API and the built frontend from the same address.",
      ],
      results: [
        "Began as a UNSW capstone (Feb – May 2025), where I led a team of four using agile: chatbot queries answered in under 500 ms for 50+ users, with 85%+ test coverage.",
        "A calm terminal redesign: amber on near-black, four places to go, one job per screen, and an assistant called Bit that shows its mood with a little text face.",
        "A demo account with sample data runs entirely in the browser, so anyone can try it without signing up.",
        "Rate-limited logins, an hourly allowance of AI messages per account, and single-use reset links that expire after an hour.",
        "Lint, Jest and Vitest tests and a build run in GitHub Actions on every pull request.",
      ],
      discussion: [
        "The first design packed everything onto each screen and felt overwhelming to a newcomer. Now the home screen is just a question box and your portfolio, and candles, RSI and market size wait under More details.",
        "The capstone version used OpenAI; the portfolio version I maintain now runs on Google Gemini.",
        "If a market, news or AI key is missing, only the feature that needs it stops. The rest of the app, and the demo, keep working.",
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
  {
    id: "capybara",
    short: "capybara spring",
    latin: "Hydrochoerus amans",
    title: "Capybara Hot Spring",
    blurb:
      "A home-screen app for two: a hot spring where two capybaras soak together, with the everyday things a couple checks on in cards underneath.",
    notes: ["two phones, one shared spring", "notifications on both", "works offline", "every picture drawn in code"],
    tags: ["JavaScript", "Canvas", "PWA", "Vercel Functions", "Redis", "Web Push"],
    links: [{ label: "GitHub", href: "https://github.com/eppm27/capybara" }],
    image: "/projects/capybara.webp",
    imageAlt:
      "The hot spring seen from above: two capybaras in towels soak in blue water ringed by rocks, with floating mandarins, a cake, a Christmas tree, a letter and a 61 days counter.",
    imageCaption: "the spring, with the phone on its side",
    gallery: [
      {
        src: "/projects/capybara-card.webp",
        alt: "The cover of the love card: two capybaras in a pond under pink skies and purple trees, one with a kiwi on its head and one with a strawberry.",
        caption: "the love card's hand-drawn cover",
        tall: true,
      },
      {
        src: "/projects/capybara-dinner.webp",
        alt: "What are we cooking? A pink gachapon machine with 20 dishes inside, and filters for noodles, rice, soupy, little bites and quick ones.",
        caption: "the dinner machine: turn the knob",
      },
      {
        src: "/projects/capybara-phone.webp",
        alt: "The app upright on a phone: the spring at the top, and a weather card underneath.",
        caption: "upright, with cards under the spring",
      },
    ],
    color: "#D9A066",
    tint: "#F3DCC2",
    creature: "A capybara-brown bug with a mandarin on its head and a heart of steam.",
    report: {
      aim: "Give two people who are often apart one small shared place on their phones: a hot spring where two capybaras soak together, with the everyday things a couple checks on underneath.",
      method: [
        "Plain JavaScript with no framework or build step. The spring is drawn on a canvas every frame: the water, rocks, both capybaras and everything they wear are drawn in code, with no image files.",
        "Installs to the home screen as a web app. A service worker keeps it working offline and delivers notifications to both phones.",
        "One Vercel function is the server. It checks which phone is asking, then hands over to a small file per feature, with the data kept in Redis.",
        "Anything sent without signal waits in an outbox and goes once the phone is back online.",
        "Weather from Open-Meteo, live trains from Transport for NSW and flight tracking from AeroDataBox.",
        "A local server with an in-memory store, and a script that runs through every server action, for trying changes without touching the real thing.",
      ],
      results: [
        "On the spring: tap the water for a mandarin, send hearts and moods, fold paper boats, dress the capybaras up (with outfits for Lunar New Year and other festivals) and say good night.",
        "In cards underneath: weather for both of you with what to wear, how far apart you are, on my way, trips and flights, flowers, keepsakes, and a dinner gachapon machine you can add your own recipes to.",
        "Turn the phone on its side and the spring fills the screen.",
        "A folded love card with a hand-drawn cover, opened from a letter on the spring.",
        "Used every day, and shaped by that: about 190 changes in its first ten days.",
      ],
      discussion: [
        "One rule keeps it calm: the spring is only for feelings and being together. Tools go in cards underneath, and anything new on the spring replaces something or only shows for a while.",
        "Every card shares one one-line layout and every dialog one look, so new features slot in without the screen getting busier.",
        "The pairing code and API keys live only in Vercel's settings, never in the repo.",
      ],
    },
  },
];

export const skills = [
  "React", "TypeScript", "Python", "FastAPI", "Java", "SQL",
  "Docker", "REST APIs", "MongoDB", "CI/CD", "Testing", "OpenAI",
];

export const RESUME = "/Ei-Phyu-Phyu-Mon-CV.pdf";

// How many projects there are, as a word ("seven"), for text that counts them.
const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const inWords = (n) => WORDS[n] ?? String(n);
export const EMAIL = "mailto:eppmon27@gmail.com";
export const GITHUB = "https://github.com/eppm27";
export const LINKEDIN = "https://www.linkedin.com/in/ei-phyu-phyu-mon-8517181ba/";
