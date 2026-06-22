import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-4 md:inset-12 lg:inset-20 z-50 bg-background border border-border overflow-y-auto"
          >
            <div className="sticky top-0 bg-background/90 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  PROJECT_VIEW // {project.title.toUpperCase().replace(/\s/g, '_')}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-sm transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid lg:grid-cols-2 min-h-full">
              {/* Left: Blueprint */}
              <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-12rem)] bg-muted/30 p-8 flex flex-col justify-center border-r border-border">
                <div className="space-y-6">
                  <h2 className="font-heading text-4xl md:text-5xl font-black tracking-tight">
                    {project.title}
                  </h2>

                  {/* Architecture diagram */}
                  <div className="border border-border p-6 bg-background">
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground block mb-4">
                      ARCHITECTURE_SCHEMA
                    </span>
                    <div className="flex flex-col gap-3">
                      {project.architecture.map((node, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-8 h-8 border border-primary flex items-center justify-center">
                            <span className="font-mono text-[10px] text-primary font-bold">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <div className="h-px flex-1 bg-border" />
                          <span className="font-mono text-xs text-foreground">{node}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] text-primary border border-primary/30 px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Log */}
              <div className="p-8 md:p-12 space-y-10">
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-primary block mb-3">
                    PROBLEM_STATEMENT
                  </span>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-widest text-primary block mb-3">
                    SOLUTION_APPROACH
                  </span>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-widest text-primary block mb-3">
                    KEY_FEATURES
                  </span>
                  <ul className="space-y-2">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ArrowRight size={12} className="text-primary mt-1.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-widest text-primary block mb-3">
                    TECH_STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] bg-muted px-3 py-1.5 text-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="font-mono text-xs gap-2">
                        <Github size={14} /> VIEW ON GITHUB
                      </Button>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <Button className="font-mono text-xs gap-2 bg-primary hover:bg-primary/90">
                        <ExternalLink size={14} /> LIVE DEMO
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}