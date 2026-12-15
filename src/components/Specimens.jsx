import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Creature from "./Creature";
import { projects } from "../data/projects";

const MotionDiv = motion.div;
const pop = { type: "spring", stiffness: 260, damping: 14 };

const Specimens = () => {
  const [pickId, setPickId] = useState(projects[0].id);
  const project = projects.find((p) => p.id === pickId);

  return (
    <section id="specimens" className="band section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="display section-title">Specimens</h2>
          <p className="section-intro">
            Six things I&apos;ve built. Pick a slide from the tray to put it under the lens.
          </p>
        </div>

        <div className="stage">
          <div className="stage-lens-wrap">
            <div
              className="lens stage-lens"
              style={{ "--tint": project.tint }}
              role="img"
              aria-label={project.creature}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <MotionDiv
                  key={project.id}
                  className="creature-slot"
                  initial={{ scale: 0.3, rotate: -14, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0.5, rotate: 10, opacity: 0, transition: { duration: 0.18 } }}
                  transition={pop}
                >
                  <Creature project={project} />
                </MotionDiv>
              </AnimatePresence>
              <div className="scale-bar small" aria-hidden="true">
                <span className="scale-line" />
                <span>50 µm</span>
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">Now under the lens: {project.title}</p>
          <article className="label-card">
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

            <figure className="photo">
              <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
            </figure>

            <div className="card-links">
              {project.links.length > 0 ? (
                project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pill-dark">
                    {link.label} ↗
                  </a>
                ))
              ) : (
                <span className="hand private-note">private repo for now</span>
              )}
            </div>
          </article>
        </div>

        <div className="tray">
          <p className="hand tray-note" id="tray-label">slide tray: tap one ↓</p>
          <div className="tray-grid" role="group" aria-labelledby="tray-label">
            {projects.map((p) => {
              const on = p.id === pickId;
              return (
                <button
                  key={p.id}
                  type="button"
                  className="slide"
                  aria-pressed={on}
                  aria-label={`Put ${p.title} under the lens`}
                  onClick={() => setPickId(p.id)}
                >
                  <MotionDiv
                    className={`slide-glass ${on ? "is-on" : ""}`}
                    animate={{ y: on ? -14 : 0 }}
                    transition={pop}
                  >
                    <span className="slide-label">{p.short}</span>
                    <span className="slide-smear">
                      <span className="blob" style={{ background: p.color }} />
                    </span>
                  </MotionDiv>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specimens;
