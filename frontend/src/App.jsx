/**
 * App.jsx — Split layout (Left: Input, Right: Output, Bottom: Stats)
 * Zero rounded corners.
 */
import { useApi } from './hooks/useApi';
import InputPanel   from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import ErrorBanner  from './components/ErrorBanner';
import TreeIcon     from './components/icons/TreeIcon';
import SummaryStrip from './components/SummaryStrip';

export default function App() {
  const { result, loading, error, submit, reset } = useApi();

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f2]">

      {/* ── Header ────────────────────────────────────────────── */}
      <header
        id="hero-header"
        className="px-6 py-4 bg-white border-b border-border"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center bg-[#ede9fe]">
              <TreeIcon className="text-violet" size={16} />
            </div>
            <h1 className="text-xl tracking-tight text-ink font-normal">
              BFHL TREE PROCESSOR
            </h1>
          </div>
          <span className="text-[10px] tracking-widest text-muted uppercase">
            Bajaj Finserv Health Dev Challenge
          </span>
        </div>
      </header>

      {/* ── Main Content Split ──────────────────────────────────── */}
      <main className="flex-1 flex flex-col p-6 gap-6">
        
        <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
          
          {/* Left: Input */}
          <div className="flex-1 flex flex-col gap-4 min-h-[400px]">
            <h2 className="text-xs tracking-widest text-muted uppercase">Input Configuration</h2>
            <InputPanel onSubmit={submit} loading={loading} onReset={reset} />
            {error && <ErrorBanner message={error} onDismiss={reset} />}
          </div>

          {/* Right: Output */}
          <div className="flex-1 flex flex-col gap-4 min-h-[400px] overflow-hidden">
            <h2 className="text-xs tracking-widest text-muted uppercase">Processing Output</h2>
            <div className="flex-1 overflow-auto bg-white border border-border">
              <ResultsPanel result={result} hideSummary />
            </div>
          </div>

        </div>

        {/* Bottom: Stats */}
        <div className="shrink-0 flex flex-col gap-4">
          <h2 className="text-xs tracking-widest text-muted uppercase">Global Statistics</h2>
          <SummaryStrip summary={result?.summary} />
        </div>

      </main>

    </div>
  );
}
