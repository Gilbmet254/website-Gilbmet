import React, { useState, useEffect } from 'react';

export default function CrosshairCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 hidden lg:block">
      {/* Horizontal line */}
      <div
        className="absolute left-0 right-0 h-px bg-primary/[0.06]"
        style={{ top: pos.y }}
      />
      {/* Vertical line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-primary/[0.06]"
        style={{ left: pos.x }}
      />
      {/* Coordinates */}
      <div
        className="absolute font-mono text-[9px] text-primary/30 tracking-wider"
        style={{ left: pos.x + 12, top: pos.y + 12 }}
      >
        {Math.round(pos.x)},{Math.round(pos.y)}
      </div>
    </div>
  );
}