const entries = [
  {
    when: "2025 – 2026 · Myed.it",
    role: "Full Stack Engineer Intern",
    note: "Debugged Next.js, React and REST API issues.",
  },
  {
    when: "2025 · UNSW WIL",
    role: "Full Stack Engineer",
    note: "Built React, Node.js, MongoDB and OpenAI features.",
  },
  {
    when: "2025 · Practera",
    role: "Student Consultant",
    note: "Turned client requirements into technical recommendations.",
  },
];

const schools = [
  { name: "USYD", degree: "Master of Professional Engineering, Software", tone: "yellow" },
  { name: "UNSW", degree: "BSc Computer Science", tone: "pink" },
];

const Notebook = () => (
  <section id="notebook" className="band section stained">
    <div className="wrap notebook-grid">
      <div>
        <h2 className="display section-title">Lab notebook</h2>
        <p className="section-intro light">Where I&apos;ve worked, and the bugs I met there.</p>
        <div className="schools">
          {schools.map((s) => (
            <div key={s.name} className={`school school-${s.tone}`}>
              <p className="display">{s.name}</p>
              <p>{s.degree}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="notebook-page">
        <span className="margin-line" aria-hidden="true" />
        <ol className="entries">
          {entries.map((e) => (
            <li key={e.when}>
              <p className="hand entry-when">{e.when}</p>
              <h3 className="entry-role">{e.role}</h3>
              <p className="entry-note">{e.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default Notebook;
