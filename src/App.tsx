import { useState, useCallback } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { DroneLab } from "./components/DroneLab";
import { Blog } from "./components/Blog";
import { Stats } from "./components/Stats";
import { Contact } from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [heroReady, setHeroReady] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
    setHeroReady(true);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <main>
        <Hero animate={heroReady} />
        <About />
        <Projects />
        <Services />
        <DroneLab />
        <Blog />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
