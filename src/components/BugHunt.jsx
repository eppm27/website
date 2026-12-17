import { AnimatePresence, m, useAnimate, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { inWords, projects, RESUME } from "../data/projects";

const MotionButton = m.button;
const MotionSpan = m.span;

const KEY = "eilab-caught";
const colors = projects.map((p) => p.color);
const TOTAL = colors.length;
const rand = (min, max) => min + Math.random() * (max - min);

const loadCaught = () => {
  try {
    return Math.min(TOTAL, Number(localStorage.getItem(KEY)) || 0);
  } catch {
    return 0;
  }
};

// One runaway bug. It scurries across the viewport; click it and it flies into the jar.
const Runner = ({ color, jarRef, onCaught, onEscaped }) => {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const run = useRef(null);
  const caught = useRef(false);

  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const fromLeft = Math.random() > 0.5;
    const y = rand(0.18, 0.78) * h;

    if (reduce) {
      // No running: it just peeks in from the edge for a while.
      animate(scope.current, { x: fromLeft ? 12 : w - 52, y, opacity: 1 }, { duration: 0 });
      const timer = setTimeout(() => !caught.current && onEscaped(), 9000);
      return () => clearTimeout(timer);
    }

    const xs = fromLeft ? [-50, w * 0.35, w * 0.65, w + 50] : [w + 50, w * 0.65, w * 0.35, -50];
    const ys = [y, y + rand(-70, 70), y + rand(-70, 70), y + rand(-40, 40)];
    animate(scope.current, { scaleX: fromLeft ? 1 : -1, opacity: 1 }, { duration: 0 });
    run.current = animate(scope.current, { x: xs, y: ys }, { duration: rand(6.5, 8.5), ease: "linear" });
    run.current.then(() => !caught.current && onEscaped());
    return () => run.current?.stop();
  }, [animate, scope, reduce, onEscaped]);

  const catchIt = async () => {
    if (caught.current) return;
    caught.current = true;
    run.current?.stop();
    const jar = jarRef.current?.getBoundingClientRect();
    if (jar && !reduce) {
      await animate(
        scope.current,
        { x: jar.left + jar.width / 2 - 20, y: jar.top + 6, scale: 0.45, rotate: 360 },
        { type: "spring", stiffness: 120, damping: 16 }
      );
    }
    onCaught();
  };

  return (
    <MotionButton
      ref={scope}
      type="button"
      className="runner"
      tabIndex={-1}
      style={{ "--bug": color, opacity: 0 }}
      onClick={catchIt}
      aria-label="A runaway bug! Catch it"
    >
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <g className="legs">
          <path d="M12 24l-7 5M12 18l-8-1M28 24l7 5M28 18l8-1M15 28l-4 8M25 28l4 8" />
        </g>
        <ellipse cx="20" cy="21" rx="12" ry="10" fill="var(--bug)" stroke="#1E1240" strokeWidth="2.5" />
        <circle cx="24" cy="19" r="2" fill="#1E1240" />
        <circle cx="29" cy="19" r="2" fill="#1E1240" />
      </svg>
    </MotionButton>
  );
};

const Confetti = () => {
  const bits = useRef(
    Array.from({ length: 44 }, (_, i) => ({
      x: rand(-260, 260),
      y: rand(-420, -160),
      r: rand(-540, 540),
      c: [...colors, "#4B2BD8", "#FF4F8B"][i % (TOTAL + 2)],
      round: i % 3 === 0,
    }))
  ).current;
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <MotionSpan
          key={i}
          className={b.round ? "bit round" : "bit"}
          style={{ background: b.c }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: b.x, y: [0, b.y, b.y + 520], rotate: b.r, opacity: [1, 1, 0] }}
          transition={{ duration: 1.8, ease: "easeOut", times: [0, 0.35, 1] }}
        />
      ))}
    </div>
  );
};

