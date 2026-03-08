import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BUILT_IN_TEMPLATES } from '../utils/templates';

export default function TemplateLoader({ onLoad }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 8, left: rect.left });
    }
  }, [open]);

  function handleSelect(template) {
    onLoad({ ...template.state });
    setOpen(false);
  }

  return (
    <div>
      <button
        ref={btnRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-surface-alt hover:bg-surface-hover border border-border rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
        </svg>
        Load Template
      </button>

      {open && createPortal(
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className="fixed w-80 bg-surface border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
            style={{ top: pos.top, left: pos.left }}
          >
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-semibold">Quick-Start Templates</p>
            </div>
            <div className="max-h-72 overflow-y-auto">
              {BUILT_IN_TEMPLATES.map((tpl, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(tpl)}
                  className="w-full text-left px-4 py-3 hover:bg-surface-hover transition border-b border-border/50 last:border-b-0 cursor-pointer"
                >
                  <p className="text-sm font-medium text-text">{tpl.name}</p>
                  <p className="text-xs text-text-dim mt-0.5">{tpl.description}</p>
                </button>
              ))}
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
}
