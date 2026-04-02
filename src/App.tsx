import { LazyMotion, domAnimation } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Approach from "./components/Approach";
import Clinic from "./components/Clinic";
import Communication from "./components/Communication";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Problem />
        <Approach />
        <Clinic />
        <Communication />
        <Contact />
      </main>
    </LazyMotion>
  );
}

export default App;
