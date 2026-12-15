import { motion } from "motion/react";

const MotionLi = motion.li;
const MotionP = motion.p;
const MotionPath = motion.path;

// From the CV. Myed.it and Practera only have one line so far: add more when you can.
const entries = [
  {
    when: "2025 – 2026 · Myed.it",
    role: "Full Stack Engineer Intern",
    notes: ["Debugged Next.js, React and REST API issues."],
    doodle: "star",
  },
  {
    when: "Feb – May 2025 · UNSW capstone",
    role: "Software Engineering Intern, CryptoChat",
    notes: [
      "Led a team of four, agile style, building an AI crypto chatbot with React, Node.js and MongoDB.",
      "Kept chatbot replies under 500 ms for 50+ users.",
      "Shipped 85%+ test coverage, with GitHub Actions running the checks.",
    ],
    doodle: "bug",
  },
  {
    when: "2025 · Practera",
    role: "Student Consultant",
    notes: ["Turned client requirements into technical recommendations."],
    doodle: "arrow",
  },
  {
    when: "Apr 2024 · KPMG Australia",
    role: "Technology Insights Program",
    notes: [
      "Pitched a prototype sustainability solution to consultants and mentors in a design-thinking challenge.",
      "Applied cloud, AI and cybersecurity ideas to enterprise consulting problems.",
    ],
    doodle: "swirl",
  },
  {
    when: "2023 · UTS Maths Society",
    role: "Vice President",
    notes: [
      "Ran 6+ academic and industry networking events for 100+ attendees.",
      "Raised $2,000+ in sponsorship and mentored 5 junior executives.",
    ],
    doodle: "heart",
  },
];

const schools = [
  { name: "USYD", degree: "Master of Professional Engineering (Software), 2025 – now", award: "International Student Award", tone: "yellow" },
  { name: "UNSW", degree: "BSc Computer Science, 2025", award: "International Student Award", tone: "pink" },
];

const doodles = {
  star: "M22 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z",
  bug: "M14 24a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 22v.5M28 22v.5M18 16l-5-6M30 16l5-6M14 26H6M34 26h8",
  arrow: "M6 30c10-14 22-18 34-12M40 18l-8-3M40 18l-4 7",
  swirl: "M24 24c0-3 4-3 4 0s-5 6-8 2-1-11 6-11 11 6 9 12-9 10-15 7",
  heart: "M24 38S8 28 8 18c0-6 8-9 16-1 8-8 16-5 16 1 0 10-16 20-16 20z",
};

const reveal = { hidden: { opacity: 0 }, shown: { opacity: 1 } };

const Notebook = () => (
  <section id="notebook" className="band section stained" data-alive>
    <div className="wrap notebook-grid">
      <div>
        <h2 className="display section-title">Lab notebook</h2>
        <p className="section-intro light">
          I&apos;m a UNSW Computer Science graduate, now doing a Master of Professional Engineering
          (Software) at USYD. I build full-stack web and mobile apps with React, Node.js and Python,
          I like tested code and agile teams, and I often end up leading them.
        </p>

        <div className="field-card">
          <p className="hand field-tag">specimen 001</p>
          <p className="display field-name">Ei Phyu Phyu Mon</p>
          <dl className="field-list">
            <div><dt>Habitat</dt><dd>Sydney, Australia</dd></div>
            <div><dt>Diet</dt><dd>React, TypeScript, Node.js, Python, Java, SQL</dd></div>
            <div><dt>Behaviour</dt><dd>Leads teams, writes tests early, ships with CI/CD</dd></div>
            <div><dt>Rarity</dt><dd>Two merit scholarships</dd></div>
          </dl>
        </div>

        <div className="schools">
          {schools.map((s) => (
            <div key={s.name} className={`school school-${s.tone}`}>
              <p className="display">{s.name}</p>
              <p>{s.degree}</p>
              <p className="school-award">★ {s.award}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="notebook-page">
        <span className="margin-line" aria-hidden="true" />
        <ol className="entries">
          {entries.map((e) => (
            <MotionLi
              key={e.when}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ staggerChildren: 0.18 }}
            >
              <MotionP
                className="hand entry-when"
                variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
                transition={{ duration: 0.8, ease: "linear" }}
              >
                {e.when}
              </MotionP>
              <motion.h3 className="entry-role" variants={reveal} transition={{ duration: 0.4 }}>
                {e.role}
              </motion.h3>
              <motion.ul className="entry-notes" variants={reveal} transition={{ duration: 0.4 }}>
                {e.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </motion.ul>
              <svg className={`doodle doodle-${e.doodle}`} viewBox="0 0 48 48" aria-hidden="true">
                <MotionPath
                  d={doodles[e.doodle]}
                  variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
                  transition={{ duration: 1, ease: "easeInOut", delay: 0.5 }}
                />
              </svg>
            </MotionLi>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default Notebook;
