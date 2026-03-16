import Header from "./components/Header";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ChatAgent from "./components/ChatAgent";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Header />
      <Hero />
      <TechMarquee />
      <Projects />
      <Contact />
      <ChatAgent />
    </main>
  );
}

