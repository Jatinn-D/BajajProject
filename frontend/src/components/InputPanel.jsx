/**
 * InputPanel.jsx — minimal, square theme
 */
import { useState } from 'react';
import SendIcon from './icons/SendIcon';

const PLACEHOLDER = `A->B
A->C
B->D
C->E
E->F
X->Y
Y->Z
Z->X
hello
1->2`;

export default function InputPanel({ onSubmit, loading, onReset }) {
  const [input, setInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (input.trim()) onSubmit(input);
  }

  function handleClear() {
    setInput('');
    onReset();
  }

  return (
    <div id="input-panel" className="card flex-1 flex flex-col p-0 animate-fade-in">
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <textarea
          id="node-input"
          className="input-area flex-1 border-0"
          placeholder={PLACEHOLDER}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={loading}
          aria-label="Enter node edges"
          spellCheck={false}
          style={{ minHeight: '300px' }}
        />

        <div className="p-4 bg-white border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="submit"
              id="submit-btn"
              className="btn-primary"
              disabled={loading || !input.trim()}
            >
              {loading ? (
                <svg className="animate-spin-slow" width={14} height={14} viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2 a10 10 0 0 1 10 10" />
                </svg>
              ) : (
                <SendIcon size={14} />
              )}
              <span className="uppercase tracking-widest text-[11px]">Run Processor</span>
            </button>

            {input && (
              <button
                type="button"
                onClick={handleClear}
                className="text-[10px] text-muted uppercase tracking-widest hover:text-ink transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          <div className="text-[10px] text-muted uppercase tracking-tighter text-right hidden sm:block">
            Format: <span className="text-violet">A-&gt;B</span>
          </div>
        </div>
      </form>
    </div>
  );
}
