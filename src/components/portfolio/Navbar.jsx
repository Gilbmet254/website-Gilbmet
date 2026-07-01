import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import FullscreenMenu from "./FullScreenMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono text-sm font-bold tracking-wider text-foreground hover:text-primary transition-colors"
          >
            GA<span className="text-primary">.</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {['about', 'skills', 'projects', 'contact'].map((s) => (
              <button
                key={s}
                onClick={() => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' })}
                className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 hover:bg-muted rounded-sm transition-colors"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}