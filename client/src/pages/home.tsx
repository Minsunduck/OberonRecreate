import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Initialize GSAP animations
    if (typeof window !== "undefined" && window.gsap) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      
      // Hero geometric shapes animation
      window.gsap.fromTo('.geometric-shape', {
        scale: 0,
        rotation: 0,
        opacity: 0
      }, {
        scale: 1,
        rotation: 360,
        opacity: 0.2,
        duration: 2,
        stagger: 0.2,
        ease: "back.out(1.7)"
      });

      // Portfolio items animation
      window.gsap.fromTo('.portfolio-item', {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.portfolio-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });

      // Section fade-in animations
      window.gsap.fromTo('section:not(#home)', {
        y: 30,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: 'section:not(#home)',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <TeamSection />
      <BlogSection />
      <Footer />
    </div>
  );
}
