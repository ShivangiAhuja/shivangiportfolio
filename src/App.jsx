import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CurrentlyBuilding from './components/CurrentlyBuilding';
import Achievements from './components/Achievements';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Chatbot from './components/Chatbot';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);

  return (
    <ThemeProvider>
      <div className="relative">
        {/* Scroll Progress Bar */}
        {!isLoading && <ScrollProgress />}

        {/* Custom cursor for desktop */}
        <CustomCursor />

        {/* Loading screen */}
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen onComplete={() => setIsLoading(false)} />
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <CurrentlyBuilding />
            <Achievements />
            <Experience />
            <Contact />
          </main>
          <Footer />

          {/* Chatbot */}
          <Chatbot />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