const BugHunt = ({ active }) => {
  const [caught, setCaught] = useState(loadCaught);
  const [runner, setRunner] = useState(null);
  const [visible, setVisible] = useState(() => loadCaught() > 0);
  const [party, setParty] = useState(0);
  const [wobble, setWobble] = useState(0);
  const [tick, setTick] = useState(0);
  const prevCaught = useRef(caught);
  const jarRef = useRef(null);
  const dialogRef = useRef(null);
  const done = caught >= TOTAL;

  useEffect(() => {
    try {
      localStorage.setItem(KEY, String(caught));
    } catch {
      /* storage blocked: the jar just forgets on reload */
    }
  }, [caught]);

  // Filling the jar throws a party, then opens the reward.
  useEffect(() => {
    const before = prevCaught.current;
    prevCaught.current = caught;
    if (caught === TOTAL && before < TOTAL) {
      setParty((n) => n + 1);
      setTimeout(() => {
        if (!dialogRef.current?.open) dialogRef.current?.showModal();
      }, 900);
    }
  }, [caught]);

  // Release a new runner now and then, while the tab is visible and the jar isn't full.
  useEffect(() => {
    if (!active || runner || done) return undefined;
    const timer = setTimeout(
      () => {
        if (document.hidden || dialogRef.current?.open) {
          setTick((t) => t + 1);
          return;
        }
        setVisible(true);
        setRunner({ key: Date.now(), color: colors[caught % TOTAL] });
      },
      caught === 0 ? 6000 : rand(9000, 16000)
    );
    return () => clearTimeout(timer);
  }, [active, runner, done, caught, tick]);

  const onEscaped = useCallback(() => setRunner(null), []);

  const onCaught = useCallback(() => {
    setRunner(null);
    setWobble((w) => w + 1);
    setCaught((c) => Math.min(TOTAL, c + 1));
  }, []);

  const reset = () => {
    setCaught(0);
    dialogRef.current?.close();
  };

  return (
    <>
      <AnimatePresence>
        {runner && (
          <Runner key={runner.key} color={runner.color} jarRef={jarRef} onCaught={onCaught} onEscaped={onEscaped} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <MotionButton
            ref={jarRef}
            type="button"
            className="jar"
            onClick={() => dialogRef.current?.showModal()}
            aria-label={`Specimen jar: ${caught} of ${TOTAL} runaway bugs caught. Open game info`}
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <MotionSpan
              key={wobble}
              className="jar-body"
              initial={wobble ? { rotate: -14 } : false}
              animate={{ rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 6 }}
            >
              <span className="jar-lid" />
              <span className="jar-glass">
                {colors.slice(0, caught).map((c, i) => (
                  <i key={i} style={{ background: c }} />
                ))}
              </span>
            </MotionSpan>
            <span className="display jar-count">{caught}/{TOTAL}</span>
          </MotionButton>
        )}
      </AnimatePresence>

      {party > 0 && <Confetti key={party} />}

      <dialog ref={dialogRef} className="hunt-dialog" aria-labelledby="hunt-title">
        {done ? (
          <>
            <p className="hand hunt-kicker">rare specimen unlocked ✶</p>
            <h2 id="hunt-title" className="display hunt-title">You caught all {inWords(TOTAL)}!</h2>
            <p>
              Every runaway bug is back in the jar. Your reward is the rarest specimen in the lab:
              my résumé.
            </p>
            <div className="hunt-actions">
              <a href={RESUME} download className="pill-yellow">download résumé</a>
              <button type="button" className="pill-outline" onClick={reset}>set them free</button>
            </div>
          </>
        ) : (
          <>
            <p className="hand hunt-kicker">specimen jar: {caught} of {TOTAL}</p>
            <h2 id="hunt-title" className="display hunt-title">Some bugs got loose</h2>
            <p>
              Every so often a little bug scurries across the page. Click it to pop it in the jar.
              Catch all {inWords(TOTAL)} to unlock a rare specimen.
            </p>
            <p className="hunt-skip">
              Rather skip the chase? <a href={RESUME} download>Here&apos;s the résumé anyway.</a>
            </p>
          </>
        )}
        <form method="dialog">
          <button type="submit" className="pill-dark hunt-close">close</button>
        </form>
      </dialog>
    </>
  );
};

export default BugHunt;
