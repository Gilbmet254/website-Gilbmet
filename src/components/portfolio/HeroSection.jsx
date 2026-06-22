import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ThreeScene from './ThreeScene';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen flex flex-col justify-center overflow-hidden crosshair-cursor">
      <ThreeScene />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="relative z-10 px-6 md:px-16 lg:px-24">
        {/* System status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
              SYSTEM_STATUS: ACTIVE
            </span>
          </div>
          <div className="h-px flex-1 bg-border max-w-32" />
          <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-heading font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter leading-none"
        >
          GILBMET
          <br />
          <span className="text-primary">ADUNGO</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-6 flex items-center gap-4"
        >
          <div className="w-12 h-px bg-primary" />
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            SOFTWARE ENGINEER — BUILDING SYSTEMS THAT SCALE
          </p>
        </motion.div>

        {/* Metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-8 flex flex-wrap gap-6"
        >
          {[
            { label: 'DISCIPLINE', value: 'Full-Stack Engineering' },
            { label: 'FOCUS', value: 'Web · Cloud · Systems' },
            { label: 'STATUS', value: 'Open for Contributions' },
          ].map((item) => (
            <div key={item.label} className="border-l border-border pl-4">
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground block">
                {item.label}
              </span>
              <span className="font-body text-sm font-medium text-foreground mt-0.5 block">
                {item.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={14} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}