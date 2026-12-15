import { MotionConfig } from "motion/react";
import Hero from "./components/Hero";
import SkillsTape from "./components/SkillsTape";
import Specimens from "./components/Specimens";
import Notebook from "./components/Notebook";
import SayHi from "./components/SayHi";
import Footer from "./components/Footer";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#specimens" className="skip-link">Skip to projects</a>
      <Hero />
      <main>
        <SkillsTape />
        <Specimens />
        <Notebook />
        <SayHi />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
