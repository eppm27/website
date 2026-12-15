import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const MotionDiv = motion.div;
const MotionSvg = motion.svg;
const MotionP = motion.p;

const KEY = "eilab-slide-ready";

const firstVisit = () => {
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
};

// "Preparing slide…": a pipette drops one bead of stain, and the splash becomes the purple hero.
// Shown once per browser session; click to skip; never shown with reduced motion.
const Loader = ({ onDone }) => {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !reduce && firstVisit());

  useEffect(() => {
    if (!show) {
      onDone?.();
      return undefined;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: show it again next time, no harm done */
    }
    const timer = setTimeout(() => setShow(false), 2300);
    return () => clearTimeout(timer);
  }, [show, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <MotionDiv
          className="loader"
          aria-hidden="true"
          onClick={() => setShow(false)}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <MotionSvg
            className="pipette"
            viewBox="0 0 60 200"
            initial={{ y: -260 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <rect x="16" y="0" width="28" height="56" rx="14" fill="#FF7BAC" stroke="#1E1240" strokeWidth="5" />
            <path d="M20 56h20v86l-10 34-10-34z" fill="#E9F6FF" stroke="#1E1240" strokeWidth="5" strokeLinejoin="round" />
            <path d="M23 112h14v30l-7 24-7-24z" fill="#4B2BD8" />
          </MotionSvg>
          <MotionDiv
            className="drop"
            initial={{ y: 0, opacity: 0, scaleY: 1 }}
            animate={{ y: [0, 0, 120], opacity: [0, 1, 1], scaleY: [0.6, 1.25, 1] }}
            transition={{ delay: 0.75, duration: 0.45, times: [0, 0.3, 1], ease: "easeIn" }}
          />
          <MotionDiv
            className="splash"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.7, 0, 0.25, 1] }}
          />
          <MotionP
            className="hand loader-note"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            preparing slide…
          </MotionP>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};

export default Loader;
