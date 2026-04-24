/**
 * BadgeList.jsx — light minimal theme
 */
import WarningIcon from './icons/WarningIcon';

function Section({ title, items, pillClass, emptyText, id }) {
  return (
    <div id={id} className="card p-4 animate-slide-up">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs tracking-widest text-muted uppercase">{title}</span>
        <span className="ml-auto pill-violet pill text-xs">{items.length}</span>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-muted italic">{emptyText}</p>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, i) => (
            <span key={i} className={`pill ${pillClass} font-mono`}>{item}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BadgeList({ invalidEntries = [], duplicateEdges = [] }) {
  if (invalidEntries.length === 0 && duplicateEdges.length === 0) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <Section id="invalid-entries-section" title="Invalid Entries"  items={invalidEntries} pillClass="pill-danger"  emptyText="None." />
      <Section id="duplicate-edges-section" title="Duplicate Edges"  items={duplicateEdges} pillClass="pill-warning" emptyText="None." />
    </div>
  );
}
