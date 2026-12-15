import { motion } from "motion/react";
import { useRef, useState } from "react";
import Bug from "./Bug";
import ModeToggles from "./ModeToggles";
import useShyBugs from "../hooks/useShyBugs";
import { RESUME } from "../data/projects";

const MotionDiv = motion.div;

const MAGS = {
  4: { zoom: 0.55, scale: "250 µm", turret: 0 },
  10: { zoom: 1, scale: "100 µm", turret: 120 },
  40: { zoom: 2.7, scale: "25 µm", turret: 240 },
};

const colony = [
  [22, 30, 46, "#FFD23F", -1, 9], [74, 24, 38, "#7FC8FF", -3, 11], [80, 66, 54, "#FF7BAC", -5, 10],
  [27, 72, 40, "#7BD88F", -2, 12], [56, 86, 30, "#FFB067", -6, 8], [11, 52, 28, "#FF9EC4", -4, 10],
  [60, 13, 26, "#FFD23F", -7, 9], [89, 43, 24, "#9C86FF", -1.5, 7], [40, 16, 20, "#7FC8FF", -2.5, 8],
];

const spring = { type: "spring", stiffness: 90, damping: 13 };

// Ei: the specimen in the middle of the dish, in lab goggles.
// Ei's pupils follow the pointer through --lx / --ly (set by useShyBugs).
const EiBug = () => (
  <div className="bug ei-bug">
    <div className="drift">
    <div className="blob bug-body" style={{ background: "#9C86FF", "--glow": "#9C86FF" }} />
    <svg viewBox="0 0 104 104" aria-hidden="true">
      <path className="wig" d="M52 6 q-4 -12 6 -18" stroke="#1E1240" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="58" cy="-13" r="5" fill="#FFD23F" stroke="#1E1240" strokeWidth="2.5" />
      <circle cx="38" cy="44" r="13" fill="#E9F6FF" stroke="#1E1240" strokeWidth="3.5" />
      <circle cx="66" cy="44" r="13" fill="#E9F6FF" stroke="#1E1240" strokeWidth="3.5" />
      <path d="M51 44 h2" stroke="#1E1240" strokeWidth="3.5" />
      <g className="look">
        <circle className="eye" cx="38" cy="44.5" r="5" fill="#1E1240" />
        <circle className="eye" cx="66" cy="44.5" r="5" fill="#1E1240" />
      </g>
      <ellipse cx="28" cy="64" rx="8" ry="4.5" fill="#FF4F8B" opacity=".55" />
      <ellipse cx="76" cy="64" rx="8" ry="4.5" fill="#FF4F8B" opacity=".55" />
      <path d="M45 66 q7 7 14 0" stroke="#1E1240" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
    </div>
  </div>
);

const Hero = ({ modes }) => {
  const [mag, setMag] = useState(10);
  const view = MAGS[mag];
  const viewRef = useRef(null);
  const shy = useShyBugs(viewRef);

  return (
    <header className="hero band" data-alive>
      <nav id="top-nav" className="wrap nav" aria-label="Main">
        <a href="#top" className="wordmark">ei.lab</a>
        <div className="nav-links">
          <a href="#specimens">specimens</a>
          <a href="#notebook">notebook</a>
          <a href="#say-hi">say hi</a>
          <a href={RESUME} className="pill-yellow" download>résumé</a>
        </div>
        <ModeToggles {...modes} />
      </nav>

      <div id="top" className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hand hero-note">new specimen found in Sydney ↓</p>
          <h1 className="display">Ei Phyu<br />Phyu Mon</h1>
          <p className="hero-line">
            Software engineer. I build full-stack apps, backend APIs and AI tools, and I&apos;m
            happiest hunting bugs under the lens. These ones are friendly.
          </p>

          <div className="mag-row">
            <MotionDiv className="turret" animate={{ rotate: view.turret }} transition={spring} aria-hidden="true">
              <svg width="74" height="74" viewBox="0 0 74 74">
                <circle cx="37" cy="37" r="22" fill="#FFF1E8" stroke="#1E1240" strokeWidth="4" />
                {["#FFD23F", "#FF7BAC", "#7FC8FF"].map((fill, i) => (
                  <rect key={fill} x="31" y="2" width="12" height="18" rx="3" fill={fill} stroke="#1E1240" strokeWidth="3.5" transform={`rotate(${i * 120} 37 37)`} />
                ))}
                <circle cx="37" cy="37" r="7" fill="#1E1240" />
              </svg>
            </MotionDiv>
            <div>
              <p className="mag-label" id="mag-label">Magnification</p>
              <div className="mag-buttons" role="group" aria-labelledby="mag-label">
                {Object.keys(MAGS).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className="mag-button display"
                    aria-pressed={Number(m) === mag}
                    onClick={() => setMag(Number(m))}
                  >
                    {m}×
                  </button>
                ))}
              </div>
            </div>
            <p className="hand try-note">try 40× ✶ <span className="try-sub">then poke the bugs</span></p>
          </div>
        </div>

        <div className="hero-lens-wrap">
          <div
            className="lens hero-lens"
            role="img"
            {...shy}
            aria-label={`A microscope view at ${mag} times: a pink dish of small, round, blinking bugs.${mag === 40 ? " The biggest one, in lab goggles, says hi, I'm Ei." : ""}`}
          >
            <MotionDiv
              ref={viewRef}
              className="lens-view"
              animate={{ scale: view.zoom, y: mag === 40 ? "9%" : "0%" }}
              transition={spring}
            >
              {colony.map(([x, y, size, color, delay, duration]) => (
                <Bug key={`${x}-${y}`} x={x} y={y} size={size} color={color} delay={delay} duration={duration} />
              ))}
              <EiBug />
            </MotionDiv>

            <MotionDiv
              className="hand speech"
              initial={false}
              animate={{ opacity: mag === 40 ? 1 : 0, scale: mag === 40 ? 1 : 0.4, x: "-50%" }}
              transition={{ type: "spring", stiffness: 300, damping: 14, delay: mag === 40 ? 0.45 : 0 }}
              aria-hidden="true"
            >
              hi, I&apos;m Ei! I debug things.
            </MotionDiv>

            <div className="scale-bar" aria-hidden="true">
              <span className="scale-line" />
              <span>{view.scale}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
