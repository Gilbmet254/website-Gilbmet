import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check } from 'lucide-react';

export default function ContactSection() {
  const [time, setTime] = useState(new Date());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('gilbmet254@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-16 lg:px-24 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <SectionLabel index={4} label="SYSTEM_PORT" />

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left: CTA */}
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-8"
            >
              LET'S BUILD
              <br />
              <span className="text-primary">SOMETHING</span>
              <br />
              TOGETHER
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <button
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 border border-border hover:border-primary px-6 py-4 transition-all duration-300"
              >
                <Mail size={16} className="text-primary" />
                <span className="font-mono text-sm tracking-wider text-foreground">
                  gilbmet254@gmail.com
                </span>
                {copied ? (
                  <Check size={14} className="text-green-500" />
                ) : (
                  <Copy size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                )}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-muted-foreground text-sm leading-relaxed max-w-lg"
            >
              I'm always open to discussing new projects, creative ideas, 
              or opportunities to be part of something meaningful. 
              Whether it's a collaboration, a role, or just a conversation about technology.
            </motion.p>
          </div>

          {/* Right: System Summary */}
          <div className="md:col-span-5 space-y-6">
            {/* Status Module */}
            <div className="border border-border p-6">
              <span className="font-mono text-[10px] tracking-widest text-primary block mb-4">
                SYSTEM_SUMMARY
              </span>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[11px] text-muted-foreground">LOCAL_TIME</span>
                  <span className="font-mono text-sm text-foreground tabular-nums">
                    {time.toLocaleTimeString('en-US', { hour12: false })}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[11px] text-muted-foreground">STATUS</span>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-mono text-[11px] text-green-500">OPEN_FOR_WORK</span>
                  </div>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[11px] text-muted-foreground">RESPONSE</span>
                  <span className="font-mono text-[11px] text-foreground">&lt; 24 HOURS</span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="border border-border divide-y divide-border">
              {[
                { icon: Github, label: 'GitHub', href: 'https://github.com/Gilbmet254', handle: '@Gilbmet254' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/gilbmet-adungo-8999b8259', handle: '/in/gilbmetadungo' },
                { icon: Mail, label: 'Email', href: 'mailto:gilbmet254@gmail.com', handle: 'gilbmet254' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 group hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <link.icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-muted-foreground block">
                        {link.label.toUpperCase()}
                      </span>
                      <span className="text-sm text-foreground">{link.handle}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} GILBMET ADUNGO — ALL RIGHTS RESERVED
          </span>
          <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
            DESIGNED & ENGINEERED WITH PRECISION
          </span>
        </div>
      </div>
    </section>
  );
}