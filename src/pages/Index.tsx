import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TransitionImage from "@/components/TransitionImage";
import transitionBlueprint from "@/assets/transition-blueprint.jpg";
import transitionInterior from "@/assets/transition-interior.jpg";
import transitionSkyline from "@/assets/transition-skyline.jpg";

const Index = () => {
  return (
    <main className="scroll-smooth">
      <Navbar />
      <Hero />
      <Services />
      <TransitionImage
        src={transitionBlueprint}
        alt="Architectural blueprint design"
        quote="Design is not just what it looks like — design is how it works."
        author="Yohannes Consulting"
      />
      <Projects />
      <TransitionImage
        src={transitionInterior}
        alt="Modern architectural interior"
        quote="We shape our buildings; thereafter they shape us."
        author="Winston Churchill"
      />
      <About />
      <TransitionImage
        src={transitionSkyline}
        alt="City skyline at golden hour"
        quote="Architecture is the thoughtful making of space."
        author="Louis Kahn"
      />
      <Industries />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
