import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const navItems = [
  { label: 'ROOT', section: 'hero', index: '00' },
  { label: 'ABOUT', section: 'about', index: '01' },
  { label: 'SKILLS', section: 'skills', index: '02' },
  { label: 'PROJECTS', section: 'projects', index: '03' },
  { label: 'CONTACT', section: 'contact', index: '04' },
];

export default function FullscreenMenu({ isOpen, onClose }) {
  const handleNav = (sectionId) => {
    onClose();
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-onyx flex flex-col justify-center items-center"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="font-mono text-[10px] text-white/30 tracking-widest mb-12">
            DIRECTORY_TREE // NAVIGATION
          </div>

          <nav className="flex flex-col items-center gap-2">
            {navItems.map((item, i) => (
              <motion.button
                key={item.section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                onClick={() => handleNav(item.section)}
                className="group flex items-center gap-4 py-3 px-8"
              >
                <span className="font-mono text-xs text-white/20 group-hover:text-indigo transition-colors">
                  [{item.index}]
                </span>
                <span className="font-heading text-4xl md:text-6xl font-bold text-white/80 group-hover:text-white transition-colors tracking-tight">
                  {item.label}
                </span>
                <span className="w-0 group-hover:w-12 h-px bg-indigo transition-all duration-300" />
              </motion.button>
            ))}
          </nav>

          <div className="absolute bottom-8 font-mono text-[10px] text-white/20 tracking-widest">
            gilbmet.adungo@engineer — SYSTEM_ACTIVE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}