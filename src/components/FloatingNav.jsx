import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import ModeToggles from "./ModeToggles";

const MotionNav = motion.nav;

// A small pill that drops in once the hero's own nav has scrolled away (always on report pages).
const FloatingNav = ({ modes, always = false }) => {
  const [away, setAway] = useState(false);

  useEffect(() => {
    if (always) return undefined;
    const target = document.getElementById("top-nav");
    if (!target) return undefined;
    const observer = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [always]);

  return (
    <AnimatePresence>
      {(always || away) && (
        <MotionNav
          className="floating-nav"
          aria-label="Quick links"
          initial={{ y: -90, x: "-50%" }}
          animate={{ y: 0, x: "-50%" }}
          exit={{ y: -90, x: "-50%" }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <a href="#top" className="display floating-mark">ei.lab</a>
          <a href="#specimens" className="floating-link">specimens</a>
          <a href="#notebook" className="floating-link">notebook</a>
          <a href="#say-hi" className="floating-link">say hi</a>
          <ModeToggles {...modes} />
        </MotionNav>
      )}
    </AnimatePresence>
  );
};

export default FloatingNav;
