import { skills } from "../data/projects";

const SkillsTape = () => (
  <div className="tape-band" data-alive>
    <p className="sr-only">Skills: {skills.join(", ")}.</p>
    <div className="tape display" aria-hidden="true">
      {[...skills, ...skills].map((skill, i) => (
        <span key={`${skill}-${i}`}>{skill} ●</span>
      ))}
    </div>
  </div>
);

export default SkillsTape;
