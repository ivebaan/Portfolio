import Galaxy from './components/Galaxy.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import TechStack from './components/TechStack.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Galaxy centerOn="photo" keepClear="intro" />
      <Hero />
      <main>
        <TechStack />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
