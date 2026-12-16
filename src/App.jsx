import { useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import IntroGate from './components/intro/IntroGate';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Arsenal from './components/sections/Arsenal';
import Contact from './components/sections/Contact';

function PortfolioShell() {
  const [introDone, setIntroDone] = useState(false);
  const [gateSession, setGateSession] = useState(0);

  const handleReplayIntro = () => {
    setGateSession((prev) => prev + 1);
    setIntroDone(false);
  };

  return (
    <div className="min-h-screen bg-topographic text-[#F5F5F7]">
      {!introDone && (
        <IntroGate
          key={gateSession}
          open={!introDone}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <Navbar
        onReplayIntro={handleReplayIntro}
        onOpenGate={handleReplayIntro}
      />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Arsenal />
        <Contact />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <PortfolioShell />
    </AudioProvider>
  );
}