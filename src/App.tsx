import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Solution } from './components/sections/Solution';
import { HowItWorks } from './components/sections/HowItWorks';
import { AIAgent } from './components/sections/AIAgent';
import { TargetAudience } from './components/sections/TargetAudience';
import { WhyUs } from './components/sections/WhyUs';
import { Proof } from './components/sections/Proof';
import { CallToAction } from './components/sections/CallToAction';
import { RevealOnScroll } from './components/ui/RevealOnScroll';
import { Footer } from './components/layout/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        {/* 1. HERO - Au-dessus de la ligne de flottaison */}
        <Hero />

        {/* 2. SOLUTION - Vision Produit (Remplace le Problème) */}
        <RevealOnScroll>
          <Solution />
        </RevealOnScroll>

        {/* 3. COMMENT ÇA MARCHE - Process */}
        <RevealOnScroll>
          <HowItWorks />
        </RevealOnScroll>

        {/* 4. AGENT IA - Différentiation */}
        <RevealOnScroll>
          <AIAgent />
        </RevealOnScroll>

        {/* 5. POUR QUI - Ciblage */}
        <RevealOnScroll>
          <TargetAudience />
        </RevealOnScroll>

        {/* 6. POURQUOI NOUS - Positioning */}
        <RevealOnScroll>
          <WhyUs />
        </RevealOnScroll>

        {/* 7. PREUVE - Reassurance */}
        <RevealOnScroll>
          <Proof />
        </RevealOnScroll>

        {/* 8. CTA FINAL */}
        <RevealOnScroll>
          <CallToAction />
        </RevealOnScroll>
      </main>
      <Footer />
    </div>
  );
}

export default App;
