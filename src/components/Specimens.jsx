import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Creature from "./Creature";
import { projects, inWords } from "../data/projects";
import { reportPath } from "../router";

// "Seven", from however many projects there are.
const HOW_MANY = inWords(projects.length).replace(/^./, (c) => c.toUpperCase());

const MotionDiv = m.div;
const pop = { type: "spring", stiffness: 260, damping: 14 };
const glide = { layout: { type: "spring", stiffness: 210, damping: 24 } };
const STEP = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const Glass = ({ project, on = false }) => (
  <MotionDiv layoutId={`glass-${project.id}`} transition={glide} className={`slide-glass ${on ? "is-on" : ""}`}>
    <span className="slide-label">{project.short}</span>
    <span className="slide-smear">
      <span className="blob" style={{ background: project.color }} />
    </span>
  </MotionDiv>
);

// Mitosis: the old specimen pinches in two. One daughter swims off; the other takes the new colour.
const Division = ({ from, to }) => {
  const timing = { duration: 1, times: [0, 0.3, 0.7, 1], ease: "easeInOut" };
  return (
    <div className="division" aria-hidden="true">
      <MotionDiv
        className="daughter blob"
        style={{ background: from }}
        initial={false}
        animate={{ x: ["0%", "-14%", "-70%", "-110%"], y: ["0%", "0%", "-18%", "-30%"], scale: [1, 0.8, 0.5, 0.3], opacity: [1, 1, 0.8, 0] }}
        transition={timing}
      >
        <i /><i />
      </MotionDiv>
      <MotionDiv
        className="daughter blob"
        initial={false}
        animate={{ x: ["0%", "14%", "0%", "0%"], scale: [1, 0.8, 1, 1], backgroundColor: [from, from, to, to], opacity: [1, 1, 1, 0] }}
        transition={timing}
      >
        <i /><i />
      </MotionDiv>
    </div>
  );
};

const Specimens = () => {
  const reduce = useReducedMotion();
  const [pickId, setPickId] = useState(projects[0].id);
  const [division, setDivision] = useState(null);
  const slideRefs = useRef({});
  const project = projects.find((p) => p.id === pickId);

  useEffect(() => {
    if (!division) return undefined;
    const timer = setTimeout(() => setDivision((d) => (d === division ? null : d)), 1100);
    return () => clearTimeout(timer);
  }, [division]);

  const pick = (id) => {
    if (id === pickId) return;
    if (!reduce) {
      const next = projects.find((p) => p.id === id);
      setDivision({ key: Date.now(), from: project.color, to: next.color });
    }
    setPickId(id);
  };

  // Radio-group keys: arrows move through the tray, Home / End jump to the ends.
  const onKeyDown = (event, index) => {
    let next;
    if (event.key in STEP) next = (index + STEP[event.key] + projects.length) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault();
    pick(projects[next].id);
    slideRefs.current[projects[next].id]?.focus();
  };

  return (
    <section id="specimens" className="band section specimens" data-alive>
      <div className="wrap">
        <div className="section-head">
          <h2 className="display section-title">Specimens</h2>
          <p className="section-intro">
            {HOW_MANY} things I&apos;ve built. Pick a slide from the tray and it slides onto the stage.
          </p>
        </div>

        <div className="stage">
          <div className="scope">
            <div
              className="lens stage-lens"
              style={{ "--tint": project.tint }}
              role="img"
              aria-label={project.creature}
            >
              {division && <Division key={division.key} from={division.from} to={division.to} />}
              <AnimatePresence mode="popLayout" initial={false}>
                <MotionDiv
                  key={project.id}
                  className="creature-slot"
                  initial={{ scale: 0.3, rotate: -14, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.08 } }}
                  transition={{ ...pop, delay: reduce ? 0 : 0.6 }}
                >
                  <Creature project={project} />
                </MotionDiv>
              </AnimatePresence>
              <div className="scale-bar small" aria-hidden="true">
                <span className="scale-line" />
                <span>50 µm</span>
              </div>
            </div>

            <div className="stage-plate" aria-hidden="true">
              <span className="clip" />
              <Glass key={project.id} project={project} on />
              <span className="clip" />
            </div>
          </div>

          <div className="tray">
            <p className="hand tray-note" id="tray-label">
              slide tray: tap one<span className="keys-hint">, or use the arrow keys</span>
            </p>
            <MotionDiv layoutScroll className="tray-grid" role="radiogroup" aria-labelledby="tray-label">
              {projects.map((p, index) => {
                const on = p.id === pickId;
                return (
                  <button
                    key={p.id}
                    ref={(el) => {
                      slideRefs.current[p.id] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={on ? 0 : -1}
                    className="slide"
                    onClick={() => pick(p.id)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className="sr-only">{p.title}</span>
                    {on ? (
                      <span className="slide-slot hand" aria-hidden="true">on the stage ↑</span>
                    ) : (
                      <span aria-hidden="true"><Glass project={p} /></span>
                    )}
                  </button>
                );
              })}
            </MotionDiv>
          </div>

          <p className="sr-only" aria-live="polite">Now under the lens: {project.title}</p>
          <article className="label-card">
            <MotionDiv
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : 0.3 }}
            >
              <p className="hand latin">{project.latin}</p>
              <h3 className="display card-title">{project.title}</h3>
              <p className="card-blurb">{project.blurb}</p>

              <p className="card-sub">Observations</p>
              <ul className="notes">
                {project.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>

              <div className="chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>

              {project.image ? (
                <figure className="photo">
                  <img src={project.image} alt={project.imageAlt ?? `${project.title} screenshot`} loading="lazy" />
                </figure>
              ) : (
                <figure className="photo plate">
                  <div className="plate-creature" aria-hidden="true">
                    <Creature project={project} />
                  </div>
                  <figcaption className="hand">field sketch: screenshot coming soon</figcaption>
                </figure>
              )}

              <div className="card-links">
                {project.report && (
                  <a href={reportPath(project.id)} className="pill-yellow">read the lab report →</a>
                )}
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pill-dark">
                    {link.label} ↗
                  </a>
                ))}
                {project.links.length === 0 && <span className="hand private-note">private repo for now</span>}
              </div>
            </MotionDiv>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Specimens;
