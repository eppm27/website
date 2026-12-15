import { MotionConfig } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Dive from "./components/Dive";
import SkillsTape from "./components/SkillsTape";
import Specimens from "./components/Specimens";
import Notebook from "./components/Notebook";
import SayHi from "./components/SayHi";
import Footer from "./components/Footer";
import LabReport from "./components/LabReport";
import Loader from "./components/Loader";
import BugHunt from "./components/BugHunt";
import FloatingNav from "./components/FloatingNav";
import Annotator from "./components/Annotator";
import { projects } from "./data/projects";

const TITLE = document.title;
const FLUOR_KEY = "eilab-fluor";

const readHash = () => window.location.hash;

const savedFluor = () => {
  try {
    return localStorage.getItem(FLUOR_KEY) === "1";
  } catch {
    return false;
  }
};

function App() {
  const [hash, setHash] = useState(readHash);
  const [fluor, setFluor] = useState(savedFluor);
  const [annotate, setAnnotate] = useState(false);
  const [ready, setReady] = useState(false);

  const reportId = hash.match(/^#\/lab\/([\w-]+)/)?.[1];
  const report = projects.find((p) => p.id === reportId && p.report);

  useEffect(() => {
    const onHash = () => setHash(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Coming back from a report: the section the link points to has only just mounted.
  useEffect(() => {
    if (report) return;
    document.title = TITLE;
    const id = hash.slice(1);
    if (id && !id.startsWith("/")) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [report, hash]);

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
  }, [report]);

  const stopAnnotating = useCallback(() => setAnnotate(false), []);
  const onLoaded = useCallback(() => setReady(true), []);

  const modes = {
    fluor,
    onFluor: () => setFluor((on) => !on),
    annotate,
    onAnnotate: () => setAnnotate((on) => !on),
  };

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={onLoaded} />
      {report ? (
        <>
          <FloatingNav modes={modes} always />
          <LabReport project={report} />
        </>
      ) : (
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
      )}
      <Footer />
      <BugHunt active={ready} />
      <Annotator active={annotate} onExit={stopAnnotating} />
    </MotionConfig>
  );
}

export default App;
