import { m } from "motion/react";
import { useEffect, useRef } from "react";
import Creature from "./Creature";
import { projects } from "../data/projects";
import { reportPath } from "../router";

const MotionSection = m.section;
const MotionPath = m.path;

const withReports = projects.filter((p) => p.report);

const Heading = ({ children }) => (
  <h2 className="display report-h">
    {children}
    <svg className="report-underline" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
      <MotionPath
        d="M3 8c40-6 90-6 194-2"
        variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
    </svg>
  </h2>
);

const Part = ({ title, children }) => (
  <MotionSection
    className="report-part"
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0 } }}
    transition={{ duration: 0.5 }}
  >
    <Heading>{title}</Heading>
    {children}
  </MotionSection>
);

// A project write-up laid out as a lab report: Aim, Method, Results, Discussion.
const LabReport = ({ project }) => {
  const titleRef = useRef(null);
  const { report } = project;
  const index = withReports.indexOf(project);
  const prev = withReports[(index - 1 + withReports.length) % withReports.length];
  const next = withReports[(index + 1) % withReports.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    titleRef.current?.focus({ preventScroll: true });
    document.title = `${project.title} · lab report · Ei Phyu Phyu Mon`;
  }, [project]);

  return (
    <main id="main" className="report band section">
      <div className="wrap report-wrap">
        <a href="/#specimens" className="hand back-link">← back to the slide tray</a>

        <header className="report-head">
          <div className="lens report-lens" style={{ "--tint": project.tint }} role="img" aria-label={project.creature}>
            <Creature project={project} />
          </div>
          <div className="report-intro">
            <p className="hand latin">
              Lab report No. {String(projects.indexOf(project) + 1).padStart(3, "0")} · {project.latin}
            </p>
            <h1 className="display report-title" ref={titleRef} tabIndex={-1}>{project.title}</h1>
            <p className="card-blurb">{project.blurb}</p>
            <div className="chips">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
            <div className="card-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pill-dark">
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="report-paper">
          <span className="margin-line" aria-hidden="true" />
          <Part title="Aim">
            <p className="report-aim">{report.aim}</p>
          </Part>
          <Part title="Method">
            <ul className="report-list">
              {report.method.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </Part>
          <Part title="Results">
            <ul className="report-list">
              {report.results.map((line) => <li key={line}>{line}</li>)}
            </ul>
            {project.image && (
              <figure className="photo report-photo">
                <img src={project.image} alt={project.imageAlt ?? `${project.title} screenshot`} loading="lazy" />
                <figcaption className="hand">fig. 1: {project.imageCaption ?? `${project.short}, observed in the wild`}</figcaption>
              </figure>
            )}
            {project.gallery?.length > 0 && (
              <div className={`report-gallery ${project.gallery[0].tall ? "has-tall" : ""}`}>
                {project.gallery.map((shot, i) => (
                  <figure key={shot.src} className={`photo report-photo ${shot.wide ? "is-wide" : ""}`}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                    <figcaption className="hand">fig. {i + 2}: {shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </Part>
          <Part title="Discussion">
            <ul className="report-list">
              {report.discussion.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </Part>
        </div>

        <nav className="report-pager" aria-label="More lab reports">
          <a href={reportPath(prev.id)} className="pill-outline">← {prev.title}</a>
          <a href={reportPath(next.id)} className="pill-outline">{next.title} →</a>
        </nav>
      </div>
    </main>
  );
};

export default LabReport;
