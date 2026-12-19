import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Documentation from "../components/Documentation";
import Awards from "../components/Awards";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-background selection:bg-primary/30 selection:text-primary"
      suppressHydrationWarning
    >
      <div suppressHydrationWarning>
        <Navbar />

        <main className="relative">
          <section id="home">
            <Hero />
          </section>

          <div id="about" className="space-y-0 pt-14">
            <About />

            <div id="awards">
              <Awards />
            </div>

            <div id="skills" className="space-y-0 pt-8 defer-section">
              <Skills />
            </div>
          </div>

          <div id="experience" className="pt-16">
            <div className="max-w-7xl mx-auto space-y-0">
              <div className="defer-section">
                <Experience />
              </div>

              <div id="projects" className="space-y-0 pt-8">
                <Projects />
              </div>

              <div className="defer-section">
                <Documentation />
              </div>
            </div>
          </div>

          <div id="contact" className="pt-16 defer-section">
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Home;