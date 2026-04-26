import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Problem from "./components/Problem";
import CarbonLimit from "./components/CarbonLimit";
import Logic from "./components/Logic";
import Solution from "./components/Solution";
import HowItWorks from "./components/HowItWorks";
import Comparison from "./components/Comparison";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Documents from "./components/Documents";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  return (
    <div className="bg-navy-950 text-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <CarbonLimit />
        <Logic />
        <Solution />
        <HowItWorks />
        <Comparison />
        <About />
        <Services />
        <Projects />
        <Documents />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
