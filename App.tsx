import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Bookshelf from './components/Bookshelf';
import MiniGame from './components/MiniGame';
import HangingTag from './components/HangingTag';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen selection:bg-energy-orange selection:text-white relative">
      <HangingTag />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <MiniGame />
        <Bookshelf />
      </main>
      <Contact />
    </div>
  );
}

export default App;