import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactBubble } from "@/components/ContactBubble";
import { Hero } from "@/components/sections/Hero";
import { Explore } from "@/components/sections/Explore";
import { Collection } from "@/components/sections/Collection";
import { Chapters } from "@/components/sections/Chapters";
import { About } from "@/components/sections/About";
import { Technologies } from "@/components/sections/Technologies";
import { Workflow } from "@/components/sections/Workflow";
import { Projects } from "@/components/sections/Projects";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ContactSection } from "@/components/sections/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <Hero />
        <Explore />
        <Collection />
        <Chapters />
        <About />
        <Technologies />
        <Workflow />
        <Projects />
        <WhyChoose />
        <ContactSection />
      </main>

      <Footer />

      {/* Sticky floating quick-contact */}
      <ContactBubble />
    </div>
  );
}
