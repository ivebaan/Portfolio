import Hero from './components/Hero.jsx';
import TechStack from './components/TechStack.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Hero />
      <main>
        <TechStack />
      </main>
    </>
  );
}
