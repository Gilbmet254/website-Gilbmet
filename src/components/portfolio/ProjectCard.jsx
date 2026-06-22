import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const langColors = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Go: '#00ADD8',
  Rust: '#DEA584',
  HTML: '#E34F26',
  CSS: '#1572B6',
  React: '#61DAFB',
};

export default function ProjectCard({ project, index, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      className="group relative border border-border hover:border-primary/50 transition-all duration-500 cursor-pointer overflow-hidden"
    >
      {/* Index badge */}
      <div className="absolute top-0 left-0 bg-foreground text-background font-mono text-[10px] px-2 py-1 z-10">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Architecture visualization */}
      <div className="h-48 bg-muted/50 relative overflow-hidden flex items-center justify-center">
        <div className="flex items-center gap-3">
          {project.architecture.map((node, i) => (
            <React.Fragment key={i}>
              <div className={`border px-3 py-2 font-mono text-[10px] tracking-wider transition-all duration-300 ${
                isHovered ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground'
              }`}>
                {node}
              </div>
              {i < project.architecture.length - 1 && (
                <motion.div
                  animate={{ width: isHovered ? 32 : 16 }}
                  className="h-px bg-border relative"
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rotate-45 border-t border-r border-border" />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end justify-center pb-4"
        >
          <span className="font-mono text-[10px] tracking-widest text-primary flex items-center gap-1">
            VIEW DETAILS <ArrowUpRight size={10} />
          </span>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-heading text-lg font-bold tracking-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={14} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center gap-2 flex-wrap">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-muted-foreground border border-border px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
          <div className="flex items-center gap-1.5 ml-auto">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: langColors[project.language] || '#888' }}
            />
            <span className="font-mono text-[10px] text-muted-foreground">
              {project.language}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}