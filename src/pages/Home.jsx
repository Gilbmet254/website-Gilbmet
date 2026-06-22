import React from 'react';
import Navbar from '@/components/portfolio/Navbar';
import HeroSection from '@/components/portfolio/HeroSection';
import AboutSection from '@/components/portfolio/AboutSection';
import SkillsSection from '@/components/portfolio/SkillsSection';
import ProjectsSection from '@/components/portfolio/ProjectsSection';
import ContactSection from '@/components/portfolio/ContactSection';
import Terminal from '@/components/portfolio/Terminal';
import CrosshairCursor from '@/components/portfolio/CrosshairCursor';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CrosshairCursor />
      <Navbar />
      <HeroSection />
      
      <div className="border-t border-border" />
      <AboutSection />

      <div className="border-t border-border" />
      <SkillsSection />

      <div className="border-t border-border" />
      <ProjectsSection />

      <ContactSection />
      <Terminal />
    </div>
  );
}