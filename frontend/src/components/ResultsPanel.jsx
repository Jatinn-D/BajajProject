/**
 * ResultsPanel.jsx — Updated for split layout
 */
import TreeCard     from './TreeCard';
import BadgeList    from './BadgeList';
import CheckIcon    from './icons/CheckIcon';

function IdentityStrip({ userId, emailId, rollNumber }) {
  return (
    <div
      id="identity-strip"
      className="bg-white p-4 border-b border-border flex flex-wrap gap-4 items-center animate-fade-in"
    >
      <div className="flex-1 min-w-[120px]">
        <p className="text-[10px] tracking-widest text-muted uppercase mb-1">User ID</p>
        <p className="text-xs font-mono text-ink">{userId}</p>
      </div>
      <div className="flex-1 min-w-[120px]">
        <p className="text-[10px] tracking-widest text-muted uppercase mb-1">Email</p>
        <p className="text-xs font-mono text-ink">{emailId}</p>
      </div>
      <div className="flex-1 min-w-[120px]">
        <p className="text-[10px] tracking-widest text-muted uppercase mb-1">Roll No.</p>
        <p className="text-xs font-mono text-ink">{rollNumber}</p>
      </div>
      <div className="shrink-0 flex items-center gap-1.5 opacity-50">
        <CheckIcon style={{ color: '#059669' }} size={12} />
        <span className="text-[10px] uppercase tracking-tighter" style={{ color: '#059669' }}>VALIDATED</span>
      </div>
    </div>
  );
}

export default function ResultsPanel({ result }) {
  if (!result) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center animate-fade-in">
        <p className="text-sm text-muted uppercase tracking-widest">Awaiting Input Data...</p>
      </div>
    );
  }

  const { user_id, email_id, college_roll_number, hierarchies = [], invalid_entries = [], duplicate_edges = [] } = result;

  return (
    <div id="results-panel" className="flex flex-col h-full animate-fade-in">
      
      <IdentityStrip userId={user_id} emailId={email_id} rollNumber={college_roll_number} />

      <div className="p-4 flex flex-col gap-6">
        
        {hierarchies.length === 0 ? (
          <div className="p-8 border border-dashed border-border text-center">
            <p className="text-xs text-muted uppercase tracking-widest">No valid hierarchies found.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <h3 className="text-[10px] tracking-widest text-muted uppercase">Detected Hierarchies ({hierarchies.length})</h3>
            <div className="flex flex-col gap-3">
              {hierarchies.map((h, i) => (
                <TreeCard key={`${h.root}-${i}`} hierarchy={h} index={i} />
              ))}
            </div>
          </div>
        )}

        <BadgeList invalidEntries={invalid_entries} duplicateEdges={duplicate_edges} />
      </div>
    </div>
  );
}
