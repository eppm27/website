import { LazyMotion, MotionConfig } from "motion/react";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Dive from "./components/Dive";
import SkillsTape from "./components/SkillsTape";
import Specimens from "./components/Specimens";
import Notebook from "./components/Notebook";
import SayHi from "./components/SayHi";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import FloatingNav from "./components/FloatingNav";
import NotFound from "./components/NotFound";
import { projects } from "./data/projects";
import { onLinkClick, reportIdFrom, upgradeOldHash, useLocation } from "./router";

// Loaded only when needed, so the first visit downloads less.
const LabReport = lazy(() => import("./components/LabReport"));
const BugHunt = lazy(() => import("./components/BugHunt"));
const Annotator = lazy(() => import("./components/Annotator"));

// Animation features load in the background; `strict` makes sure no component skips this.
const loadMotion = () => import("./motionFeatures").then((mod) => mod.default);

const TITLE = document.title;
const FLUOR_KEY = "eilab-fluor";

const savedFluor = () => {
  try {
    return localStorage.getItem(FLUOR_KEY) === "1";
  } catch {
    return false;
  }
};

function App() {
  const { path } = useLocation();
  const [fluor, setFluor] = useState(savedFluor);
  const [annotate, setAnnotate] = useState(false);
  const [annotateUsed, setAnnotateUsed] = useState(false);
  const [ready, setReady] = useState(false);

  const reportId = reportIdFrom(path);
  const report = projects.find((p) => p.id === reportId && p.report);
  const home = path === "/" || path === "/index.html";
  const page = report ? "report" : home ? "home" : "missing";

  useEffect(() => {
    upgradeOldHash();
    document.addEventListener("click", onLinkClick);
    return () => document.removeEventListener("click", onLinkClick);
  }, []);

  // Arriving on the home page from another page: jump to "#section" if there is one.
  // (Same-page "#section" clicks are left to the browser's smooth scroll.)
  useEffect(() => {
    if (page !== "home") return;
    document.title = TITLE;
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [page]);

  // Fluorescence mode: a dark, glowing theme, remembered between visits.
  useEffect(() => {
    const root = document.documentElement;
    if (fluor) root.dataset.mode = "fluor";
    else delete root.dataset.mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", fluor ? "#0B0618" : "#4B2BD8");
    try {
      localStorage.setItem(FLUOR_KEY, fluor ? "1" : "0");
    } catch {
      /* storage blocked: fine, it just won't be remembered */
    }
  }, [fluor]);

  // Pause the endless CSS loops in any section that is off screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.target.toggleAttribute("data-paused", !entry.isIntersecting)),
      { rootMargin: "120px" }
    );
    document.querySelectorAll("[data-alive]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);

  const stopAnnotating = useCallback(() => setAnnotate(false), []);
  const onLoaded = useCallback(() => setReady(true), []);

  const modes = {
    fluor,
    onFluor: () => setFluor((on) => !on),
    annotate,
    onAnnotate: () => {
      setAnnotateUsed(true);
      setAnnotate((on) => !on);
    },
  };

  return (
    <LazyMotion features={loadMotion} strict>
      <MotionConfig reducedMotion="user">
        <Loader onDone={onLoaded} />
        {page === "home" ? (
          <>
            <a href="#specimens" className="skip-link">Skip to projects</a>
            <FloatingNav modes={modes} />
            <Hero modes={modes} />
            <main id="main">
              <Dive />
              <SkillsTape />
              <Specimens />
              <Notebook />
              <SayHi />
            </main>
          </>
        ) : (
          <>
            <FloatingNav modes={modes} always />
            {page === "report" ? (
              <Suspense fallback={<main className="report band section" />}>
                <LabReport project={report} />
              </Suspense>
            ) : (
              <NotFound />
            )}
          </>
        )}
        <Footer />
        <Suspense fallback={null}>
          {ready && <BugHunt active />}
          {/* Keyed by page, so boxes drawn on one page don't float over the next. */}
          {annotateUsed && <Annotator key={path} active={annotate} onExit={stopAnnotating} />}
        </Suspense>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
