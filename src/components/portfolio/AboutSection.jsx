import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

const stats = [
  { value: '5+', label: 'Years Building' },
  { value: '30+', label: 'Projects Shipped' },
  { value: '15+', label: 'Technologies' },
  { value: '∞', label: 'Curiosity' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <SectionLabel index={1} label="ADUNGO_CORE" />

      <div className="grid md:grid-cols-12 gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
            Engineering solutions
            <br />
            with <span className="text-primary">precision</span> and{' '}
            <span className="text-primary">purpose</span>
          </h2>
          <div className="space-y-5 text-muted-foreground text-base leading-relaxed">
            <p>
              I'm Gilbmet Adungo — a software engineer who treats code as architecture. 
              Every system I build is designed for clarity, performance, and long-term resilience. 
              I don't just write code; I design solutions that scale and adapt.
            </p>
            <p>
              From full-stack web applications to cloud infrastructure, my work spans 
              the full spectrum of modern software development. I believe in clean abstractions, 
              rigorous testing, and the kind of engineering craftsmanship that turns complex 
              problems into elegant, maintainable systems.
            </p>
            <p>
              When I'm not shipping features, I'm contributing to open source, 
              exploring new technologies, and refining my understanding of distributed systems.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-5"
        >
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="border border-border p-6 group hover:border-primary transition-colors duration-300"
              >
                <span className="block font-heading text-3xl md:text-4xl font-black text-foreground group-hover:text-primary transition-colors">
                  {stat.value}
                </span>
                <span className="block font-mono text-[10px] tracking-widest text-muted-foreground mt-2 uppercase">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 border border-border p-6">
            <span className="font-mono text-[10px] tracking-widest text-primary block mb-2">
              CURRENT_OBJECTIVE
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building robust, scalable systems that solve real-world problems. 
              Always learning, always shipping.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}