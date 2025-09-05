import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Education from "@/components/portfolio/Education";

import Footer from "@/components/portfolio/Footer";

const Portfolio = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        
        <main>
          <section id="hero">
            <Hero />
          </section>
          
          <section id="about">
            <About />
          </section>
          
          <section id="skills">
            <Skills />
          </section>
          
          <section id="projects">
            <Projects />
          </section>
          
          <section id="experience">
            <Experience />
          </section>
          
          <section id="education">
            <Education />
          </section>
          
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Portfolio;