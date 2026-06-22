import React, { useState, useRef, useEffect } from 'react';

const COMMANDS = {
  help: () => [
    '┌─────────────────────────────────────┐',
    '│  AVAILABLE COMMANDS                 │',
    '├─────────────────────────────────────┤',
    '│  about     → Navigate to about      │',
    '│  projects  → View project matrix     │',
    '│  skills    → View tech stack         │',
    '│  contact   → Jump to contact         │',
    '│  github    → Open GitHub profile     │',
    '│  clear     → Clear terminal          │',
    '│  whoami    → About Gilbmet           │',
    '└─────────────────────────────────────┘',
  ],
  whoami: () => [
    'GILBMET ADUNGO',
    'Role: Software Engineer',
    'Status: OPEN_FOR_CONTRIBUTIONS',
    'Location: Building the future, one commit at a time.',
  ],
  about: () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    return ['→ Navigating to ABOUT section...'];
  },
  projects: () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    return ['→ Loading REPOSITORY_MATRIX...'];
  },
  skills: () => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
    return ['→ Rendering TECH_STACK...'];
  },
  contact: () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    return ['→ Opening SYSTEM_PORT...'];
  },
  github: () => {
    window.open('https://github.com/gilbmetadungo', '_blank');
    return ['→ Opening GitHub in new tab...'];
  },
};

export default function Terminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'ADUNGO_TERMINAL v1.0.0 — Type "help" for commands' },
  ]);
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'input', text: `> ${cmd}` }];

    if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Terminal cleared.' }]);
      setInput('');
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      const output = handler();
      output.forEach(line => newHistory.push({ type: 'output', text: line }));
    } else {
      newHistory.push({ type: 'error', text: `Command not found: "${cmd}". Type "help" for available commands.` });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <div
      className={`fixed bottom-4 left-4 z-40 transition-all duration-300 ${
        isExpanded ? 'w-[420px]' : 'w-[300px]'
      }`}
    >
      <div className="bg-onyx border border-indigo/20 rounded-sm overflow-hidden shadow-2xl">
        <div
          className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo animate-pulse" />
            <span className="font-mono text-[10px] text-white/60 tracking-wider">
              ADUNGO_TERMINAL
            </span>
          </div>
          <span className="font-mono text-[10px] text-white/40">
            {isExpanded ? '▼' : '▲'}
          </span>
        </div>

        {isExpanded && (
          <>
            <div
              ref={scrollRef}
              className="h-48 overflow-y-auto p-3 space-y-1"
            >
              {history.map((item, i) => (
                <div
                  key={i}
                  className={`font-mono text-xs leading-relaxed ${
                    item.type === 'system' ? 'text-indigo' :
                    item.type === 'input' ? 'text-white/80' :
                    item.type === 'error' ? 'text-red-400' :
                    'text-white/50'
                  }`}
                >
                  {item.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="border-t border-white/10 px-3 py-2 flex items-center gap-2">
              <span className="font-mono text-xs text-indigo">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent font-mono text-xs text-white outline-none placeholder:text-white/20"
                placeholder="type a command..."
                autoFocus
              />
              <span className="w-1.5 h-4 bg-indigo cursor-blink" />
            </form>
          </>
        )}
      </div>
    </div>
  );
}