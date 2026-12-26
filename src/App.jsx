import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TechStack from './components/TechStack.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Navbar />
      <Hero />
      <main>
        <TechStack />
        <About />
        <Experience />
        <Projects />
      </main>
      <Contact />
    </>
  );
}
