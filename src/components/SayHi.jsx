import Bug from "./Bug";
import { EMAIL, GITHUB, LINKEDIN } from "../data/projects";

const SayHi = () => (
  <section id="say-hi" className="band section say-hi" data-alive>
    <div className="wrap say-hi-grid">
      <div>
        <h2 className="display say-hi-title">Got a bug for me?</h2>
        <p className="section-intro">
          I&apos;m open to software engineering roles across full-stack, backend and applied AI work.
        </p>
        <div className="say-hi-links">
          <a href={EMAIL} className="pill-dark big">email me</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="pill-outline">LinkedIn ↗</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="pill-outline">GitHub ↗</a>
        </div>
      </div>
      <div className="dish" aria-hidden="true">
        <Bug x={36} y={38} size={62} color="#9C86FF" duration={8} />
        <Bug x={66} y={58} size={52} color="#FF7BAC" delay={-3} duration={10} />
        <Bug x={38} y={70} size={40} color="#7FC8FF" delay={-5} duration={7} />
      </div>
    </div>
  </section>
);

export default SayHi;
