import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen text-white selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;