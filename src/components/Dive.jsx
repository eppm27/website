import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Bug from "./Bug";

const MotionDiv = m.div;
const MotionP = m.p;
const MotionSpan = m.span;

// Placed away from the middle, so zooming in slides them off the edges.
const crowd = [
  [18, 22, 44, "#FFD23F", -1], [80, 20, 36, "#7FC8FF", -3], [84, 72, 50, "#FF7BAC", -5],
  [20, 76, 40, "#7BD88F", -2], [50, 12, 26, "#FFB067", -6], [10, 48, 28, "#C9BBFF", -4],
  [90, 46, 24, "#FFD23F", -7], [48, 90, 30, "#9C86FF", -1.5], [33, 36, 18, "#FF9EC4", -2.5],
  [68, 62, 20, "#7FC8FF", -3.5],
];

// Scroll down and the lens swells until it fills the screen, then washes into the next section.
// Skipped entirely with reduced motion. The scroll tracker lives in DiveScene, so it only starts
// when its section is actually on the page (useScroll throws if its target never mounts).
const Dive = () => (useReducedMotion() ? null : <DiveScene />);

const DiveScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [fill, setFill] = useState(6);

  useEffect(() => {
    const measure = () => {
      const lens = Math.min(window.innerWidth, window.innerHeight) * 0.56;
      setFill(Math.hypot(window.innerWidth, window.innerHeight) / lens + 0.4);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const scale = useTransform(scrollYProgress, [0.08, 0.78], [1, fill]);
  const wash = useTransform(scrollYProgress, [0.74, 0.96], [0, 1]);
  const note = useTransform(scrollYProgress, [0, 0.1, 0.55, 0.7], [0.6, 1, 1, 0]);
  const power = useTransform(scrollYProgress, [0.08, 0.78], [40, 400], { clamp: true });
  const label = useTransform(power, (v) => `${Math.round(v / 10) * 10}×`);

  return (
    <section ref={ref} className="dive" aria-hidden="true" data-alive>
      <div className="dive-sticky">
        <MotionDiv className="dive-lens" style={{ scale }}>
          {crowd.map(([x, y, size, color, delay]) => (
            <Bug key={`${x}-${y}`} x={x} y={y} size={size} color={color} delay={delay} />
          ))}
        </MotionDiv>
        <MotionP className="hand dive-note" style={{ opacity: note }}>
          keep scrolling, zooming to <MotionSpan>{label}</MotionSpan>
        </MotionP>
        <MotionDiv className="dive-wash" style={{ opacity: wash }} />
      </div>
    </section>
  );
};

export default Dive;
