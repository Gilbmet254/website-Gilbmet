import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLabel from './SectionLabel';

const skillCategories = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Vue.js', level: 75 },
      { name: 'HTML/CSS', level: 95 },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'Python', level: 88 },
      { name: 'Go', level: 70 },
      { name: 'REST APIs', level: 95 },
      { name: 'GraphQL', level: 80 },
      { name: 'PostgreSQL', level: 85 },
    ],
  },
  {
    id: 'devops',
    label: 'DEVOPS & CLOUD',
    skills: [
      { name: 'Docker', level: 88 },
      { name: 'AWS', level: 82 },
      { name: 'CI/CD', level: 85 },
      { name: 'Git', level: 95 },
      { name: 'Linux', level: 88 },
      { name: 'Kubernetes', level: 70 },
    ],
  },
  {
    id: 'tools',
    label: 'TOOLS & METHODS',
    skills: [
      { name: 'Agile/Scrum', level: 90 },
      { name: 'System Design', level: 85 },
      { name: 'Testing', level: 88 },
      { name: 'Performance', level: 82 },
      { name: 'Security', level: 75 },
      { name: 'Open Source', level: 90 },
    ],
  },
];

function SkillBar({ name, level, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-xs text-foreground">{name}</span>
        <span className="font-mono text-[10px] text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1 bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-primary group-hover:bg-foreground transition-colors"
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('frontend');

  const activeCategory = skillCategories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="py-32 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <SectionLabel index={2} label="TECH_STACK" />

      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight mb-8">
            Tools of the
            <br />
            <span className="text-primary">trade</span>
          </h2>

          <div className="flex flex-col gap-1">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`text-left font-mono text-xs tracking-widest py-3 px-4 border transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'border-primary bg-primary/5 text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }`}
              >
                <span className="text-primary mr-2">
                  {activeTab === cat.id ? '▸' : '○'}
                </span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6"
            >
              {activeCategory?.skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={i * 0.05}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Tech cloud */}
          <div className="mt-16 pt-8 border-t border-border">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground block mb-4">
              FULL_STACK_OVERVIEW
            </span>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB',
                'Redis', 'Docker', 'AWS', 'GCP', 'GraphQL', 'REST', 'Git', 'Linux',
                'Tailwind', 'Next.js', 'Express', 'Django', 'FastAPI'].map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-3 py-1.5 border border-border text-muted-foreground 
                    hover:border-primary hover:text-primary transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}