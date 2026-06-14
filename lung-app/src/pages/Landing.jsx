// pages/Landing.jsx
import Hero from "../components/Hero"
import SolutionSection from "../components/SolutionSection"
import PlatformSection from "../components/PlatformSection"
import AboutSection from "../components/AboutSection"
import MissionSection from "../components/MissionSection"
import CTASection from "../components/CTASection"
import Footer from "../components/Footer"

export default function Landing() {
  return (
    <div>
      <Hero />
      <section id="notre-solution">
        <SolutionSection />
      </section>
      <section id="plateforme-ia">
        <PlatformSection />
      </section>
      <section id="a-propos">
        <AboutSection />
      </section>
      <section id="notre-mission">
        <MissionSection />
      </section>
      <section id="contact">
        <CTASection />
      </section>
      <Footer />
    </div>
  )
}