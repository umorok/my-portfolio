import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Contact from "../components/Contact";
import BackgroundGlow from "../components/BackgroundGlow";
import BackToTopButton from "../components/BackToTopButton";

function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <BackgroundGlow />

      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <BackToTopButton />
    </div>
  );
}

export default Home;
